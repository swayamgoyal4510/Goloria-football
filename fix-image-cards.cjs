const fs = require('fs');
const path = require('path');

const targetFiles = [
  'src/routes/index.tsx',
  'src/routes/explore.tsx',
  'src/routes/greatest-finals.tsx',
  'src/routes/moments.tsx',
  'src/routes/journey/index.tsx'
];

function fixImageCards(filePath) {
  const fullPath = path.join(__dirname, filePath);
  if (!fs.existsSync(fullPath)) return;

  let content = fs.readFileSync(fullPath, 'utf8');

  // 1. Revert Gradients to Dark-Only (No white fog)
  content = content.replace(/bg-gradient-to-t dark:from-black\/(\d+) from-white\/\d+ dark:via-black\/(\d+) via-white\/\d+ dark:to-black\/(\d+) to-white\/\d+/g, 'bg-gradient-to-t from-black/$1 via-black/$2 to-black/$3');
  content = content.replace(/bg-gradient-to-t dark:from-black\/(\d+) from-white\/\d+ dark:via-black\/(\d+) via-white\/\d+ to-transparent/g, 'bg-gradient-to-t from-black/$1 via-black/$2 to-transparent');
  content = content.replace(/bg-gradient-to-t dark:from-black\/(\d+) from-white\/\d+ to-transparent/g, 'bg-gradient-to-t from-black/$1 to-transparent');

  // 2. We need to force text-white on everything INSIDE these image cards.
  // Instead of complex AST, we can just replace text-foreground with text-white and text-muted-foreground with text-white/80
  // ONLY for these specific files, since almost ALL text in these files sits on images!
  // Wait, index.tsx has "Matches", "Standings", "News" sections which are NOT on images.
  // We can't globally replace in the file.
  
  // Let's manually restore the ones in index.tsx
  if (filePath.includes('index.tsx')) {
    // Hero card
    content = content.replace(/<span className="text-foreground font-bold/g, '<span className="text-white font-bold');
    content = content.replace(/<h1 className="mt-2 text-4xl font-black tracking-tight text-foreground/g, '<h1 className="mt-2 text-4xl font-black tracking-tight text-white');
    content = content.replace(/<p className="mt-2 text-sm font-medium text-muted-foreground/g, '<p className="mt-2 text-sm font-medium text-white/80');
    content = content.replace(/<span className="text-sm font-bold text-foreground">Watch Highlights/g, '<span className="text-sm font-bold text-white">Watch Highlights');

    // World Cup cards
    content = content.replace(/<span className="text-xs font-bold text-foreground/g, '<span className="text-xs font-bold text-white');
    content = content.replace(/<h3 className="text-xl font-black text-foreground mt-1/g, '<h3 className="text-xl font-black text-white mt-1');
    content = content.replace(/<span className="text-xs font-bold text-muted-foreground/g, '<span className="text-xs font-bold text-white/80');
    content = content.replace(/<div className="absolute inset-0 bg-black\/20 group-hover:bg-black\/10 transition-colors z-10/g, '<div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10');
  }

  if (filePath.includes('explore.tsx')) {
    // Top hero card
    content = content.replace(/<h1 className="mt-2 text-4xl font-black tracking-tight text-foreground/g, '<h1 className="mt-2 text-4xl font-black tracking-tight text-white');
    content = content.replace(/<p className="mt-2 text-sm font-medium text-muted-foreground/g, '<p className="mt-2 text-sm font-medium text-white/80');
    content = content.replace(/<span className="text-foreground font-bold/g, '<span className="text-white font-bold');
    content = content.replace(/<span className="text-sm font-bold text-foreground">Explore Tournament/g, '<span className="text-sm font-bold text-white">Explore Tournament');
    
    // Featured World Cups Grid
    content = content.replace(/<h3 className="text-lg font-black text-foreground leading-tight">/g, '<h3 className="text-lg font-black text-white leading-tight">');
    content = content.replace(/<span className="text-\[11px\] font-bold text-muted-foreground">/g, '<span className="text-[11px] font-bold text-white/80">');

    // Journey
    content = content.replace(/<h3 className="text-xl font-black text-foreground mt-1">/g, '<h3 className="text-xl font-black text-white mt-1">');

    // Greatest Finals / Moments Cards (the mapped arrays)
    content = content.replace(/<h3 className="text-\[14px\] font-bold text-foreground leading-snug">/g, '<h3 className="text-[14px] font-bold text-white leading-snug">');
    content = content.replace(/<span className="text-xs font-bold text-muted-foreground">/g, '<span className="text-xs font-bold text-white/80">');
  }

  if (filePath.includes('greatest-finals.tsx')) {
    content = content.replace(/<h3 className="text-2xl font-black text-foreground">/g, '<h3 className="text-2xl font-black text-white">');
    content = content.replace(/<p className="text-sm font-medium text-muted-foreground mt-1 line-clamp-2">/g, '<p className="text-sm font-medium text-white/80 mt-1 line-clamp-2">');
    content = content.replace(/<span className="text-xs font-bold text-foreground">/g, '<span className="text-xs font-bold text-white">');
  }

  if (filePath.includes('moments.tsx')) {
    content = content.replace(/<h3 className="text-base font-bold text-foreground leading-snug">/g, '<h3 className="text-base font-bold text-white leading-snug">');
    content = content.replace(/<span className="text-xs font-bold text-muted-foreground">/g, '<span className="text-xs font-bold text-white/80">');
    content = content.replace(/<span className="text-xs font-bold text-foreground mt-1 block">/g, '<span className="text-xs font-bold text-white mt-1 block">');
  }

  if (filePath.includes('journey/index.tsx')) {
    content = content.replace(/<h3 className="text-2xl font-black text-foreground mt-1">/g, '<h3 className="text-2xl font-black text-white mt-1">');
    content = content.replace(/<span className="text-xs font-bold text-muted-foreground">/g, '<span className="text-xs font-bold text-white/80">');
    content = content.replace(/<span className="text-xs font-bold text-foreground">/g, '<span className="text-xs font-bold text-white">');
  }

  // Final sweep for any remaining `text-foreground` specifically inside these cards if needed.
  // We'll rely on the manual replacements above as they target the exact markup of the cards.

  fs.writeFileSync(fullPath, content);
  console.log(`Fixed ${filePath}`);
}

targetFiles.forEach(fixImageCards);
