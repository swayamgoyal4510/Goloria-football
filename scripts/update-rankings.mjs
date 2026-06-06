import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'fifa-rankings.json');

async function fetchRankings() {
  console.log('[INFO] Fetching latest FIFA Rankings...');
  
  try {
    // 1. Get the HTML page to extract ALL ranking dateIds
    console.log('[INFO] Fetching FIFA website to find available dateIds...');
    const htmlRes = await fetch('https://inside.fifa.com/fifa-world-ranking/men', {
      headers: { 'User-Agent': 'GlobeTrottersBot/1.0' },
      signal: AbortSignal.timeout(10000)
    });
    if (!htmlRes.ok) throw new Error(`HTTP ${htmlRes.status} on HTML fetch`);
    
    const html = await htmlRes.text();
    
    // The date ids are in the NEXT_DATA script block
    const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
    if (!match) throw new Error("Could not find NEXT_DATA in FIFA HTML");
    
    const nextData = JSON.parse(match[1]);
    const datesData = nextData.props?.pageProps?.pageData?.ranking?.dates || [];
    
    // Extract all date IDs in chronological order (newest first)
    const allDateIds = [];
    for (const yearObj of datesData) {
      if (yearObj.dates && Array.isArray(yearObj.dates)) {
        for (const dateObj of yearObj.dates) {
          if (dateObj.id) {
             allDateIds.push(dateObj.id);
          }
        }
      }
    }
    
    if (allDateIds.length === 0) {
      throw new Error("No date IDs could be extracted from the HTML payload");
    }
    
    console.log(`[INFO] Found ${allDateIds.length} historical dates. Scanning for latest valid payload...`);
    
    // 2. Fetch the structured JSON endpoint for the dates until one returns actual data
    let json = null;
    let validDateId = null;
    
    // We try until we find a payload that has top teams in the top ranks.
    const knownTopTeams = new Set(['ARG', 'FRA', 'ESP', 'ENG', 'BRA']);
    
    for (const dateId of allDateIds) {
      console.log(`[INFO] Trying dateId: ${dateId}`);
      const apiUrl = `https://inside.fifa.com/api/ranking-overview?locale=en&dateId=${dateId}`;
      
      try {
        const apiRes = await fetch(apiUrl, {
          headers: { 'User-Agent': 'GlobeTrottersBot/1.0' },
          signal: AbortSignal.timeout(5000)
        });
        
        if (apiRes.ok) {
          const resJson = await apiRes.json();
          // Verify this payload actually contains teams
          if (resJson.rankings && Array.isArray(resJson.rankings) && resJson.rankings.length >= 200) {
            
            // Validate the payload makes sense for Men's World Ranking
            let top10KnownCount = 0;
            for (const item of resJson.rankings) {
              const ri = item.rankingItem;
              if (ri.rank <= 15 && knownTopTeams.has(ri.countryCode)) {
                top10KnownCount++;
              }
            }
            
            if (top10KnownCount >= 3) {
              json = resJson;
              validDateId = dateId;
              console.log(`[SUCCESS] Valid data found for dateId: ${dateId}`);
              break; // Stop looking, we found the latest valid one
            } else {
               console.log(`[WARN] Payload for ${dateId} was populated but failed integrity check (Top teams missing). Checking next...`);
            }
          } else {
            console.log(`[WARN] Payload for ${dateId} was empty or invalid. Checking next...`);
          }
        }
      } catch (e) {
        console.log(`[WARN] Fetch failed for ${dateId}: ${e.message}`);
      }
    }
    
    if (!json) {
      throw new Error("Exhausted all date IDs. Could not find a valid ranking payload.");
    }
    
    // 3. Process the rankings
    const rankings = [];
    
    for (const item of json.rankings) {
      const ri = item.rankingItem;
      const code = ri.countryCode;
      const rank = ri.rank;
      
      let lastUpdated = "Unknown";
      if (item.lastUpdateDate) {
        lastUpdated = new Date(item.lastUpdateDate).toISOString().split('T')[0];
      }
      
      rankings.push({
        team: ri.name,
        code: code,
        rankingPosition: rank,
        rankingPoints: ri.totalPoints,
        lastUpdated: lastUpdated,
        source: "inside.fifa.com API"
      });
    }
    
    // 5. Save metadata
    fs.writeFileSync(DATA_FILE, JSON.stringify(rankings, null, 2));
    
    console.log(`[SUCCESS] Generated & saved rankings for ${rankings.length} teams.`);
    console.log(`[DIFF] ${rankings[0].team} is #1 with ${rankings[0].rankingPoints} pts.`);
    
  } catch (error) {
    console.error(`[ERROR] Ranking update failed: ${error.message}`);
    console.error(`[INFO] Previous ranking dataset remains unchanged. No synthetic data generated.`);
    process.exit(1);
  }
}

fetchRankings();
