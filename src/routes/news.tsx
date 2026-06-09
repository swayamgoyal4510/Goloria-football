import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageShell } from "@/components/PageShell";
import { useQuery } from "@tanstack/react-query";
import { getLiveNews, type NewsArticle } from "@/lib/news-service";
import { Newspaper, AlertCircle, Trophy, Globe, ArrowRightLeft, Shield } from "lucide-react";
import { formatDistanceToNow } from "date-fns";



export function decodeHTMLEntities(text: string | undefined | null) {
  if (!text) return "";
  const entities: Record<string, string> = {
    '&#39;': "'",
    '&#8217;': "'",
    '&#8216;': "'",
    '&#8220;': '"',
    '&#8221;': '"',
    '&#8211;': '-',
    '&#8212;': '—',
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&apos;': "'",
    '&nbsp;': ' '
  };
  return text.replace(/&#?\w+;/g, match => entities[match] || match);
}

export function ArticleImage({ image, headline, source, className }: { image: string, headline: string, source: string, className?: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) return null;

  return (
    <img
      src={image}
      alt={headline}
      className={`object-cover ${className}`}
      onError={() => setHasError(true)}
    />
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mt-6 mb-4">
      <h2 className="text-[14px] font-bold uppercase tracking-wider text-muted-foreground/80">{title}</h2>
      <div className="h-px bg-border-subtle flex-1" />
    </div>
  );
}

function StandardArticleCard({ article }: { article: NewsArticle }) {
  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      className="block active:scale-[0.98] transition-transform group"
    >
      <article className="flex gap-4 p-4 rounded-[20px] bg-[var(--card)] border border-border-subtle shadow-sm hover:shadow-md hover:bg-hover transition-all cursor-pointer items-center">
        {!article.image.startsWith("placeholder:") && (
          <div className="h-[84px] w-[120px] shrink-0 overflow-hidden rounded-[14px] bg-muted relative">
            <ArticleImage
              image={article.image}
              headline={article.headline}
              source={article.source}
              className="absolute inset-0 h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        <div className="flex flex-col justify-center flex-1 py-1 pr-2">
          <h3 className="text-[15px] font-bold text-foreground line-clamp-3 leading-snug mb-3">
            {decodeHTMLEntities(article.headline)}
          </h3>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium text-muted-foreground">{formatDistanceToNow(article.pubDateUnix, { addSuffix: true })}</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] bg-foreground/5 text-foreground">{article.source}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function LargeArticleCard({ article }: { article: NewsArticle }) {
  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      className="block active:scale-[0.98] transition-transform group"
    >
      <article className="flex flex-col overflow-hidden rounded-[20px] bg-[var(--card)] border border-border-subtle shadow-sm hover:shadow-md hover:bg-hover transition-all cursor-pointer h-full">
        {!article.image.startsWith("placeholder:") && (
          <div className="h-[140px] w-full shrink-0 overflow-hidden relative bg-muted">
            <ArticleImage
              image={article.image}
              headline={article.headline}
              source={article.source}
              className="absolute inset-0 h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="flex flex-col flex-1 p-4">
          <h3 className="text-[15px] font-bold text-foreground line-clamp-3 leading-snug mb-3 flex-1">
            {decodeHTMLEntities(article.headline)}
          </h3>
          <div className="flex items-center gap-2 mt-auto">
            <span className="text-[10px] font-medium text-muted-foreground">{formatDistanceToNow(article.pubDateUnix, { addSuffix: true })}</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] bg-foreground/5 text-foreground truncate max-w-[100px]">{article.source}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export const Route = createFileRoute("/news")({ component: NewsPage });

function NewsPage() {
  const { data: articles, isLoading, isError, refetch } = useQuery({
    queryKey: ["live-news"],
    queryFn: () => getLiveNews(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "/images/historic/wc_2022.webp";
  };

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(4);

  const filteredArticles = useMemo(() => {
    if (!articles) return [];
    if (selectedCategory === 'All') return articles;

    return articles.filter(a => {
      const searchStr = `${a.headline} ${a.content}`.toLowerCase();
      
      const patterns: Record<string, string[]> = {
        'World Cup': ['world cup', 'wc 2026', 'fifa world cup', 'host', 'qualifier', 'stadium'],
        'International': [
          'national team', 'fifa ranking', 'friendly', 'friendlies', 'nations league', 'copa america', 'euros', 'afcon', 'asian cup', 'concacaf',
          'england', 'brazil', 'argentina', 'france', 'germany', 'spain', 'portugal', 'italy', 'netherlands'
        ],
        'Club Football': [
          'premier league', 'champions league', 'europa league', 'conference league', 'la liga', 'serie a', 'bundesliga', 'ligue 1',
          'arsenal', 'liverpool', 'manchester city', 'manchester united', 'man city', 'man utd', 'chelsea', 'barcelona', 'real madrid',
          'bayern munich', 'psg', 'inter milan', 'ac milan', 'juventus', 'tottenham', 'spurs', 'manager'
        ],
        'Transfers': ['transfer', 'signing', 'loan', 'contract', 'bid', 'release clause', 'market'],
      };

      return (patterns[selectedCategory] ?? []).some(term => searchStr.includes(term));
    });
  }, [articles, selectedCategory]);

  return (
    <PageShell>
      {/* 1. HEADER */}
      <header className="mb-3 pt-safe">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">News</h1>
        </div>
      </header>

      {/* FILTER BAR */}
      {!isLoading && !isError && articles && articles.length > 0 && (
        <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md -mx-5 px-5 py-1.5 mb-2 border-b border-border-subtle">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            {['All', 'World Cup', 'International', 'Club Football', 'Transfers'].map(category => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleCount(4);
                }}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${selectedCategory === category
                  ? 'bg-foreground text-background'
                  : 'bg-muted text-muted-foreground hover:bg-hover hover:text-foreground'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-4 w-full pb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse bg-[var(--card)] border border-border-subtle rounded-2xl p-4 h-32 w-full flex flex-col justify-between">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              <div className="flex justify-between items-center mt-4">
                 <div className="h-3 bg-muted rounded w-1/4"></div>
                 <div className="h-8 w-8 bg-muted rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <AlertCircle className="w-12 h-12 text-red-500" />
          <h3 className="text-lg font-bold">Failed to load news</h3>
          <p className="text-sm text-muted-foreground">We couldn't reach the news servers at this time.</p>
          <button onClick={() => refetch()} className="mt-4 px-4 py-2 bg-secondary rounded-full text-sm font-medium hover:bg-hover-strong transition-colors">
            Try Again
          </button>
        </div>
      ) : !filteredArticles || filteredArticles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <Newspaper className="w-12 h-12 text-muted-foreground/50" />
          <h3 className="text-lg font-bold">No news available</h3>
          <p className="text-sm text-muted-foreground">Check back later for the latest updates.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 pb-8">

          {/* FEATURED STORY (If 'All' is selected, otherwise just list) */}
          {selectedCategory === 'All' && filteredArticles.length > 0 && (
            <div className="mb-4">
              <Link
                to="/news/$articleId"
                params={{ articleId: filteredArticles[0].id }}
                className="block active:scale-[0.98] transition-transform"
              >
                <article className="relative flex flex-col overflow-hidden rounded-[26px] border border-border-subtle shadow-2xl bg-card cursor-pointer group">
                  {!filteredArticles[0].image.startsWith("placeholder:") && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10 pointer-events-none" />
                      <div className="h-[180px] w-full shrink-0 overflow-hidden relative">
                        <ArticleImage
                          image={filteredArticles[0].image}
                          headline={filteredArticles[0].headline}
                          source={filteredArticles[0].source}
                          className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                        />
                      </div>
                    </>
                  )}
                  <div className={`p-4 z-20 ${!filteredArticles[0].image.startsWith("placeholder:") ? "absolute bottom-0 left-0 right-0" : ""}`}>
                    <div className="inline-block bg-muted/20 backdrop-blur-md border border-border text-foreground text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md mb-1.5 shadow-sm">
                      {filteredArticles[0].source}
                    </div>
                    <h3 className={`text-[20px] font-bold leading-tight mb-1 line-clamp-2 ${!filteredArticles[0].image.startsWith("placeholder:") ? "text-white drop-shadow-md" : "text-foreground"}`}>
                      {decodeHTMLEntities(filteredArticles[0].headline)}
                    </h3>
                    <p className={`text-[12px] line-clamp-1 mb-1.5 ${!filteredArticles[0].image.startsWith("placeholder:") ? "text-white/80" : "text-muted-foreground"}`}>
                      {decodeHTMLEntities(filteredArticles[0].content)}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-medium ${!filteredArticles[0].image.startsWith("placeholder:") ? "text-white/70" : "text-muted-foreground"}`}>{formatDistanceToNow(filteredArticles[0].pubDateUnix, { addSuffix: true })}</span>
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          )}

          {/* CURATED FEED LIST */}
          {(() => {
            const list = selectedCategory === 'All' ? filteredArticles.slice(1) : filteredArticles;
            if (list.length === 0) return null;

            const visibleList = list.slice(0, visibleCount);

            return (
              <div className="flex flex-col">
                {/* Top Stories (first 3) */}
                <div className="flex flex-col gap-3">
                  {visibleList.slice(0, 3).map((article) => (
                    <StandardArticleCard key={article.id} article={article} />
                  ))}
                </div>

                {/* Trending Now (next 2) */}
                {visibleList.length > 3 && (
                  <>
                    <SectionDivider title="Trending Now" />
                    <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3">
                      {visibleList.slice(3, 5).map((article) => (
                        <LargeArticleCard key={article.id} article={article} />
                      ))}
                    </div>
                  </>
                )}

                {/* Latest News (remaining) */}
                {visibleList.length > 5 && (
                  <>
                    <SectionDivider title="Latest News" />
                    <div className="flex flex-col gap-3">
                      {visibleList.slice(5).map((article) => (
                        <StandardArticleCard key={article.id} article={article} />
                      ))}
                    </div>
                  </>
                )}

                {/* Read More Button */}
                {visibleCount < list.length && (
                  <button 
                    onClick={() => setVisibleCount(c => c + 4)}
                    className="mt-6 w-full py-3.5 rounded-[16px] bg-[var(--card)] border border-border-subtle text-[13px] font-bold text-foreground hover:bg-hover active:scale-[0.98] transition-all shadow-sm flex justify-center items-center gap-2"
                  >
                    Read More <span className="text-muted-foreground text-[10px] font-medium">({list.length - visibleCount} remaining)</span>
                  </button>
                )}
              </div>
            );
          })()}

        </div>
      )}
    </PageShell>
  );
}
