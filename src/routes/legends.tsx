import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { Trophy, MapPin } from "lucide-react";

export const Route = createFileRoute("/legends")({
  component: LegendsPage,
});

const LEGENDS = [
  { id: 'pele', name: 'Pelé', team: 'Brazil', position: 'FW', appearances: 4, achievements: '3x World Cup Winner', description: 'Universally acclaimed as the King of Football, the only player to win three World Cups.', image: null },
  { id: 'maradona', name: 'Diego Maradona', team: 'Argentina', position: 'AM', appearances: 4, achievements: 'World Cup Winner, Golden Ball', description: 'Achieved legendary status for his transcendent, almost single-handed triumph in 1986.', image: null },
  { id: 'messi', name: 'Lionel Messi', team: 'Argentina', position: 'FW', appearances: 5, achievements: 'World Cup Winner, 2x Golden Ball', description: 'Crowned his spectacular career with a fairytale victory in 2022, carrying the weight of a nation.', image: null },
  { id: 'ronaldo9', name: 'Ronaldo Nazário', team: 'Brazil', position: 'ST', appearances: 4, achievements: '2x World Cup Winner, Golden Boot', description: 'A phenomenon who overcame severe knee injuries to score both goals in the 2002 Final.', image: null },
  { id: 'klose', name: 'Miroslav Klose', team: 'Germany', position: 'ST', appearances: 4, achievements: 'World Cup Winner, All-Time Top Scorer', description: 'A supreme poacher whose goalscoring consistency across four tournaments broke the all-time record.', image: null },
  { id: 'beckenbauer', name: 'Franz Beckenbauer', team: 'Germany', position: 'SW', appearances: 3, achievements: 'World Cup Winner as Player & Manager', description: 'Der Kaiser defined the modern sweeper role and became synonymous with German dominance.', image: null },
  { id: 'zidane', name: 'Zinedine Zidane', team: 'France', position: 'AM', appearances: 3, achievements: 'World Cup Winner, Golden Ball', description: 'A generational playmaker known for his elegance, vision, and historic Final performances.', image: null },
  { id: 'cruyff', name: 'Johan Cruyff', team: 'Netherlands', position: 'FW', appearances: 1, achievements: 'Golden Ball', description: 'The brilliant conductor of Total Football who revolutionized football philosophy in 1974.', image: null },
  { id: 'garrincha', name: 'Garrincha', team: 'Brazil', position: 'RW', appearances: 3, achievements: '2x World Cup Winner, Golden Ball', description: 'The joy of the people, who single-handedly guided Brazil to the 1962 title after Pelé\'s injury.', image: null },
  { id: 'jairzinho', name: 'Jairzinho', team: 'Brazil', position: 'RW', appearances: 3, achievements: 'World Cup Winner', description: 'The Hurricane, famously scoring in every single match of Brazil\'s flawless 1970 campaign.', image: null },
  { id: 'rossi', name: 'Paolo Rossi', team: 'Italy', position: 'ST', appearances: 3, achievements: 'World Cup Winner, Golden Boot, Golden Ball', description: 'The hero of Spain \'82, whose goals against Brazil, Poland, and West Germany secured Italy\'s third star.', image: null },
  { id: 'cafu', name: 'Cafu', team: 'Brazil', position: 'RB', appearances: 4, achievements: '2x World Cup Winner', description: 'The only male player in history to appear in three consecutive World Cup Finals.', image: null },
  { id: 'matthaus', name: 'Lothar Matthäus', team: 'Germany', position: 'CM', appearances: 5, achievements: 'World Cup Winner, Silver Ball', description: 'A midfield dynamo whose longevity and leadership culminated in captaining the 1990 champions.', image: null },
  { id: 'romario', name: 'Romário', team: 'Brazil', position: 'ST', appearances: 2, achievements: 'World Cup Winner, Golden Ball', description: 'The penalty-box genius who powered Brazil to the 1994 title with his clinical finishing.', image: null },
  { id: 'rivaldo', name: 'Rivaldo', team: 'Brazil', position: 'AM', appearances: 2, achievements: 'World Cup Winner, Silver Boot', description: 'The creative heartbeat of the 2002 champions, combining spectacular skill with crucial goals.', image: null },
  { id: 'dunga', name: 'Dunga', team: 'Brazil', position: 'DM', appearances: 3, achievements: 'World Cup Winner', description: 'The fierce, pragmatic captain who lifted the 1994 trophy, redefining Brazilian midfield grit.', image: null },
  { id: 'iniesta', name: 'Andrés Iniesta', team: 'Spain', position: 'CM', appearances: 4, achievements: 'World Cup Winner', description: 'Scored the dramatic extra-time winner in 2010 to give Spain its first-ever World Cup.', image: null },
  { id: 'xavi', name: 'Xavi', team: 'Spain', position: 'CM', appearances: 4, achievements: 'World Cup Winner', description: 'The metronomic pass-master who orchestrated Spain\'s tiki-taka dominance.', image: null },
  { id: 'cannavaro', name: 'Fabio Cannavaro', team: 'Italy', position: 'CB', appearances: 4, achievements: 'World Cup Winner, Silver Ball', description: 'Captained Italy to 2006 glory with arguably the greatest defensive tournament performance in history.', image: null },
  { id: 'baggio', name: 'Roberto Baggio', team: 'Italy', position: 'FW', appearances: 3, achievements: 'Silver Ball', description: 'The Divine Ponytail, whose brilliance dragged Italy to the 1994 Final before a heartbreaking penalty miss.', image: null },
  { id: 'modric', name: 'Luka Modrić', team: 'Croatia', position: 'CM', appearances: 4, achievements: 'Golden Ball, Bronze Ball', description: 'The relentless maestro who inspired a nation of four million to back-to-back deep tournament runs.', image: null },
  { id: 'mbappe', name: 'Kylian Mbappé', team: 'France', position: 'FW', appearances: 2, achievements: 'World Cup Winner, Golden Boot', description: 'Scored a hat-trick in the 2022 Final and exploded onto the scene as a teenager in 2018.', image: null },
  { id: 'muller-t', name: 'Thomas Müller', team: 'Germany', position: 'FW/AM', appearances: 4, achievements: 'World Cup Winner, Golden Boot', description: 'The ultimate space-investigator, consistently delivering goals and assists in World Cup play.', image: null },
  { id: 'neur', name: 'Manuel Neuer', team: 'Germany', position: 'GK', appearances: 4, achievements: 'World Cup Winner, Golden Glove', description: 'Revolutionized the sweeper-keeper role during Germany\'s dominant 2014 campaign.', image: null },
  { id: 'kahn', name: 'Oliver Kahn', team: 'Germany', position: 'GK', appearances: 4, achievements: 'Golden Ball, Golden Glove', description: 'The only goalkeeper to ever win the Golden Ball, single-handedly carrying Germany to the 2002 Final.', image: null },
  { id: 'villa', name: 'David Villa', team: 'Spain', position: 'ST', appearances: 3, achievements: 'World Cup Winner, Silver Boot', description: 'Spain\'s all-time top scorer whose crucial goals carried the team through the 2010 knockout stages.', image: null },
  { id: 'busquets', name: 'Sergio Busquets', team: 'Spain', position: 'DM', appearances: 4, achievements: 'World Cup Winner', description: 'The invisible pivot who provided the essential defensive balance for Spain\'s 2010 triumph.', image: null },
  { id: 'charlton', name: 'Bobby Charlton', team: 'England', position: 'AM', appearances: 4, achievements: 'World Cup Winner, Golden Ball', description: 'The engine and goalscoring threat of England\'s legendary 1966 World Cup-winning side.', image: null },
  { id: 'muller', name: 'Gerd Müller', team: 'Germany', position: 'ST', appearances: 2, achievements: 'World Cup Winner, Golden Boot', description: 'Der Bomber, whose incredible 14 World Cup goals included the winner in the 1974 Final.', image: null },
  { id: 'dimaria', name: 'Ángel Di María', team: 'Argentina', position: 'W', appearances: 4, achievements: 'World Cup Winner', description: 'The ultimate big-game player who scored in the 2022 Final to help secure Argentina\'s third star.', image: null }
];

