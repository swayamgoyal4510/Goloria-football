const fs = require('fs');
const path = require('path');

function fixMore() {
  const file = path.join(__dirname, 'src/routes/more.tsx');
  let content = fs.readFileSync(file, 'utf8');

  // Replace Premium card
  const premiumCardOld = `<div className="bg-[#1C1C1E] rounded-3xl overflow-hidden border border-border-subtle">
              <div className="p-5 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-foreground/5 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center shrink-0">
                      <Crown className="w-6 h-6 text-foreground" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Goloria</h2>
                      <div className="text-[11px] text-[#D4AF37]/80 flex items-center gap-1.5 mt-0.5">
                        Ad-Free Experience
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm font-bold text-white flex items-baseline gap-0.5">
                      ₹39<span className="text-[10px] font-normal text-muted-foreground">/mo</span>
                    </div>
                    <div className="text-xs font-bold text-white flex items-baseline gap-0.5 opacity-80 mt-0.5">
                      ₹349<span className="text-[9px] font-normal text-muted-foreground">/yr</span>
                    </div>
                    <div className="mt-2 px-4 py-1.5 rounded-lg bg-foreground text-background font-bold text-xs active:scale-[0.98] transition-transform">
                      Upgrade
                    </div>
                  </div>
                </div>
              </div>
            </div>`;

  const premiumCardNew = `<div className="bg-card rounded-[24px] overflow-hidden border border-border-subtle p-6 relative">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[var(--gold)]/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--gold)]/10 flex items-center justify-center shrink-0 border border-[var(--gold)]/20">
                    <Crown className="w-6 h-6 text-[var(--gold)]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-foreground tracking-tight">Goloria Premium</h2>
                    <div className="text-sm font-bold text-[var(--gold)] mt-0.5">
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
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[var(--gold)]/10 text-[var(--gold)] uppercase tracking-wider border border-[var(--gold)]/20">Save 25%</span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-xl bg-foreground text-background font-bold text-sm active:scale-[0.98] transition-transform shadow-lg shadow-black/5">
                  Upgrade
                </button>
              </div>
            </div>`;

  // Note: we can't reliably string match if the user made modifications or if spacing varies. 
  // Let's use a regex block replacement
  content = content.replace(/<div className="bg-\[#1C1C1E\] rounded-3xl overflow-hidden border border-border-subtle">[\s\S]*?Upgrade\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/, premiumCardNew);

  fs.writeFileSync(file, content);
}

function fixExplore() {
  const file = path.join(__dirname, 'src/routes/explore.tsx');
  let content = fs.readFileSync(file, 'utf8');

  // 1. Explore Hero
  const exploreHeroOld = /<div className="absolute inset-0 bg-gradient-to-t from-black\/95 via-black\/40 to-black\/10 z-10" \/>[\s\S]*?<div className="relative z-20 flex h-full flex-col justify-between p-6">[\s\S]*?<div>\s*<h1 className="text-3xl font-bold text-foreground tracking-tight mb-2">Explore World Cup History<\/h1>\s*<p className="text-\[15px\] text-muted-foreground font-medium leading-relaxed">/g;
  const exploreHeroNew = `<div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10 z-10" />
          
          <div className="relative z-20 flex h-full flex-col justify-between p-6">
            <div className="flex justify-end">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 backdrop-blur-md transition-colors hover:bg-black/40 border border-white/10">
                <Search className="h-5 w-5 text-white" />
              </button>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Explore World Cup History</h1>
              <p className="text-[15px] text-white/80 font-medium leading-relaxed">`;
  content = content.replace(exploreHeroOld, exploreHeroNew);

  // 2. Explore Grid
  // <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10" />
  // <div className="absolute bottom-0 left-0 w-full p-3 z-20">
  //   <span className="text-[12px] font-bold leading-tight text-foreground block">
  const exploreGridOld = /<div className="absolute inset-0 bg-gradient-to-t from-black\/70 to-transparent z-10" \/>\s*<div className="absolute bottom-0 left-0 w-full p-3 z-20">\s*<span className="text-\[12px\] font-bold leading-tight text-foreground block">/g;
  const exploreGridNew = `<div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 w-full p-3 z-20">
                <span className="text-[12px] font-bold leading-tight text-white block">`;
  content = content.replace(exploreGridOld, exploreGridNew);

  // 3. Greatest Finals Card
  const finalsCardOld = /<div className="absolute inset-0 bg-gradient-to-t from-black\/80 via-black\/30 to-transparent z-10" \/>[\s\S]*?<div className="relative z-20 flex h-full flex-col justify-end p-6">[\s\S]*?<div className="text-\[12px\] font-bold tracking-widest text-muted-foreground mb-2">[\s\S]*?2006 FIFA WORLD CUP FINAL[\s\S]*?<\/div>[\s\S]*?<h2 className="text-3xl font-bold text-foreground mb-2 leading-tight">Italy vs France<\/h2>[\s\S]*?<p className="text-sm text-muted-foreground font-medium">/g;
  const finalsCardNew = `<div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent z-10" />
          
          <div className="relative z-20 flex h-full flex-col justify-end p-6">
            <div className="text-[12px] font-bold tracking-widest text-white/80 mb-2">
              2006 FIFA WORLD CUP FINAL
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 leading-tight">Italy vs France</h2>
            <p className="text-sm text-white/80 font-medium">`;
  content = content.replace(finalsCardOld, finalsCardNew);

  // 4. Moments
  const momentsOld = /className="group relative overflow-hidden rounded-2xl bg-\[var\(--card\)\] border border-border-subtle h-\[90px\] w-full flex items-end"[\s\S]*?<img \s*src={moment\.image} \s*alt={moment\.title}\s*className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"\s*\/>\s*<div className="absolute inset-0 bg-gradient-to-t from-black\/70 via-black\/30 to-transparent z-10" \/>\s*<div className="relative z-20 p-4 w-full flex justify-between items-center">\s*<div>\s*<div className="text-lg font-bold text-foreground mb-0\.5 leading-tight">{moment\.title}<\/div>\s*<div className="text-\[12px\] font-semibold text-muted-foreground">{moment\.year}<\/div>\s*<\/div>\s*<div className="flex h-7 w-7 items-center justify-center rounded-full bg-hover-strong backdrop-blur-md transition-colors group-hover:bg-hover-strong border border-border-subtle">\s*<ChevronRight className="h-4 w-4 text-foreground" \/>\s*<\/div>/g;
  
  const momentsNew = `className="group relative overflow-hidden rounded-2xl bg-[var(--card)] border border-border-subtle h-[115px] w-full flex items-center"
            >
              <img 
                src={moment.image} 
                alt={moment.title}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent z-10 w-[85%]" />
              <div className="relative z-20 p-5 w-full flex justify-between items-center">
                <div>
                  <div className="text-[12px] font-semibold text-white/80 mb-1">{moment.year}</div>
                  <div className="text-lg font-bold text-white leading-tight">{moment.title}</div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20 backdrop-blur-md transition-colors group-hover:bg-black/40 border border-white/10 shrink-0">
                  <ChevronRight className="h-4 w-4 text-white" />
                </div>`;
  content = content.replace(momentsOld, momentsNew);

  fs.writeFileSync(file, content);
}

fixMore();
fixExplore();
console.log("Priority fixes completed.");
