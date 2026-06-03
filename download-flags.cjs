const fs = require('fs');
const path = require('path');
const https = require('https');

const TLA_TO_ISO = {
  ARG: "ar", AUS: "au", AUT: "at", BEL: "be", BRA: "br", CAN: "ca", CHI: "cl",
  CMR: "cm", COL: "co", CRC: "cr", CRO: "hr", DEN: "dk", ECU: "ec", ENG: "gb-eng",
  ESP: "es", FRA: "fr", GER: "de", GHA: "gh", IRN: "ir", ITA: "it", JPN: "jp",
  KOR: "kr", KSA: "sa", MAR: "ma", MEX: "mx", NED: "nl", POL: "pl", POR: "pt",
  QAT: "qa", SEN: "sn", SRB: "rs", SUI: "ch", TUN: "tn", URU: "uy", USA: "us",
  WAL: "gb-wls", CIV: "ci", ALG: "dz", NGA: "ng", RSA: "za", TOG: "tg", ANG: "ao",
  IRL: "ie", NIR: "gb-nir", SCO: "gb-sct", SWE: "se", NOR: "no", FIN: "fi",
  ISL: "is", RUS: "ru", UKR: "ua", TUR: "tr", GRE: "gr", CZE: "cz", SVK: "sk",
  SVN: "si", BIH: "ba", SCG: "rs", ROU: "ro", BUL: "bg", HON: "hn", SLV: "sv",
  PAN: "pa", JAM: "jm", TRI: "tt", NZL: "nz", PRK: "kp", CHN: "cn", PER: "pe",
  PAR: "py", BFA: "bf", EGY: "eg", IND: "in", PAK: "pk", BGD: "bd", BAN: "bd",
  IDN: "id", VIE: "vn", VNM: "vn", THA: "th", IRQ: "iq", UAE: "ae", ARE: "ae",
  UZB: "uz"
};

const flagsDir = path.join(__dirname, 'public', 'images', 'flags');

if (!fs.existsSync(flagsDir)) {
  fs.mkdirSync(flagsDir, { recursive: true });
}

const uniqueIsos = [...new Set(Object.values(TLA_TO_ISO))];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else {
        file.close();
        fs.unlink(dest, () => {}); // Delete the file async
        reject(new Error(`Server responded with ${response.statusCode}: ${response.statusMessage}`));
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  console.log(`Downloading ${uniqueIsos.length} flags...`);
  for (const iso of uniqueIsos) {
    const dest = path.join(flagsDir, `${iso}.svg`);
    const url = `https://flagcdn.com/${iso}.svg`;
    try {
      await download(url, dest);
      console.log(`Downloaded ${iso}.svg`);
    } catch (err) {
      console.error(`Failed to download ${iso}.svg:`, err.message);
    }
  }
  console.log('Done!');
}

main();
