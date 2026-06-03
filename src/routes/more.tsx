import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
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
    <div className={`flex items-center px-4 py-3.5 transition-colors active:bg-hover ${!hideBorder ? 'border-b border-border-subtle' : ''}`}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 shrink-0 bg-hover text-foreground">
        {icon}
      </div>
      <div className="flex-1">
        <span className="text-[15px] font-medium text-foreground">{label}</span>
      </div>
      {value && <span className="text-[15px] text-muted-foreground mr-2">{value}</span>}
      {isExternal ? (
        <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
      ) : (
        <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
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
      <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle">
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
      <section className="mb-12">
        <Dialog>
          <DialogTrigger asChild>
            <div role="button" tabIndex={0} className="relative overflow-hidden rounded-[24px] bg-card border border-border-subtle p-6 cursor-pointer hover:bg-hover transition-colors text-left outline-none">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-foreground/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center shrink-0">
                    <Crown className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-foreground tracking-tight">Goloria Premium</h2>
                    <div className="text-sm font-semibold text-foreground mt-0.5">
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
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-foreground/5 text-foreground uppercase tracking-wider">Save 25%</span>
                  </div>
                </div>

                <div className="w-full py-3.5 rounded-xl bg-foreground text-background font-bold text-sm flex items-center justify-center active:scale-[0.98] transition-transform shadow-sm">
                  Upgrade
                </div>
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="w-[calc(100%-32px)] max-w-sm rounded-[24px] sm:rounded-[24px] bg-popover border border-border-subtle p-6 text-foreground shadow-2xl">
            <DialogHeader className="pt-2 pb-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-foreground/5 mx-auto mb-4">
                <Crown className="w-7 h-7 text-foreground" />
              </div>
              <DialogTitle className="text-2xl font-bold text-center text-foreground tracking-tight">Premium Plans</DialogTitle>
              <p className="text-sm text-center text-muted-foreground mt-1 font-medium">Unlock an Ad-Free Experience</p>
            </DialogHeader>

            <div className="space-y-3 mt-2">
              {/* Monthly Option */}
              <button className="w-full bg-foreground/5 hover:bg-hover active:bg-hover-strong transition-colors rounded-2xl border border-border-subtle p-4 flex justify-between items-center text-left">
                <span className="text-base font-semibold text-foreground">Monthly</span>
                <span className="text-xl font-bold text-foreground">₹39<span className="text-xs font-medium text-muted-foreground ml-0.5">/month</span></span>
              </button>

              {/* Yearly Option (Highlighted) */}
              <button className="w-full bg-foreground/5 hover:bg-hover active:bg-hover-strong transition-colors rounded-2xl border border-border-subtle p-4 flex justify-between items-center text-left">
                <span className="text-base font-semibold text-foreground">Yearly</span>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-xl font-bold text-foreground">₹349<span className="text-xs font-medium text-muted-foreground ml-0.5">/year</span></span>
                  <span className="px-2 py-0.5 rounded-[6px] bg-foreground/10 text-[10px] font-bold text-foreground uppercase tracking-wider">Save 25%</span>
                </div>
              </button>
            </div>
            
            <div className="mt-8">
              <DialogClose asChild>
                <button className="w-full py-3.5 rounded-xl bg-hover-strong hover:bg-hover-strong text-foreground font-bold text-sm active:scale-[0.98] transition-all">
                  Close
                </button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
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
          to="/appearance"
        />
        <ListItem 
          icon={<Globe className="w-5 h-5" />} 
          label="Language" 
          value={language} 
          to="/language"
          hideBorder 
        />
      </ListSection>

      {/* 4. OTHER */}
      <ListSection title="Other">
        <ListItem 
          icon={<Info className="w-5 h-5" />} 
          label="About" 
          to="/about"
        />
        <ListItem 
          icon={<Bug className="w-5 h-5" />} 
          label="Report a Bug" 
          to="/report-bug"
        />
        <ListItem 
          icon={<MessageCircle className="w-5 h-5" />} 
          label="Contact Support" 
          to="/contact-support"
        />
        <ListItem 
          icon={<HelpCircle className="w-5 h-5" />} 
          label="FAQ" 
          to="/faq"
          hideBorder 
        />
      </ListSection>

      <div className="pb-10 pt-4 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-hover flex items-center justify-center mb-3">
          <Globe className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="text-xs text-muted-foreground font-medium">Goloria</p>
        <p className="text-[10px] text-muted-foreground/60 mt-1">Version 1.0.0</p>
      </div>
    </PageShell>
  );
}
