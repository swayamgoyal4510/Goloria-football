const https = require('https');
const queryUrls = [
  'https://en.wikipedia.org/wiki/Argentina_v_England_(1986_FIFA_World_Cup)',
  'https://en.wikipedia.org/wiki/Zinedine_Zidane',
  'https://en.wikipedia.org/wiki/2010_FIFA_World_Cup_final',
  'https://en.wikipedia.org/wiki/2022_FIFA_World_Cup_final'
];

queryUrls.forEach(url => {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('--- ' + url + ' ---');
      const matches = data.match(/<img[^>]+src=\"\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/[^>]+>/g);
      if (matches) {
        matches.slice(0, 10).forEach(m => {
          const srcMatch = m.match(/src=\"\/\/([^\"]+)\"/);
          if (srcMatch) console.log('https://' + srcMatch[1]);
        });
      }
    });
  });
});
