const fs = require('fs');
const path = require('path');

const targetFiles = [
  'src/routes/appearance.tsx',
  'src/routes/language.tsx',
  'src/routes/about.tsx',
  'src/routes/contact-support.tsx',
  'src/routes/faq.tsx'
];

targetFiles.forEach(filePath => {
  const fullPath = path.join(__dirname, filePath);
  if (!fs.existsSync(fullPath)) return;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Replace PageHeader without hideSeasonSelector
  // Example: <PageHeader title="Appearance" subtitle="Customize your visual experience" backTo="/more" />
  content = content.replace(/(<PageHeader[^>]+)(?<!hideSeasonSelector\s*)\/?>/g, (match, p1) => {
    if (match.includes('hideSeasonSelector')) return match; // just in case
    // if the match ends with />, we want to insert hideSeasonSelector before it
    if (match.endsWith('/>')) {
      return match.replace('/>', 'hideSeasonSelector />');
    }
    // if it ends with >
    if (match.endsWith('>')) {
      return match.replace('>', ' hideSeasonSelector>');
    }
    return match;
  });

  fs.writeFileSync(fullPath, content);
  console.log(`Added hideSeasonSelector to ${filePath}`);
});
