const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function getImageUrl(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=1000`;
  const res = await fetch(url, { headers: { 'User-Agent': 'GlobeTrotters/1.0' } });
  const data = await res.json();
  const pages = data.query.pages;
  const page = Object.values(pages)[0];
  return page.thumbnail ? page.thumbnail.source : null;
}

const stadiums = [
  { name: 'maracana', title: 'Maracanã_Stadium' },
  { name: 'azteca', title: 'Estadio_Azteca' },
  { name: 'wembley', title: 'Wembley_Stadium' },
  { name: 'lusail', title: 'Lusail_Stadium' }
];

async function run() {
  const publicDir = path.join(__dirname, '../public/images/stadiums');
  
  for (const st of stadiums) {
    const url = await getImageUrl(st.title);
    if (!url) {
      console.log('No image for', st.title);
      continue;
    }
    console.log(`Downloading ${st.name} from ${url}`);
    const res = await fetch(url, { headers: { 'User-Agent': 'GlobeTrotters/1.0' } });
    const buffer = await res.arrayBuffer();
    
    const outPath = path.join(publicDir, `${st.name}.webp`);
    await sharp(Buffer.from(buffer))
      .resize({ width: 400, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(outPath);
      
    const stats = fs.statSync(outPath);
    console.log(`Saved ${outPath} - ${(stats.size / 1024).toFixed(2)} KB`);
  }
}

run();
