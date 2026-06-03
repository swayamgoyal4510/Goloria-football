const https = require('https');
const fs = require('fs');

function request(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
  });
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadImage(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) return reject('Status: ' + res.statusCode);
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', reject);
  });
}

async function getDdgImage(query) {
  try {
    const html = await request('https://duckduckgo.com/?q=' + encodeURIComponent(query) + '&iax=images&ia=images');
    const vqdMatch = html.match(/vqd="([^"]+)"/);
    if (!vqdMatch) return null;
    const vqd = vqdMatch[1];
    
    const searchUrl = 'https://duckduckgo.com/i.js?q=' + encodeURIComponent(query) + '&o=json&vqd=' + vqd;
    const jsonStr = await request(searchUrl);
    const data = JSON.parse(jsonStr);
    
    // Attempt to return first valid URL (usually the first result)
    return data.results[0].image;
  } catch (e) {
    return null;
  }
}

(async () => {
  const queries = [
    { name: 'maracana', q: 'Maracana Stadium Exterior daytime aerial photograph architecture' },
    { name: 'azteca', q: 'Estadio Azteca Exterior day aerial architecture' },
    { name: 'wembley', q: 'Wembley Stadium exterior aerial daytime architecture' },
    { name: 'lusail', q: 'Lusail Stadium exterior qatar day architecture' }
  ];

  if (!fs.existsSync('public/images/stadiums')) {
    fs.mkdirSync('public/images/stadiums', { recursive: true });
  }

  for (const item of queries) {
    console.log('Searching for ' + item.name);
    const url = await getDdgImage(item.q);
    if (url) {
      console.log('Downloading ' + item.name + ' from ' + url);
      try {
        await downloadImage(url, 'public/images/stadiums/' + item.name + '.jpg');
        console.log('Saved ' + item.name);
      } catch (e) { 
        console.log('Failed: ' + e); 
      }
    } else {
        console.log('No URL found for ' + item.name);
    }
  }
})();