function LegendsPage() {
  return (
    <PageShell>
      <PageHeader title="Legends" subtitle="The greatest to ever play" backTo="/explore" hideSeasonSelector />

      <div className="flex flex-col gap-3 mt-4">
        {LEGENDS.map((legend) => (
          <Link 
            key={legend.id} 
            to="/player/$playerId" 
            params={{ playerId: legend.id }}
            className="glass-card rounded-2xl p-4 flex flex-col gap-3 relative overflow-hidden group hover:bg-[var(--card)] transition-colors border border-border-subtle block"
          >
            <div className="flex gap-4 items-start">
              <PlayerAvatar name={legend.name} image={legend.image} className="!w-14 !h-14 shadow-lg shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className="text-base font-bold text-foreground truncate">{legend.name}</h3>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground bg-foreground/5 px-2 py-0.5 rounded flex items-center justify-center shrink-0">
                    {legend.position}
                  </span>
                </div>
                <div className="text-[11px] font-bold text-muted-foreground tracking-wide uppercase mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]/80 block" /> {legend.team}
                </div>
                
                <p className="text-xs text-foreground/85 leading-relaxed mb-3">
                  {legend.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 bg-background/50 border border-border-subtle rounded-lg px-2.5 py-1.5 shrink-0">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="text-[10px] font-bold text-foreground tracking-tight">{legend.appearances} World Cups</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[var(--gold)]/10 border border-gold/20 rounded-lg px-2.5 py-1.5 min-w-0 flex-1">
                    <Trophy className="w-3 h-3 text-gold-text shrink-0" />
                    <span className="text-[10px] font-bold text-gold-text truncate">{legend.achievements}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
