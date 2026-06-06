export interface Team {
  id: string; // FIFA Code
  name: string;
}

export interface Group {
  id: string; // Group Letter (e.g. "A")
  teams: Team[];
}

export const WC_2026_GROUPS: Group[] = [
  {
    id: "A",
    teams: [
      { id: "MEX", name: "Mexico" },
      { id: "RSA", name: "South Africa" },
      { id: "KOR", name: "South Korea" },
      { id: "CZE", name: "Czechia" },
    ]
  },
  {
    id: "B",
    teams: [
      { id: "CAN", name: "Canada" },
      { id: "BIH", name: "Bosnia and Herzegovina" },
      { id: "QAT", name: "Qatar" },
      { id: "SUI", name: "Switzerland" },
    ]
  },
  {
    id: "C",
    teams: [
      { id: "BRA", name: "Brazil" },
      { id: "HAI", name: "Haiti" },
      { id: "MAR", name: "Morocco" },
      { id: "SCO", name: "Scotland" },
    ]
  },
  {
    id: "D",
    teams: [
      { id: "AUS", name: "Australia" },
      { id: "PAR", name: "Paraguay" },
      { id: "TUR", name: "Turkiye" },
      { id: "USA", name: "USA" },
    ]
  },
  {
    id: "E",
    teams: [
      { id: "CUW", name: "Curacao" },
      { id: "ECU", name: "Ecuador" },
      { id: "GER", name: "Germany" },
      { id: "CIV", name: "Ivory Coast" },
    ]
  },
  {
    id: "F",
    teams: [
      { id: "JPN", name: "Japan" },
      { id: "NED", name: "Netherlands" },
      { id: "SWE", name: "Sweden" },
      { id: "TUN", name: "Tunisia" },
    ]
  },
  {
    id: "G",
    teams: [
      { id: "BEL", name: "Belgium" },
      { id: "EGY", name: "Egypt" },
      { id: "IRN", name: "Iran" },
      { id: "NZL", name: "New Zealand" },
    ]
  },
  {
    id: "H",
    teams: [
      { id: "CPV", name: "Cape Verde" },
      { id: "KSA", name: "Saudi Arabia" },
      { id: "ESP", name: "Spain" },
      { id: "URU", name: "Uruguay" },
    ]
  },
  {
    id: "I",
    teams: [
      { id: "FRA", name: "France" },
      { id: "IRQ", name: "Iraq" },
      { id: "NOR", name: "Norway" },
      { id: "SEN", name: "Senegal" },
    ]
  },
  {
    id: "J",
    teams: [
      { id: "ALG", name: "Algeria" },
      { id: "ARG", name: "Argentina" },
      { id: "AUT", name: "Austria" },
      { id: "JOR", name: "Jordan" },
    ]
  },
  {
    id: "K",
    teams: [
      { id: "COL", name: "Colombia" },
      { id: "COD", name: "DR Congo" },
      { id: "POR", name: "Portugal" },
      { id: "UZB", name: "Uzbekistan" },
    ]
  },
  {
    id: "L",
    teams: [
      { id: "CRO", name: "Croatia" },
      { id: "ENG", name: "England" },
      { id: "GHA", name: "Ghana" },
      { id: "PAN", name: "Panama" },
    ]
  }
];
