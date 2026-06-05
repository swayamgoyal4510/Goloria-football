import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { useQuery } from "@tanstack/react-query";
import { getLiveNews } from "@/lib/news-service";
import { Newspaper, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/news")({ component: NewsPage });

function NewsPage() {
  const { data: articles, isLoading, isError, refetch } = useQuery({
    queryKey: ["live-news"],
    queryFn: () => getLiveNews(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const featuredArticle = articles?.[0];
  const breakingArticles = articles?.slice(1, 3) || [];
  const latestArticles = articles?.slice(3) || [];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "/images/historic/wc_2022.webp";
  };

  return (
    <PageShell>
      {/* 1. HEADER */}
      <header className="mb-6 pt-safe">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">News</h1>
        </div>
      </header>

      {isLoading ? (
        <div className="flex flex-col gap-8 pb-8">
          {/* Skeletons */}
          <div className="h-[280px] w-full rounded-[26px] bg-white/5 animate-pulse" />
          
          <div>
            <div className="h-4 w-32 bg-white/5 rounded animate-pulse mb-4" />
            <div className="flex gap-4 overflow-x-hidden">
              <div className="h-[260px] w-[240px] rounded-[22px] bg-white/5 animate-pulse shrink-0" />
              <div className="h-[260px] w-[240px] rounded-[22px] bg-white/5 animate-pulse shrink-0" />
            </div>
          </div>

          <div>
             <div className="h-4 w-32 bg-white/5 rounded animate-pulse mb-4" />
             <div className="flex flex-col gap-3">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex gap-4 p-3 rounded-[20px] bg-white/5 animate-pulse h-[108px]" />
               ))}
             </div>
          </div>
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <AlertCircle className="w-12 h-12 text-red-500" />
          <h3 className="text-lg font-bold">Failed to load news</h3>
          <p className="text-sm text-muted-foreground">We couldn't reach the news servers at this time.</p>
          <button onClick={() => refetch()} className="mt-4 px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors">
            Try Again
          </button>
        </div>
      ) : !articles || articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <Newspaper className="w-12 h-12 text-muted-foreground/50" />
          <h3 className="text-lg font-bold">No news available</h3>
          <p className="text-sm text-muted-foreground">Check back later for the latest updates.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-8 pb-8">
          
          {/* 2. HERO (Featured Story) */}
          {featuredArticle && (
            <a
              href={featuredArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block active:scale-[0.98] transition-transform"
            >
              <article className="relative flex flex-col overflow-hidden rounded-[26px] border border-white/5 shadow-2xl bg-[#111111] cursor-pointer group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />
                <div className="h-[280px] w-full shrink-0 overflow-hidden">
                  <img 
                    src={featuredArticle.image} 
                    alt={featuredArticle.headline} 
                    onError={handleImageError}
                    className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                  <div className="inline-block bg-foreground text-background text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-[4px] mb-3 shadow-md">
                    Featured
                  </div>
                  <h3 className="text-2xl font-bold text-white leading-tight mb-2 drop-shadow-md">
                    {featuredArticle.headline}
                  </h3>
                  <p className="text-white/80 text-[13px] line-clamp-2 mb-3">
                    {featuredArticle.content}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-white/70">{featuredArticle.time}</span>
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    <span className="text-[11px] font-medium text-white/90">{featuredArticle.source}</span>
                  </div>
                </div>
              </article>
            </a>
          )}

          {/* 3. BREAKING / TRENDING */}
          {breakingArticles.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Breaking / Trending
                </h3>
              </div>
              
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2">
                {breakingArticles.map((article, idx) => (
                  <a
                    key={article.id}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block active:scale-[0.98] transition-transform snap-start shrink-0 w-[240px]"
                  >
                    <article className="relative overflow-hidden rounded-[22px] bg-[var(--card)] border border-white/5 shadow-lg h-[260px] group cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none" />
                      <img 
                        src={article.image} 
                        alt={article.headline} 
                        onError={handleImageError}
                        className="absolute inset-0 h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 z-20">
                        <div className={`text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-[4px] shadow-sm ${idx === 0 ? 'bg-red-500' : 'bg-red-500/80'}`}>
                          {idx === 0 ? 'Breaking' : 'Trending'}
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                        <h3 className="text-[15px] font-bold text-white leading-tight mb-2 drop-shadow-md">
                          {article.headline}
                        </h3>
                        <div className="text-[11px] font-medium text-white/70">
                          {article.time}
                        </div>
                      </div>
                    </article>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 4. LATEST NEWS */}
          {latestArticles.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-[11px] font-bold text-foreground uppercase tracking-widest">
                  Latest News
                </h3>
              </div>
              
              <div className="flex flex-col gap-3">
                {latestArticles.map((article) => (
                  <a
                    key={article.id}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block active:scale-[0.98] transition-transform group"
                  >
                    <article className="flex gap-4 p-3 rounded-[20px] bg-[var(--card)] border border-white/5 shadow-sm hover:shadow-md hover:bg-white/5 transition-all cursor-pointer items-center">
                      <div className="h-[84px] w-[120px] shrink-0 overflow-hidden rounded-[14px] bg-[#111111]">
                        <img 
                          src={article.image} 
                          alt={article.headline} 
                          onError={handleImageError}
                          className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      
                      <div className="flex flex-col justify-center flex-1 py-1 pr-2">
                        <h3 className="text-[14px] font-bold text-foreground line-clamp-2 leading-snug mb-2">
                          {article.headline}
                        </h3>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-medium text-muted-foreground">{article.time}</span>
                          <span className="h-1 w-1 rounded-full bg-white/20" />
                          <span className="text-[10px] font-bold text-foreground/80">{article.source}</span>
                        </div>
                      </div>
                    </article>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </PageShell>
  );
}
