export interface HostEdition {
  year: number;
  country: string;
  champion: string;
  cities: number;
  cityNames?: string[];
  stadiums: number;
  stadiumNames?: string[];
  attendanceTotal: string;
  attendanceAvg: string;
  isUpcoming?: boolean;
}

export const HOST_TIMELINE: HostEdition[] = [
  { 
    year: 1930, country: "Uruguay", champion: "Uruguay", 
    cities: 1, cityNames: ["Montevideo"], 
    stadiums: 3, stadiumNames: ["Estadio Centenario", "Estadio Gran Parque Central", "Estadio Pocitos"], 
    attendanceTotal: "590,549", attendanceAvg: "32,808" 
  },
  { 
    year: 1934, country: "Italy", champion: "Italy", 
    cities: 8, cityNames: ["Bologna", "Florence", "Genoa", "Milan", "Naples", "Rome", "Trieste", "Turin"], 
    stadiums: 8, stadiumNames: ["Stadio del Littoriale", "Stadio Giovanni Berta", "Stadio Luigi Ferraris", "Stadio San Siro", "Stadio Giorgio Ascarelli", "Stadio Nazionale PNF", "Stadio del Littorio", "Stadio Benito Mussolini"], 
    attendanceTotal: "363,000", attendanceAvg: "21,353" 
  },
  { 
    year: 1938, country: "France", champion: "Italy", 
    cities: 10, cityNames: ["Antibes", "Bordeaux", "Le Havre", "Lille", "Lyon", "Marseille", "Paris", "Reims", "Strasbourg", "Toulouse"], 
    stadiums: 10, stadiumNames: ["Stade du Fort Carré", "Parc Lescure", "Stade Municipal", "Stade Victor Boucquey", "Stade de Gerland", "Stade Vélodrome", "Parc des Princes", "Stade Auguste-Delaune", "Stade de la Meinau", "Stade Chapou"], 
    attendanceTotal: "375,700", attendanceAvg: "20,872" 
  },
  { 
    year: 1950, country: "Brazil", champion: "Uruguay", 
    cities: 6, cityNames: ["Belo Horizonte", "Curitiba", "Porto Alegre", "Recife", "Rio de Janeiro", "São Paulo"], 
    stadiums: 6, stadiumNames: ["Estádio Independência", "Estádio Vila Capanema", "Estádio dos Eucaliptos", "Estádio Ilha do Retiro", "Estádio do Maracanã", "Estádio do Pacaembu"], 
    attendanceTotal: "1,045,246", attendanceAvg: "47,511" 
  },
  { 
    year: 1954, country: "Switzerland", champion: "West Germany", 
    cities: 6, cityNames: ["Basel", "Bern", "Geneva", "Lausanne", "Lugano", "Zürich"], 
    stadiums: 6, stadiumNames: ["St. Jakob Stadium", "Wankdorf Stadium", "Charmilles Stadium", "Stade Olympique de la Pontaise", "Cornaredo Stadium", "Hardturm"], 
    attendanceTotal: "768,607", attendanceAvg: "29,562" 
  },
  { 
    year: 1958, country: "Sweden", champion: "Brazil", 
    cities: 12, cityNames: ["Borås", "Eskilstuna", "Gothenburg", "Halmstad", "Helsingborg", "Malmö", "Norrköping", "Sandviken", "Stockholm", "Uddevalla", "Västerås", "Örebro"], 
    stadiums: 12, stadiumNames: ["Ryavallen", "Tunavallen", "Ullevi", "Örjans Vall", "Olympia", "Malmö Stadion", "Idrottsparken", "Jernvallen", "Råsunda Stadium", "Rimnersvallen", "Arosvallen", "Eyravallen"], 
    attendanceTotal: "819,810", attendanceAvg: "23,423" 
  },
  { 
    year: 1962, country: "Chile", champion: "Brazil", 
    cities: 4, cityNames: ["Arica", "Rancagua", "Santiago", "Viña del Mar"], 
    stadiums: 4, stadiumNames: ["Estadio Carlos Dittborn", "Estadio El Teniente", "Estadio Nacional", "Estadio Sausalito"], 
    attendanceTotal: "893,172", attendanceAvg: "27,912" 
  },
  { 
    year: 1966, country: "England", champion: "England", 
    cities: 7, cityNames: ["Birmingham", "Liverpool", "London", "Manchester", "Middlesbrough", "Sheffield", "Sunderland"], 
    stadiums: 8, stadiumNames: ["Villa Park", "Goodison Park", "Wembley Stadium", "White City Stadium", "Old Trafford", "Ayresome Park", "Hillsborough Stadium", "Roker Park"], 
    attendanceTotal: "1,563,135", attendanceAvg: "48,848" 
  },
  { 
    year: 1970, country: "Mexico", champion: "Brazil", 
    cities: 5, cityNames: ["Guadalajara", "León", "Mexico City", "Puebla", "Toluca"], 
    stadiums: 5, stadiumNames: ["Estadio Jalisco", "Estadio Nou Camp", "Estadio Azteca", "Estadio Cuauhtémoc", "Estadio Luis Dosal"], 
    attendanceTotal: "1,603,975", attendanceAvg: "50,124" 
  },
  { 
    year: 1974, country: "West Germany", champion: "West Germany", 
    cities: 9, cityNames: ["West Berlin", "Dortmund", "Düsseldorf", "Frankfurt", "Gelsenkirchen", "Hamburg", "Hanover", "Munich", "Stuttgart"], 
    stadiums: 9, stadiumNames: ["Olympiastadion", "Westfalenstadion", "Rheinstadion", "Waldstadion", "Parkstadion", "Volksparkstadion", "Niedersachsenstadion", "Olympiastadion", "Neckarstadion"], 
    attendanceTotal: "1,865,753", attendanceAvg: "49,099" 
  },
  { 
    year: 1978, country: "Argentina", champion: "Argentina", 
    cities: 5, cityNames: ["Buenos Aires", "Cordoba", "Mar del Plata", "Mendoza", "Rosario"], 
    stadiums: 6, stadiumNames: ["Estadio Monumental", "Estadio José Amalfitani", "Estadio Chateau Carreras", "Estadio José María Minella", "Estadio Ciudad de Mendoza", "Estadio Gigante de Arroyito"], 
    attendanceTotal: "1,545,791", attendanceAvg: "40,679" 
  },
  { 
    year: 1982, country: "Spain", champion: "Italy", 
    cities: 14, cityNames: ["Alicante", "Barcelona", "Bilbao", "Elche", "Gijón", "A Coruña", "Madrid", "Málaga", "Oviedo", "Seville", "Valencia", "Valladolid", "Vigo", "Zaragoza"], 
    stadiums: 17, stadiumNames: ["Estadio José Rico Pérez", "Camp Nou", "Sarrià Stadium", "San Mamés", "Nuevo Estadio", "El Molinón", "Riazor", "Santiago Bernabéu", "Vicente Calderón", "La Rosaleda", "Carlos Tartiere", "Ramón Sánchez Pizjuán", "Benito Villamarín", "Luis Casanova", "José Zorrilla", "Balaídos", "La Romareda"], 
    attendanceTotal: "2,109,723", attendanceAvg: "40,572" 
  },
  { 
    year: 1986, country: "Mexico", champion: "Argentina", 
    cities: 11, cityNames: ["Guadalajara", "Irapuato", "León", "Mexico City", "Monterrey", "Nezahualcoyotl", "Puebla", "Querétaro", "San Nicolás de los Garza", "Toluca", "Zapopan"], 
    stadiums: 12, stadiumNames: ["Estadio Jalisco", "Estadio Irapuato", "Estadio Nou Camp", "Estadio Azteca", "Estadio Olímpico Universitario", "Estadio Tecnológico", "Estadio Neza 86", "Estadio Cuauhtémoc", "Estadio La Corregidora", "Estadio Universitario", "Estadio Nemesio Díez", "Estadio Tres de Marzo"], 
    attendanceTotal: "2,394,031", attendanceAvg: "46,039" 
  },
  { 
    year: 1990, country: "Italy", champion: "West Germany", 
    cities: 12, cityNames: ["Bari", "Bologna", "Cagliari", "Florence", "Genoa", "Milan", "Naples", "Palermo", "Rome", "Turin", "Udine", "Verona"], 
    stadiums: 12, stadiumNames: ["Stadio San Nicola", "Stadio Renato Dall'Ara", "Stadio Sant'Elia", "Stadio Comunale", "Stadio Luigi Ferraris", "Stadio San Siro", "Stadio San Paolo", "Stadio La Favorita", "Stadio Olimpico", "Stadio delle Alpi", "Stadio Friuli", "Stadio Marc'Antonio Bentegodi"], 
    attendanceTotal: "2,516,215", attendanceAvg: "48,389" 
  },
  { 
    year: 1994, country: "United States", champion: "Brazil", 
    cities: 9, cityNames: ["Boston", "Chicago", "Dallas", "Detroit", "Los Angeles", "New York", "Orlando", "San Francisco", "Washington, D.C."], 
    stadiums: 9, stadiumNames: ["Foxboro Stadium", "Soldier Field", "Cotton Bowl", "Pontiac Silverdome", "Rose Bowl", "Giants Stadium", "Citrus Bowl", "Stanford Stadium", "RFK Stadium"], 
    attendanceTotal: "3,587,538", attendanceAvg: "68,991" 
  },
  { 
    year: 1998, country: "France", champion: "France", 
    cities: 10, cityNames: ["Bordeaux", "Lens", "Lyon", "Marseille", "Montpellier", "Nantes", "Paris", "Saint-Denis", "Saint-Étienne", "Toulouse"], 
    stadiums: 10, stadiumNames: ["Parc Lescure", "Stade Félix-Bollaert", "Stade de Gerland", "Stade Vélodrome", "Stade de la Mosson", "Stade de la Beaujoire", "Parc des Princes", "Stade de France", "Stade Geoffroy-Guichard", "Stade de Toulouse"], 
    attendanceTotal: "2,785,100", attendanceAvg: "43,517" 
  },
  { 
    year: 2002, country: "South Korea & Japan", champion: "Brazil", 
    cities: 20, cityNames: ["Busan", "Daegu", "Daejeon", "Gwangju", "Incheon", "Jeonju", "Seogwipo", "Seoul", "Suwon", "Ulsan", "Ibaraki", "Kobe", "Miyagi", "Niigata", "Oita", "Osaka", "Saitama", "Sapporo", "Shizuoka", "Yokohama"], 
    stadiums: 20, stadiumNames: ["Busan Asiad Main Stadium", "Daegu World Cup Stadium", "Daejeon World Cup Stadium", "Gwangju World Cup Stadium", "Incheon Munhak Stadium", "Jeonju World Cup Stadium", "Jeju World Cup Stadium", "Seoul World Cup Stadium", "Suwon World Cup Stadium", "Ulsan Munsu Football Stadium", "Kashima Soccer Stadium", "Kobe Wing Stadium", "Miyagi Stadium", "Niigata Stadium", "Ōita Stadium", "Nagai Stadium", "Saitama Stadium 2002", "Sapporo Dome", "Shizuoka Stadium", "International Stadium Yokohama"], 
    attendanceTotal: "2,705,197", attendanceAvg: "42,269" 
  },
  { 
    year: 2006, country: "Germany", champion: "Italy", 
    cities: 12, cityNames: ["Berlin", "Cologne", "Dortmund", "Frankfurt", "Gelsenkirchen", "Hamburg", "Hanover", "Kaiserslautern", "Leipzig", "Munich", "Nuremberg", "Stuttgart"], 
    stadiums: 12, stadiumNames: ["Olympiastadion", "RheinEnergieStadion", "Signal Iduna Park", "Commerzbank-Arena", "Veltins-Arena", "AOL Arena", "AWD-Arena", "Fritz-Walter-Stadion", "Zentralstadion", "Allianz Arena", "easyCredit-Stadion", "Gottlieb-Daimler-Stadion"], 
    attendanceTotal: "3,359,439", attendanceAvg: "52,491" 
  },
  { 
    year: 2010, country: "South Africa", champion: "Spain", 
    cities: 9, cityNames: ["Cape Town", "Durban", "Johannesburg", "Mangaung", "Nelson Mandela Bay", "Nelspruit", "Polokwane", "Pretoria", "Rustenburg"], 
    stadiums: 10, stadiumNames: ["Cape Town Stadium", "Moses Mabhida Stadium", "Soccer City", "Ellis Park Stadium", "Free State Stadium", "Nelson Mandela Bay Stadium", "Mbombela Stadium", "Peter Mokaba Stadium", "Loftus Versfeld Stadium", "Royal Bafokeng Stadium"], 
    attendanceTotal: "3,178,856", attendanceAvg: "49,670" 
  },
  { 
    year: 2014, country: "Brazil", champion: "Germany", 
    cities: 12, cityNames: ["Belo Horizonte", "Brasília", "Cuiabá", "Curitiba", "Fortaleza", "Manaus", "Natal", "Porto Alegre", "Recife", "Rio de Janeiro", "Salvador", "São Paulo"], 
    stadiums: 12, stadiumNames: ["Estádio Mineirão", "Estádio Nacional Mané Garrincha", "Arena Pantanal", "Arena da Baixada", "Estádio Castelão", "Arena da Amazônia", "Arena das Dunas", "Estádio Beira-Rio", "Arena Pernambuco", "Estádio do Maracanã", "Arena Fonte Nova", "Arena de São Paulo"], 
    attendanceTotal: "3,429,873", attendanceAvg: "53,592" 
  },
  { 
    year: 2018, country: "Russia", champion: "France", 
    cities: 11, cityNames: ["Ekaterinburg", "Kaliningrad", "Kazan", "Moscow", "Nizhny Novgorod", "Rostov-on-Don", "Saint Petersburg", "Samara", "Saransk", "Sochi", "Volgograd"], 
    stadiums: 12, stadiumNames: ["Ekaterinburg Arena", "Kaliningrad Stadium", "Kazan Arena", "Luzhniki Stadium", "Spartak Stadium", "Nizhny Novgorod Stadium", "Rostov Arena", "Saint Petersburg Stadium", "Samara Arena", "Mordovia Arena", "Fisht Stadium", "Volgograd Arena"], 
    attendanceTotal: "3,031,768", attendanceAvg: "47,371" 
  },
  { 
    year: 2022, country: "Qatar", champion: "Argentina", 
    cities: 5, cityNames: ["Al Khor", "Al Rayyan", "Al Wakrah", "Doha", "Lusail"], 
    stadiums: 8, stadiumNames: ["Al Bayt Stadium", "Ahmad bin Ali Stadium", "Education City Stadium", "Khalifa International Stadium", "Al Janoub Stadium", "Stadium 974", "Al Thumama Stadium", "Lusail Stadium"], 
    attendanceTotal: "3,404,252", attendanceAvg: "53,191" 
  },
  { 
    year: 2026, country: "Canada, Mexico, USA", champion: "TBD", 
    cities: 16, cityNames: ["Vancouver", "Toronto", "Mexico City", "Monterrey", "Guadalajara", "Seattle", "San Francisco Bay Area", "Los Angeles", "Houston", "Dallas", "Kansas City", "Atlanta", "Miami", "Boston", "Philadelphia", "New York/New Jersey"], 
    stadiums: 16, stadiumNames: ["BC Place", "BMO Field", "Estadio Azteca", "Estadio BBVA", "Estadio Akron", "Lumen Field", "Levi's Stadium", "SoFi Stadium", "NRG Stadium", "AT&T Stadium", "Arrowhead Stadium", "Mercedes-Benz Stadium", "Hard Rock Stadium", "Gillette Stadium", "Lincoln Financial Field", "MetLife Stadium"], 
    attendanceTotal: "TBD", attendanceAvg: "TBD", isUpcoming: true 
  },
  { 
    year: 2030, country: "Morocco, Portugal, Spain", champion: "TBD", 
    cities: 0, cityNames: [], 
    stadiums: 0, stadiumNames: [], 
    attendanceTotal: "TBD", attendanceAvg: "TBD", isUpcoming: true 
  },
  { 
    year: 2034, country: "Saudi Arabia", champion: "TBD", 
    cities: 0, cityNames: [], 
    stadiums: 0, stadiumNames: [], 
    attendanceTotal: "TBD", attendanceAvg: "TBD", isUpcoming: true 
  }
];

