const fs = require('fs');
const path = require('path');

const replacements = {
  'bg-[#1C1C1E]': 'bg-card',
  'bg-[#2C2C2E]': 'bg-card-2',
  'bg-[#121212]': 'bg-popover',
  'bg-[#1A1A1C]': 'bg-card',
  'border-[#38383A]': 'border-border',
  'bg-white/5': 'bg-hover',
  'hover:bg-white/5': 'hover:bg-hover',
  'hover:bg-white/10': 'hover:bg-hover-strong',
  'hover:bg-white/20': 'hover:bg-hover-strong',
  'active:bg-white/15': 'active:bg-hover-strong',
  'bg-white/10': 'bg-hover-strong',
  'border-white/5': 'border-border-subtle',
  'border-white/10': 'border-border-subtle',
  'ring-white/10': 'ring-border-subtle',
  'text-white/20': 'text-muted-foreground',
  'text-white/30': 'text-muted-foreground',
  'text-white/40': 'text-muted-foreground',
  'text-white/70': 'text-muted-foreground',
  'text-white/80': 'text-muted-foreground',
  'text-white': 'text-foreground',
  'text-black': 'text-primary-foreground',
  'bg-white': 'bg-primary',
  'bg-black': 'bg-background', // Sometimes used? We'll let it be for now unless explicit.
  'text-[#D4AF37]': 'text-gold',
  'bg-[#D4AF37]': 'bg-gold',
  'bg-[#D4AF37]/10': 'bg-gold/10',
  'border-[#D4AF37]/50': 'border-gold/50',
  'ring-[#D4AF37]/50': 'ring-gold/50',
  'fill-[#D4AF37]': 'fill-gold',
  'ring-[var(--gold)]/25': 'ring-gold/25',
  'ring-[var(--gold)]/40': 'ring-gold/40',
  'text-[var(--gold)]': 'text-gold',
  'bg-[var(--gold)]': 'bg-gold',
  'bg-[var(--gold)]/10': 'bg-gold/10',
};

// Safe specific word replacements
function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Manual fixes for specific overlaps
  content = content.replace(/bg-black\/60/g, 'bg-black/60'); // Keep overlay
  content = content.replace(/bg-background\/60/g, 'bg-black/60'); // Just in case
  
  // We need to replace words properly, but since these are Tailwind classes, simple string replacement works if ordered by length.
  // Wait, let's just do exact string replacements for classes.
  
  // To avoid replacing `bg-white/5` inside `border-white/50`, etc., we will replace exactly.
  // Actually regex with word boundaries or space boundaries.
  
  const entries = Object.entries(replacements).sort((a, b) => b[0].length - a[0].length);
  for (const [key, val] of entries) {
    // negative lookahead to avoid matching bg-white/50 when key is bg-white/5
    const regex = new RegExp(key.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&') + '(?![0-9a-zA-Z/-])', 'g');
    content = content.replace(regex, val);
  }

  // A few manual touchups
  content = content.replace(/text-foreground\/[0-9]+/g, 'text-muted-foreground');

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

console.log("Refactoring complete.");
