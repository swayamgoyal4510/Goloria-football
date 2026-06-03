const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'src/routes/more.tsx');
let content = fs.readFileSync(file, 'utf8');

// Replace inline Premium Card
content = content.replace(/bg-\[var\(--gold\)\]\/10/g, 'bg-foreground/5');
content = content.replace(/border-\[var\(--gold\)\]\/30/g, 'border-border-subtle');
content = content.replace(/border-\[var\(--gold\)\]\/20/g, 'border-border-subtle');
content = content.replace(/text-\[var\(--gold\)\]\/80/g, 'text-muted-foreground');
content = content.replace(/text-\[var\(--gold\)\]\/70/g, 'text-muted-foreground');
content = content.replace(/text-\[var\(--gold\)\]/g, 'text-foreground');
content = content.replace(/hover:bg-\[var\(--gold\)\]\/20/g, 'hover:bg-hover');
content = content.replace(/active:bg-\[var\(--gold\)\]\/30/g, 'active:bg-hover-strong');
content = content.replace(/bg-\[var\(--gold\)\] text-\[10px\] font-bold text-background/g, 'bg-foreground/10 text-[10px] font-bold text-foreground');

fs.writeFileSync(file, content);
console.log("more.tsx scrubbed of var(--gold).");