export type StadiumKey = "maracana" | "azteca" | "wembley" | "lusail";

export interface IconicStadium {
  name: string;
  location: string;
  capacity: string;
  hosted: string;
  badge: string;
  statYears: string;
  gradient: string;
  accentColor: string;
  stadiumKey: StadiumKey;
  description: string;
  keyMoments: string[];
  yearBuilt: number;
}

export const ICONIC_STADIUMS: IconicStadium[] = [
  {
    name: "Estádio do Maracanã",
    location: "Rio de Janeiro, Brazil",
    capacity: "78,838",
    hosted: "1950 & 2014 Finals",
    badge: "🏆 2×",
    statYears: "1950 & 2014",
    gradient: "linear-gradient(135deg, #111116 20%, #2b1b42 100%)",
    accentColor: "#584282",
    stadiumKey: "maracana",
    description: "The spiritual home of Brazilian football. Held a record 199,854 spectators for the 1950 decider against Uruguay — a figure that will never be surpassed.",
    keyMoments: [
      "1950 — 199,854 fans witness the Maracanazo: Uruguay stun Brazil 2–1",
      "1950 — Sets the all-time world record for football attendance",
      "1970 — Pelé awarded a special gold medal at the post-tournament ceremony",
      "2014 — Germany defeat Brazil 7–1 in the semi-final (Belo Horizonte), then lift the trophy here",
      "2014 — Hosts the World Cup Final for the second time, 64 years apart"
    ],
    yearBuilt: 1950
  },
  {
    name: "Estadio Azteca",
    location: "Mexico City, Mexico",
    capacity: "87,523",
    hosted: "1970 & 1986 Finals",
    badge: "🏆 2×",
    statYears: "1970 & 1986",
    gradient: "linear-gradient(135deg, #0f121a 20%, #15223e 100%)",
    accentColor: "#324873",
    stadiumKey: "azteca",
    description: "The only stadium in history to have hosted two World Cup finals. Witnessed Pelé's triumph in 1970 and Maradona's Hand of God and Goal of the Century in 1986.",
    keyMoments: [
      "1970 — Brazil defeat Italy 4–1; Pelé lifts the Jules Rimet Trophy permanently",
      "1986 — Maradona scores the 'Hand of God' and 'Goal of the Century' vs England",
      "1986 — Argentina defeat West Germany 3–2 in the final",
      "The only venue to host two separate World Cup finals",
      "Altitude of 2,216m above sea level affects every match played here"
    ],
    yearBuilt: 1966
  },
  {
    name: "Wembley Stadium",
    location: "London, England",
    capacity: "90,000",
    hosted: "1966 Final",
    badge: "🏆 '66",
    statYears: "1966",
    gradient: "linear-gradient(135deg, #111116 20%, #2b1b42 100%)",
    accentColor: "#584282",
    stadiumKey: "wembley",
    description: "England's only World Cup triumph. Bobby Moore lifted the Jules Rimet Trophy in front of 96,924 fans on 30 July 1966, after a 4–2 victory over West Germany.",
    keyMoments: [
      "30 July 1966 — England defeat West Germany 4–2 after extra time",
      "Geoff Hurst scores a hat-trick — the only in a World Cup final",
      "Bobby Moore becomes England's greatest captain",
      "96,924 fans pack the original Wembley — a then-record for a World Cup final",
      "The original twin-tower Wembley was demolished in 2003; the arch stadium opened 2007"
    ],
    yearBuilt: 1923
  },
  {
    name: "Lusail Stadium",
    location: "Lusail, Qatar",
    capacity: "88,966",
    hosted: "2022 Final",
    badge: "🏆 '22",
    statYears: "2022",
    gradient: "linear-gradient(135deg, #0f121a 20%, #15223e 100%)",
    accentColor: "#324873",
    stadiumKey: "lusail",
    description: "The golden bowl that hosted arguably the greatest World Cup final ever played. Argentina beat France on penalties after a 3–3 draw in which Mbappé scored a hat-trick.",
    keyMoments: [
      "18 December 2022 — Argentina vs France: 3–3 after extra time",
      "Mbappé scores a hat-trick — including two goals in two minutes to level at 2–2",
      "Argentina win 4–2 on penalties; Lionel Messi lifts his first World Cup",
      "Widely regarded as the greatest final in the tournament's history",
      "First World Cup final held in the Middle East"
    ],
    yearBuilt: 2021
  }
];


export const HOSTING_FACTS = [
  { label: "Most Tournaments Hosted", value: "Mexico", detail: "Will become the first to host three times (1970, 1986, 2026)." },
  { label: "Highest Total Attendance", value: "3,587,538", detail: "USA 1994 holds the absolute record despite only 24 teams playing." },
  { label: "First Joint Hosts", value: "2002", detail: "South Korea and Japan became the first co-hosts in history." },
  { label: "Host Nation Winners", value: "6 Times", detail: "Uruguay (1930), Italy (1934), England (1966), West Germany (1974), Argentina (1978), France (1998)." }
];
