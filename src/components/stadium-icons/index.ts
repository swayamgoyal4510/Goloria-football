export { MaracanaIcon } from "./MaracanaIcon";
export { AztecaIcon } from "./AztecaIcon";
export { WembleyIcon } from "./WembleyIcon";
export { LusailIcon } from "./LusailIcon";

import { MaracanaIcon } from "./MaracanaIcon";
import { AztecaIcon } from "./AztecaIcon";
import { WembleyIcon } from "./WembleyIcon";
import { LusailIcon } from "./LusailIcon";
import type { ReactElement } from "react";

export type StadiumKey = "maracana" | "azteca" | "wembley" | "lusail";

export const STADIUM_ICON_MAP: Record<
  StadiumKey,
  (props: { size?: number; className?: string }) => ReactElement
> = {
  maracana: MaracanaIcon,
  azteca: AztecaIcon,
  wembley: WembleyIcon,
  lusail: LusailIcon,
};
