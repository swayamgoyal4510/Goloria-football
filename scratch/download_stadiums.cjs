const https = require('https');
const fs = require('fs');
const path = require('path');

const stadiums = [
  { name: 'maracana.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Maracana_Stadium_2013.jpg' },
  { name: 'azteca.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Exterior_del_Estadio_Azteca_Tigres_Femenil_Am%C3%A9rica.jpg' },
  { name: 'wembley.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Wembley_Stadium_aerial_2011.jpg' },
  { name: 'lusail.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Lusail_Stadium_%28World_Cup_2022%29.jpg' } 
];

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    // Real browser User-Agent
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    };
    https.get(url, options, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
           return download(response.headers.location, dest).then(resolve).catch(reject);
        }
        reject(`Server responded with ${response.statusCode}: ${response.statusMessage}`);
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err.message));
    });
  });
};

const run = async () => {
  const dir = path.join(__dirname, '..', 'public', 'images', 'stadiums');
  if (!fs.existsSync(dir)){
      fs.mkdirSync(dir, { recursive: true });
  }

  for (const s of stadiums) {
    try {
      console.log(`Downloading ${s.name}...`);
      await download(s.url, path.join(dir, s.name));
      // wait 2 seconds between downloads to respect rate limit
      await new Promise(r => setTimeout(r, 2000));
      console.log(`Success: ${s.name}`);
    } catch (e) {
      console.error(`Failed: ${s.name} - ${e}`);
    }
  }
};

run();
