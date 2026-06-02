import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { 
  Crown, 
  ChevronRight, 
  Star, 
  Users, 
  Palette, 
  Globe, 
  Info, 
  HelpCircle, 
  Bug, 
  MessageCircle,
  ExternalLink
} from "lucide-react";

export const Route = createFileRoute("/more")({
  component: MorePage,
});

function ListItem({ 
  icon, 
  label, 
  value, 
  to, 
  onClick,
  isExternal,
  hideBorder 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value?: string;
  to?: string; 
  onClick?: () => void;
  isExternal?: boolean;
  hideBorder?: boolean;
}) {
  const content = (
    <div className={`flex items-center px-4 py-3.5 transition-colors active:bg-white/5 ${!hideBorder ? 'border-b border-white/5' : ''}`}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 shrink-0 bg-white/5 text-white">
        {icon}
      </div>
      <div className="flex-1">
        <span className="text-[15px] font-medium text-white">{label}</span>
      </div>
      {value && <span className="text-[15px] text-muted-foreground mr-2">{value}</span>}
      {isExternal ? (
        <ExternalLink className="w-4 h-4 text-white/30 shrink-0" />
      ) : (
        <ChevronRight className="w-5 h-5 text-white/30 shrink-0" />
      )}
    </div>
  );

  if (to) {
    return <Link to={to} className="block">{content}</Link>;
  }
  
  return (
    <button onClick={onClick} className="w-full text-left">
      {content}
    </button>
  );
}

function ListSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h3 className="mb-2.5 px-4 text-[13px] font-bold text-muted-foreground uppercase tracking-wider">{title}</h3>
      <div className="bg-[#1C1C1E] rounded-3xl overflow-hidden border border-white/5">
        {children}
      </div>
    </section>
  );
}

function MorePage() {
  const [favouriteTeams] = useLocalStorage<string[]>("favourite-teams", []);
  const [favouritePlayers] = useLocalStorage<string[]>("favourite-players", []);
  const [appearance] = useLocalStorage<string>("appearance", "System");
  const [language] = useLocalStorage<string>("language", "English");

  return (
    <PageShell>
      <PageHeader title="More" subtitle="Settings & Subscriptions" hideSeasonSelector />

      {/* 1. PREMIUM SECTION */}
      <section className="mb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1A1C] to-[#0A0A0C] border border-[#D4AF37]/20">
          {/* Subtle gold glow effect */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="p-6 relative z-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Globe Trotters Premium</h2>
                <p className="text-xs text-muted-foreground">Choose your experience</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Basic Plan */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-white">Basic</div>
                  <div className="text-sm text-muted-foreground">Free</div>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                    Ad-Free Experience
                  </li>
                </ul>
              </div>

              {/* Premium Plan */}
              <div className="bg-[#D4AF37]/10 rounded-2xl p-4 border border-[#D4AF37]/20 relative overflow-hidden">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-[#D4AF37]">Premium</div>
                  <div className="text-sm font-bold text-white">$4.99<span className="text-[10px] font-normal text-muted-foreground">/mo</span></div>
                </div>
                <ul className="text-sm text-[#D4AF37]/80 space-y-1 mb-4">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" />
                    Ad-Free Experience
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" />
                    Exclusive Features (Coming Soon)
                  </li>
                </ul>
                <button className="w-full py-2.5 rounded-xl bg-[#D4AF37] text-black font-bold text-sm active:scale-[0.98] transition-transform">
                  Upgrade to Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAVOURITES */}
      <ListSection title="Favourites">
        <ListItem 
          icon={<Star className="w-5 h-5" />} 
          label="Favourite Teams" 
          value={favouriteTeams.length > 0 ? favouriteTeams.length.toString() : "None"} 
          to="/favourite-teams" 
        />
        <ListItem 
          icon={<Users className="w-5 h-5" />} 
          label="Favourite Players" 
          value={favouritePlayers.length > 0 ? favouritePlayers.length.toString() : "None"} 
          to="/favourite-players" 
          hideBorder 
        />
      </ListSection>

      {/* 3. PREFERENCES */}
      <ListSection title="Preferences">
        <ListItem 
          icon={<Palette className="w-5 h-5" />} 
          label="Appearance" 
          value={appearance} 
          onClick={() => alert("Appearance selection modal coming soon.")}
        />
        <ListItem 
          icon={<Globe className="w-5 h-5" />} 
          label="Language" 
          value={language} 
          onClick={() => alert("Language selection modal coming soon.")}
          hideBorder 
        />
      </ListSection>

      {/* 4. OTHER */}
      <ListSection title="Other">
        <ListItem 
          icon={<Info className="w-5 h-5" />} 
          label="About" 
          onClick={() => alert("Version 1.0.0")}
        />
        <ListItem 
          icon={<Bug className="w-5 h-5" />} 
          label="Report a Bug" 
          onClick={() => alert("Bug reporter coming soon.")}
        />
        <ListItem 
          icon={<MessageCircle className="w-5 h-5" />} 
          label="Contact Support" 
          onClick={() => alert("Support channel coming soon.")}
        />
        <ListItem 
          icon={<HelpCircle className="w-5 h-5" />} 
          label="FAQ" 
          onClick={() => alert("FAQ coming soon.")}
          hideBorder 
        />
      </ListSection>

      <div className="pb-10 pt-4 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-3">
          <Globe className="w-6 h-6 text-white/40" />
        </div>
        <p className="text-xs text-muted-foreground font-medium">Globe Trotters Central</p>
        <p className="text-[10px] text-muted-foreground/60 mt-1">Version 1.0.0</p>
      </div>
    </PageShell>
  );
}
