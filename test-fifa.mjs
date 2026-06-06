async function test() {
  const res = await fetch(`https://inside.fifa.com/api/ranking-overview?locale=en`);
  if (res.ok) {
    const json = await res.json();
    console.log(`Returned ${json.rankings?.length || 0} teams.`);
    if (json.rankings?.length > 0) {
      console.log("Top 5:", json.rankings.slice(0, 5).map(r => r.rankingItem.name));
      console.log("Last Update:", json.rankings[0].lastUpdateDate);
    }
  } else {
    console.log(`Failed ${res.status}`);
  }
}
test();
