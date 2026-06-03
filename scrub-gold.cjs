const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'src/routes/more.tsx');
let content = fs.readFileSync(file, 'utf8');

// Replace inline Premium Card background and borders
content = content.replace(/bg-gradient-to-br from-\[#1A1A1C\] to-\[#0A0A0C\]/g, 'bg-card');
content = content.replace(/border-\[#D4AF37\]\/20/g, 'border-[var(--gold)]/20');
content = content.replace(/hover:border-\[#D4AF37\]\/40/g, 'hover:border-[var(--gold)]/40');
content = content.replace(/focus-visible:ring-\[#D4AF37\]/g, 'focus-visible:ring-[var(--gold)]');

// Replace explicit text-[#D4AF37] opacity strings
content = content.replace(/text-\[#D4AF37\]\/80/g, 'text-[var(--gold)]/80');
content = content.replace(/text-\[#D4AF37\]\/70/g, 'text-[var(--gold)]/70');

// Fix Dialog
content = content.replace(/bg-\[#121212\]/g, 'bg-popover');
content = content.replace(/bg-\[#D4AF37\]\/20/g, 'bg-[var(--gold)]/20');
content = content.replace(/active:bg-\[#D4AF37\]\/30/g, 'active:bg-[var(--gold)]/30');
content = content.replace(/border-\[#D4AF37\]\/30/g, 'border-[var(--gold)]/30');
content = content.replace(/text-\[#D4AF37\]/g, 'text-[var(--gold)]');

// Also, the inline card currently has a manually constructed layout with <div role="button">
// Wait, I already completely replaced the inline card with fix-explore-more.cjs but I used the WRONG regex string so it didn't apply! Let's check if the replacement actually applied in `more.tsx`.

// The user is asking for:
// Goloria Premium
// Ad-Free Experience
// ₹39/month or ₹349/year (Save 25%)
// [ Upgrade ]
// Let's explicitly rebuild the inline card to match exactly what the user asked for.

const newPremiumCard = \`
            <div role="button" tabIndex={0} onClick={() => setShowPremiumModal(true)} className="relative overflow-hidden rounded-[24px] bg-card border border-border-subtle p-6 cursor-pointer hover:bg-hover transition-colors text-left outline-none">
              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--gold)]/10 flex items-center justify-center shrink-0">
                    <Crown className="w-6 h-6 text-[var(--gold)]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-foreground tracking-tight">Goloria Premium</h2>
                    <div className="text-sm font-semibold text-[var(--gold)] mt-0.5">
                      Ad-Free Experience
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-1">
                  <div className="text-2xl font-black text-foreground">
                    ₹39<span className="text-base font-medium text-muted-foreground">/month</span>
                  </div>
                  <div className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                    or ₹349/year 
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[var(--gold)]/10 text-[var(--gold)] uppercase tracking-wider">Save 25%</span>
                  </div>
                </div>

                <div className="w-full py-3.5 rounded-xl bg-foreground text-background font-bold text-sm flex items-center justify-center active:scale-[0.98] transition-transform shadow-sm">
                  Upgrade
                </div>
              </div>
            </div>
\`;

content = content.replace(/<div role="button" tabIndex={0} className="relative overflow-hidden rounded-3xl[\s\S]*?Upgrade\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/, newPremiumCard);

fs.writeFileSync(file, content);
console.log("more.tsx scrubbed of hardcoded gold.");
