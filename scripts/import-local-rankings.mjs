import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'fifa-rankings.json');

function importRankings(inputFilePath) {
  if (!inputFilePath) {
    console.error('Usage: node scripts/import-local-rankings.mjs <path-to-json>');
    process.exit(1);
  }

  const absoluteInputPath = path.resolve(process.cwd(), inputFilePath);
  
  if (!fs.existsSync(absoluteInputPath)) {
    console.error(`Error: File not found at ${absoluteInputPath}`);
    process.exit(1);
  }

  try {
    const rawData = fs.readFileSync(absoluteInputPath, 'utf8');
    const jsonData = JSON.parse(rawData);

    if (!Array.isArray(jsonData)) {
      console.error('Error: Expected a JSON array of teams.');
      process.exit(1);
    }

    const transformedData = jsonData.map(item => ({
      team: item.team,
      code: item.code,
      rankingPosition: item.rank || item.rankingPosition,
      rankingPoints: item.points || item.rankingPoints,
      lastUpdated: new Date().toISOString().split('T')[0]
    }));

    fs.writeFileSync(DATA_FILE, JSON.stringify(transformedData, null, 2));

    console.log(`[SUCCESS] Imported and transformed rankings for ${transformedData.length} teams.`);
    console.log(`[DIFF] ${transformedData[0].team} is #1 with ${transformedData[0].rankingPoints} pts.`);

  } catch (error) {
    console.error(`[ERROR] Failed to import rankings: ${error.message}`);
    process.exit(1);
  }
}

const inputPath = process.argv[2];
importRankings(inputPath);
