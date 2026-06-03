const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // 1. Fix Gold Usage
  // Do not touch 'more.tsx' except if we want to remove gold from non-premium.
  // Actually, let's just globally replace text-gold with text-foreground, EXCEPT for:
  // - "Premium" related strings (hard to regex, so we'll just not touch more.tsx entirely?)
  // User said: "Gold should ONLY appear on Premium cards, Premium buttons, Premium subscription elements."
  // Wait, PlayerAvatar uses gold for initials. That's a premium avatar, which is fine.
  
  if (!filePath.endsWith('more.tsx') && !filePath.endsWith('PlayerAvatar.tsx')) {
    // Replace text-gold with text-foreground in general UI
    content = content.replace(/text-gold/g, 'text-foreground');
    content = content.replace(/bg-gold\/10/g, 'bg-foreground/5');
    content = content.replace(/bg-gold\/15/g, 'bg-foreground/5');
    content = content.replace(/bg-gold\/20/g, 'bg-foreground/10');
    content = content.replace(/fill-gold/g, 'fill-foreground');
    content = content.replace(/bg-gold/g, 'bg-foreground text-background'); // bg-gold often had white text, so text-background ensures contrast
  }

  // Fix specific `text-foreground text-background` if it accidentally stacked
  content = content.replace(/text-foreground text-background/g, 'text-background');

  // 2. Fix Image Opacities (Remove washed out look)
  // We'll remove opacity-60 and opacity-80 from img tags specifically.
  // Also from the parent divs if they are image containers.
  content = content.replace(/opacity-60\s/g, '');
  content = content.replace(/opacity-80\s/g, '');
  content = content.replace(/\sopacity-60"/g, '"');
  content = content.replace(/\sopacity-80"/g, '"');

  // 3. Fix Gradients for Light/Dark Mode
  // Replace `from-black/XX` with `dark:from-black/XX from-white/XX`
  // Actually, to make black text readable on white overlay, we need white/80 or white/90.
  // Replace `from-black/90` with `dark:from-black/90 from-white/90`
  content = content.replace(/from-black\/(\d+)/g, (match, p1) => {
    let lightOpacity = parseInt(p1);
    if (lightOpacity < 80) lightOpacity = 80; // boost light opacity for text readability
    return `dark:from-black/${p1} from-white/${lightOpacity}`;
  });

  content = content.replace(/via-black\/(\d+)/g, (match, p1) => {
    let lightOpacity = parseInt(p1);
    if (lightOpacity > 0 && lightOpacity < 60) lightOpacity = 60; // boost light opacity
    return `dark:via-black/${p1} via-white/${lightOpacity}`;
  });

  content = content.replace(/to-black\/(\d+)/g, (match, p1) => {
    return `dark:to-black/${p1} to-white/${p1}`;
  });

  // Fix bg-black/60 explicitly used as overlays
  content = content.replace(/bg-black\/60(?!\sbackdrop-blur)/g, 'dark:bg-black/60 bg-white/70');
  
  // Wait, Dialog overlays and Drawer overlays use bg-black/60 backdrop-blur-sm. Those should remain dark always in iOS! 
  // Apple iOS uses dark scrims for modals even in light mode. So `bg-black/60 backdrop-blur-sm` is fine.

  // Restore contrast for text-foreground on gradients. 
  // Wait, if the gradient is white in light mode and black in dark mode, text-foreground (which is black in light mode, white in dark mode) will have PERFECT contrast automatically! That is exactly what the user wanted!

  if (content !== original) {
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${filePath}`);
  }
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      replaceInFile(fullPath);
    }
  }
}

walk(path.join(__dirname, 'src', 'components'));
walk(path.join(__dirname, 'src', 'routes'));

console.log("Visual fix complete.");
