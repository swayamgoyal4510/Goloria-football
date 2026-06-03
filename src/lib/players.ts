import playersData from "@/data/players.json";

export interface Player {
  id: string;
  name: string;
  country: string;
  position: string;
  era: string;
  worldCups: number[];
  image?: string | null;
  isMajor?: boolean;
}

export const PLAYERS: Player[] = playersData as Player[];
