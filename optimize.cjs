const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, 'public/images/historic/wc_2022.jpg');
const outputPath = path.join(__dirname, 'public/images/historic/wc_2022.webp');

async function optimize() {
  const metadata = await sharp(inputPath).metadata();
  console.log(`Original: ${metadata.width}x${metadata.height}, Size: ${metadata.size} bytes`);

  // Resize to a max width of 1200 for mobile/hero, and convert to webp at 80% quality
  await sharp(inputPath)
    .resize(1200, null, { withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(outputPath);

  const newMetadata = await sharp(outputPath).metadata();
  console.log(`Optimized: ${newMetadata.width}x${newMetadata.height}, Size: ${newMetadata.size} bytes`);
}

optimize().catch(console.error);
