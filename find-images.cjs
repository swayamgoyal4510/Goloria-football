const queryUrls = [
  'https://en.wikipedia.org/wiki/Andr%C3%A9s_Iniesta'
];

(async () => {
  for (const url of queryUrls) {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const data = await res.text();
    console.log('--- ' + url + ' ---');
    const matches = data.match(/<img[^>]+src=\"\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/[^>]+>/g);
    if (matches) {
      matches.slice(0, 10).forEach(m => {
        const srcMatch = m.match(/src=\"\/\/([^\"]+)\"/);
        if (srcMatch) console.log('https://' + srcMatch[1]);
      });
    }
  }
})();
