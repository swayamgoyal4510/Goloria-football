const fs = require('fs');
const path = require('path');
const https = require('https');

const playersPath = path.join(__dirname, 'src/data/players.json');
const players = JSON.parse(fs.readFileSync(playersPath, 'utf8'));

// Check if an image URL is valid
function checkUrl(url) {
  return new Promise((resolve) => {
    if (!url || url.startsWith('/images/')) {
      resolve(true); // Local images are fine
      return;
    }
    
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      // 200s and 300s are generally fine
      resolve(res.statusCode >= 200 && res.statusCode < 400);
    }).on('error', () => {
      resolve(false);
    });
  });
}

(async () => {
  let realImagesCount = 0;
  let brokenImagesCount = 0;

  for (let i = 0; i < players.length; i++) {
    const p = players[i];
    
    // Assign local image if available
    if (p.name === "Miroslav Klose") {
      p.image = "/images/players/miroslav_klose.webp";
    }

    if (p.image) {
      const isValid = await checkUrl(p.image);
      if (isValid) {
        realImagesCount++;
      } else {
        console.log(`Broken: ${p.name}`);
        brokenImagesCount++;
        p.image = null; // Remove broken image immediately
      }
    }
  }

  // Save cleaned JSON
  fs.writeFileSync(playersPath, JSON.stringify(players, null, 2));

  const totalPlayers = players.length;
  const fallbackCount = players.filter(p => !p.image).length;

  console.log('--- AUDIT RESULTS ---');
  console.log(`Total players in database: ${totalPlayers}`);
  console.log(`Number with real images: ${realImagesCount}`);
  console.log(`Number using premium avatar fallback: ${fallbackCount}`);
  console.log(`Number with broken images identified (and fixed): ${brokenImagesCount}`);
})();
