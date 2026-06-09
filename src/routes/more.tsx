import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { 
  ChevronRight, 
  Star, 
  Users, 
  Palette, 
  Globe, 
  Info, 
  HelpCircle, 
  Bug, 
  MessageCircle,
  ExternalLink,
  Shield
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
  hideBorder,
  search
}: { 
  icon: React.ReactNode; 
  label: string; 
  value?: string;
  to?: string; 
  search?: Record<string, any>;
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
    return <Link to={to} search={search} className="block">{content}</Link>;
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
      <PageHeader title="More" subtitle="Settings & Preferences" hideSeasonSelector />

      {/* 2. FAVOURITES */}
      <ListSection title="Favourites">
        <ListItem 
          icon={<Star className="w-5 h-5" />} 
          label="Favourite Teams" 
          value={favouriteTeams.length > 0 ? favouriteTeams.length.toString() : "None"} 
          to="/teams-directory"
          search={{ favorites: true }}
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
        />
      </ListSection>

      {/* 5. LEGAL */}
      <ListSection title="Legal">
        <ListItem 
          icon={<Shield className="w-5 h-5" />} 
          label="Privacy Policy" 
          to="/privacy"
        />
        <ListItem 
          icon={<HelpCircle className="w-5 h-5" />} 
          label="Terms of Service" 
          to="/terms"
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
