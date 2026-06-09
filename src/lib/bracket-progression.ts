import { ApiMatch } from "./football.functions";
import { KnockoutStage } from "./wc.constants";

export type BracketNode = {
  match: ApiMatch | null;
  stage: KnockoutStage;
  next: BracketNode | null;
  // Metadata for rendering placeholders when match is null
  placeholderHome?: string;
  placeholderAway?: string;
};

// Represents a list of nodes for a stage
export type BracketStageColumn = {
  stage: KnockoutStage;
  nodes: BracketNode[];
};

export type BracketTree = {
  columns: BracketStageColumn[];
};

/**
 * Builds a structured, linked bracket tree from a flat list of API matches.
 * The 2026 WC has 32 teams in the knockout stage, meaning 16 matches in R32.
 */
export function buildBracketTree(matches: ApiMatch[]): BracketTree {
  // 1. Initialize empty slots based on the 2026 format
  // Round of 32: 16 matches
  // Round of 16: 8 matches
  // Quarter-finals: 4 matches
  // Semi-finals: 2 matches
  // Final: 1 match
  
  const r32Nodes: BracketNode[] = Array.from({ length: 16 }).map(() => ({
    match: null,
    stage: "ROUND_OF_32",
    next: null,
  }));
  
  const r16Nodes: BracketNode[] = Array.from({ length: 8 }).map(() => ({
    match: null,
    stage: "ROUND_OF_16",
    next: null,
  }));

  const qfNodes: BracketNode[] = Array.from({ length: 4 }).map(() => ({
    match: null,
    stage: "QUARTER_FINALS",
    next: null,
  }));

  const sfNodes: BracketNode[] = Array.from({ length: 2 }).map(() => ({
    match: null,
    stage: "SEMI_FINALS",
    next: null,
  }));

  const finalNode: BracketNode = {
    match: null,
    stage: "FINAL",
    next: null,
  };

  // Link the tree (R32 -> R16 -> QF -> SF -> Final)
  for (let i = 0; i < 16; i++) {
    r32Nodes[i].next = r16Nodes[Math.floor(i / 2)];
  }
  for (let i = 0; i < 8; i++) {
    r16Nodes[i].next = qfNodes[Math.floor(i / 2)];
  }
  for (let i = 0; i < 4; i++) {
    qfNodes[i].next = sfNodes[Math.floor(i / 2)];
  }
  for (let i = 0; i < 2; i++) {
    sfNodes[i].next = finalNode;
  }

  // 2. Map existing API matches into our slots
  // We identify matches by their stage and chronological order
  const byStage = {
    ROUND_OF_32: matches.filter((m) => m.stage === "ROUND_OF_32" || m.stage === "Round of 32"),
    ROUND_OF_16: matches.filter((m) => m.stage === "ROUND_OF_16" || m.stage === "Round of 16"),
    QUARTER_FINALS: matches.filter((m) => m.stage === "QUARTER_FINALS" || m.stage === "Quarter-finals"),
    SEMI_FINALS: matches.filter((m) => m.stage === "SEMI_FINALS" || m.stage === "Semi-finals"),
    FINAL: matches.filter((m) => m.stage === "FINAL" || m.stage === "Final"),
  };

  const populateStage = (apiMatches: ApiMatch[], nodes: BracketNode[]) => {
    // Sort matches chronologically to assume standard FIFA placement order
    const sorted = [...apiMatches].sort((a, b) => +new Date(a.utcDate) - +new Date(b.utcDate));
    for (let i = 0; i < sorted.length && i < nodes.length; i++) {
      nodes[i].match = sorted[i];
    }
  };

  populateStage(byStage.ROUND_OF_32, r32Nodes);
  populateStage(byStage.ROUND_OF_16, r16Nodes);
  populateStage(byStage.QUARTER_FINALS, qfNodes);
  populateStage(byStage.SEMI_FINALS, sfNodes);
  populateStage(byStage.FINAL, [finalNode]);

  // 3. Automated Progression Logic
  // If a match is completed, its winner should feed into the next node.
  // We do this layer by layer.
  const propagateWinners = (currentLayer: BracketNode[]) => {
    for (let i = 0; i < currentLayer.length; i++) {
      const node = currentLayer[i];
      if (!node.match || !node.next) continue;
      
      const status = node.match.status;
      if (status === "FT" || status === "AET" || status === "PEN") {
        const homeGoals = node.match.score.fullTime.home ?? 0;
        const awayGoals = node.match.score.fullTime.away ?? 0;
        
        // This is a simplification; in reality, penalty shootouts determine the winner if drawn
        const winner = node.match.score.winner === "HOME_TEAM" || homeGoals > awayGoals
          ? node.match.homeTeam
          : node.match.score.winner === "AWAY_TEAM" || awayGoals > homeGoals
          ? node.match.awayTeam
          : null;

        if (winner && !node.next.match) {
          // Auto-inject a placeholder match with the known team in the next round
          node.next.match = {
            id: -Date.now() - Math.random(), // fake ID
            utcDate: new Date().toISOString(),
            status: "TBD",
            matchday: null,
            stage: node.next.stage,
            group: null,
            competition: node.match.competition,
            homeTeam: i % 2 === 0 ? winner : { id: -1, name: "TBD", shortName: "TBD", tla: "TBD", crest: "" },
            awayTeam: i % 2 === 1 ? winner : { id: -1, name: "TBD", shortName: "TBD", tla: "TBD", crest: "" },
            score: { fullTime: { home: null, away: null }, winner: null },
          };
        } else if (winner && node.next.match) {
          // Update existing match with winner if teams are unknown
          if (i % 2 === 0 && (!node.next.match.homeTeam || node.next.match.homeTeam.id < 0)) {
            node.next.match.homeTeam = winner;
          } else if (i % 2 === 1 && (!node.next.match.awayTeam || node.next.match.awayTeam.id < 0)) {
            node.next.match.awayTeam = winner;
          }
        }
      } else {
        // Match hasn't happened yet. Fill placeholders.
        if (!node.next.placeholderHome && i % 2 === 0) {
          node.next.placeholderHome = `Winner ${node.stage} M${i + 1}`;
        }
        if (!node.next.placeholderAway && i % 2 === 1) {
          node.next.placeholderAway = `Winner ${node.stage} M${i + 1}`;
        }
      }
    }
  };

  propagateWinners(r32Nodes);
  propagateWinners(r16Nodes);
  propagateWinners(qfNodes);
  propagateWinners(sfNodes);

  return {
    columns: [
      { stage: "ROUND_OF_32", nodes: r32Nodes },
      { stage: "ROUND_OF_16", nodes: r16Nodes },
      { stage: "QUARTER_FINALS", nodes: qfNodes },
      { stage: "SEMI_FINALS", nodes: sfNodes },
      { stage: "FINAL", nodes: [finalNode] },
    ],
  };
}
