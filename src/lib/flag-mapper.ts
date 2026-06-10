import { NATIONAL_TEAMS } from "./teams";

export const TLA_TO_ISO: Record<string, string> = {
  "ARG": "ar", "AUS": "au", "AUT": "at", "BEL": "be", "BRA": "br", "CAN": "ca", "CHI": "cl",
  "CMR": "cm", "COL": "co", "CRC": "cr", "CRO": "hr", "DEN": "dk", "ECU": "ec", "ENG": "gb-eng",
  "ESP": "es", "FRA": "fr", "GER": "de", "GHA": "gh", "IRN": "ir", "ITA": "it", "JPN": "jp",
  "KOR": "kr", "KSA": "sa", "MAR": "ma", "MEX": "mx", "NED": "nl", "POL": "pl", "POR": "pt",
  "QAT": "qa", "SEN": "sn", "SRB": "rs", "SUI": "ch", "TUN": "tn", "URU": "uy", "USA": "us",
  "WAL": "gb-wls", "CIV": "ci", "ALG": "dz", "NGA": "ng", "RSA": "za", "TOG": "tg", "ANG": "ao",
  "IRL": "ie", "NIR": "gb-nir", "SCO": "gb-sct", "SWE": "se", "NOR": "no", "FIN": "fi", "ISL": "is",
  "RUS": "ru", "UKR": "ua", "TUR": "tr", "GRE": "gr", "CZE": "cz", "SVK": "sk", "SVN": "si",
  "BIH": "ba", "SCG": "rs", "ROU": "ro", "BUL": "bg", "HON": "hn", "SLV": "sv", "PAN": "pa",
  "JAM": "jm", "TRI": "tt", "NZL": "nz", "PRK": "kp", "CHN": "cn", "PER": "pe", "PAR": "py",
  "BFA": "bf", "EGY": "eg", "IND": "in", "PAK": "pk", "BGD": "bd", "BAN": "bd", "IDN": "id",
  "VIE": "vn", "VNM": "vn", "THA": "th", "IRQ": "iq", "UAE": "ae", "ARE": "ae", "UZB": "uz",
  "FRG": "de", "GDR": "de", "URS": "ru", "YUG": "rs", "TCH": "cz", "HAI": "ht", "CUW": "cw",
  "CPV": "cv", "JOR": "jo", "COD": "cd", "HUN": "hu", "VEN": "ve", "BOL": "bo", "FIJ": "fj",
  "MLI": "ml", "SYR": "sy", "BHR": "bh", "OMA": "om", "KUW": "kw", "LIB": "lb", "MAS": "my",
  "SGP": "sg", "PHI": "ph", "AFG": "af", "TJK": "tj", "TKM": "tm", "KGZ": "kg", "MAC": "mo",
  "HKG": "hk", "TPE": "tw", "MNG": "mn", "NEP": "np", "BHU": "bt", "MDV": "mv", "SRI": "lk",
  "GEO": "ge", "ARM": "am", "AZE": "az", "KAZ": "kz", "ISR": "il", "MNE": "me", "MKD": "mk",
  "ALB": "al", "CYP": "cy", "MLT": "mt", "AND": "ad", "SMR": "sm", "LIE": "li", "GIB": "gi",
  "FRO": "fo", "LVA": "lv", "LTU": "lt", "EST": "ee", "MDA": "md", "BLR": "by", "CUB": "cu",
  "DOM": "do", "PUR": "pr", "BRB": "bb", "ATG": "ag", "GUY": "gy", "SUR": "sr", "BLZ": "bz",
  "NCA": "ni", "GUA": "gt", "SOL": "sb", "VAN": "vu", "NCL": "nc", "TAH": "pf", "PNG": "pg",
  "SAM": "ws", "TGA": "to", "ZAM": "zm", "ZIM": "zw", "MOZ": "mz", "MAD": "mg", "KEN": "ke",
  "UGA": "ug", "TAN": "tz", "RWA": "rw", "BDI": "bi", "SOM": "so", "ETH": "et", "SDN": "sd",
  "SSD": "ss", "LBY": "ly", "MTN": "mr", "GUI": "gn", "GAM": "gm", "SLE": "sl", "LBR": "lr",
  "BEN": "bj", "NIG": "ne", "GNB": "gw", "CGO": "cg", "GAB": "ga", "EQG": "gq", "NAM": "na",
  "BOT": "bw", "LES": "ls", "SWZ": "sz", "MWI": "mw", "KOS": "xk"
};

export const EXPLICIT_MAPPINGS: Record<string, string> = {
  "CURACAO": "cw",
  "CURAÇAO": "cw",
  "CUR": "cw",
  "HAITI": "ht",
  "HAI": "ht",
  "WEST GERMANY": "de",
  "SOVIET UNION": "ru",
  "YUGOSLAVIA": "rs",
  "CZECHOSLOVAKIA": "cz",
};

export function getIsoCode(input: string): string | null {
  if (!input) return null;
  const normalized = input.toUpperCase().trim();
  
  // 1. Explicit Mapping
  if (EXPLICIT_MAPPINGS[normalized]) {
    return EXPLICIT_MAPPINGS[normalized];
  }
  
  // 2. ISO / TLA Lookup
  if (TLA_TO_ISO[normalized]) {
    return TLA_TO_ISO[normalized];
  }
  
  // 3. 3-letter slice lookup
  const sliced = normalized.slice(0, 3);
  if (TLA_TO_ISO[sliced]) {
    return TLA_TO_ISO[sliced];
  }
  
  // 4. Fallback: try by country name
  const byName = getCountryCodeByName(input);
  if (byName && byName !== "UNK" && TLA_TO_ISO[byName]) {
    return TLA_TO_ISO[byName];
  }

  return null;
}

export function getFlagUrl(input: string): string | null {
  const iso = getIsoCode(input);
  if (!iso) return null;
  return `/images/flags/${iso}.svg`;
}

export function getCountryCodeByName(countryName: string): string {
  const upper = countryName.toUpperCase();
  if (upper === "WEST GERMANY") return "GER";
  if (upper === "SOVIET UNION") return "RUS";
  return NATIONAL_TEAMS.find(t => t.name.toUpperCase() === upper)?.code || "UNK";
}
