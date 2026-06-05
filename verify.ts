import { getLiveNews } from './src/lib/news-service.ts';

async function verify() {
  const start = Date.now();
  const articles = await getLiveNews();
  const duration = Date.now() - start;
  
  console.log('Fetched', articles.length, 'articles in', duration, 'ms');
  
  const placeholders = articles.filter(a => a.image.startsWith('placeholder:'));
  const realImages = articles.filter(a => !a.image.startsWith('placeholder:'));
  const guardianArticles = articles.filter(a => a.source === 'The Guardian');
  const guardianRealImages = guardianArticles.filter(a => !a.image.startsWith('placeholder:'));
  
  console.log('Real Images extracted:', realImages.length);
  console.log('Placeholders applied:', placeholders.length);
  console.log('Guardian articles total:', guardianArticles.length);
  console.log('Guardian articles with real images:', guardianRealImages.length);
  
  console.log('\nTop 5 articles:');
  for (let i = 0; i < Math.min(5, articles.length); i++) {
    console.log(`[${articles[i].source}] ${articles[i].headline.substring(0, 50)}... -> Image: ${articles[i].image.substring(0, 50)}...`);
  }
}
verify();
