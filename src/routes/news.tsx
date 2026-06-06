import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { useQuery } from "@tanstack/react-query";
import { getLiveNews } from "@/lib/news-service";
import { Newspaper, AlertCircle, Trophy, Globe, ArrowRightLeft, Shield } from "lucide-react";

export function ArticleImage({ image, headline, source, className }: { image: string, headline: string, source: string, className?: string }) {
  // If a placeholder string somehow makes it here, use the fallback image directly
  const finalImage = image.startsWith("placeholder:") ? "/images/historic/wc_2022.webp" : image;

  return (
    <img
      src={finalImage}
      alt={headline}
      className={`object-cover ${className}`}
      onError={(e) => {
        e.currentTarget.src = '/images/historic/wc_2022.webp';
      }}
    />
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mt-6 mb-4">
      <h2 className="text-[14px] font-bold uppercase tracking-wider text-muted-foreground/80">{title}</h2>
      <div className="h-px bg-white/5 flex-1" />
    </div>
  );
}

function StandardArticleCard({ article }: { article: any }) {
  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      className="block active:scale-[0.98] transition-transform group"
    >
      <article className="flex gap-4 p-4 rounded-[20px] bg-[var(--card)] border border-white/5 shadow-sm hover:shadow-md hover:bg-white/5 transition-all cursor-pointer items-center">
        {!article.image.startsWith("placeholder:") && (
          <div className="h-[84px] w-[120px] shrink-0 overflow-hidden rounded-[14px] bg-[#111111] relative">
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
            {article.headline}
          </h3>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium text-muted-foreground">{article.time}</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] bg-white/10 text-white">{article.source}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function LargeArticleCard({ article }: { article: any }) {
  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      className="block active:scale-[0.98] transition-transform group"
    >
      <article className="flex flex-col overflow-hidden rounded-[20px] bg-[var(--card)] border border-white/5 shadow-sm hover:shadow-md hover:bg-white/5 transition-all cursor-pointer h-full">
        <div className="h-[140px] w-full shrink-0 overflow-hidden relative bg-[#111111]">
          <ArticleImage
            image={article.image}
            headline={article.headline}
            source={article.source}
            className="absolute inset-0 h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex flex-col flex-1 p-4">
          <h3 className="text-[15px] font-bold text-foreground line-clamp-3 leading-snug mb-3 flex-1">
            {article.headline}
          </h3>
          <div className="flex items-center gap-2 mt-auto">
            <span className="text-[10px] font-medium text-muted-foreground">{article.time}</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] bg-white/10 text-white truncate max-w-[100px]">{article.source}</span>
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

  const filteredArticles = articles?.filter(a => {
    if (selectedCategory === 'All') return true;

    const searchStr = (a.headline + ' ' + a.content).toLowerCase();

    if (selectedCategory === 'World Cup') {
      const wcTerms = ['world cup', 'wc 2026', 'fifa world cup', 'host', 'qualifier', 'stadium'];
      return wcTerms.some(term => searchStr.includes(term));
    }

    if (selectedCategory === 'International') {
      const intlTerms = [
        'national team', 'fifa ranking', 'friendly', 'friendlies', 'nations league', 'copa america', 'euros', 'afcon', 'asian cup', 'concacaf',
        'england', 'brazil', 'argentina', 'france', 'germany', 'spain', 'portugal', 'italy', 'netherlands'
      ];
      return intlTerms.some(term => searchStr.includes(term));
    }

    if (selectedCategory === 'Club Football') {
      const clubTerms = [
        'premier league', 'champions league', 'europa league', 'conference league', 'la liga', 'serie a', 'bundesliga', 'ligue 1',
        'arsenal', 'liverpool', 'manchester city', 'manchester united', 'man city', 'man utd', 'chelsea', 'barcelona', 'real madrid',
        'bayern munich', 'psg', 'inter milan', 'ac milan', 'juventus', 'tottenham', 'spurs', 'manager'
      ];
      return clubTerms.some(term => searchStr.includes(term));
    }

    if (selectedCategory === 'Transfers') {
      const transferTerms = ['transfer', 'signing', 'loan', 'contract', 'bid', 'release clause', 'market'];
      return transferTerms.some(term => searchStr.includes(term));
    }

    return true;
  }) || [];

  return (
    <PageShell>
      {/* 1. HEADER */}
      <header className="-mt-4 mb-1.5 pt-safe">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">News</h1>
        </div>
      </header>

      {/* FILTER BAR */}
      {!isLoading && !isError && articles && articles.length > 0 && (
        <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md -mx-5 px-5 py-1.5 mb-2 border-b border-white/5">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            {['All', 'World Cup', 'International', 'Club Football', 'Transfers'].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${selectedCategory === category
                    ? 'bg-white text-black'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-8 pb-8">
          <div className="h-[180px] w-full rounded-[26px] bg-white/5 animate-pulse" />
          <div>
            <div className="h-4 w-32 bg-white/5 rounded animate-pulse mb-4" />
            <div className="flex gap-4 overflow-x-hidden">
              <div className="h-[260px] w-[240px] rounded-[22px] bg-white/5 animate-pulse shrink-0" />
              <div className="h-[260px] w-[240px] rounded-[22px] bg-white/5 animate-pulse shrink-0" />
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
                <article className="relative flex flex-col overflow-hidden rounded-[26px] border border-white/5 shadow-2xl bg-[#111111] cursor-pointer group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10 pointer-events-none" />
                  <div className="h-[180px] w-full shrink-0 overflow-hidden relative">
                    <ArticleImage
                      image={filteredArticles[0].image}
                      headline={filteredArticles[0].headline}
                      source={filteredArticles[0].source}
                      className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                    <div className="inline-block bg-white/20 backdrop-blur-md border border-white/10 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md mb-1.5 shadow-md">
                      {filteredArticles[0].source}
                    </div>
                    <h3 className="text-[20px] font-bold text-white leading-tight mb-1 drop-shadow-md line-clamp-2">
                      {filteredArticles[0].headline}
                    </h3>
                    <p className="text-white/80 text-[12px] line-clamp-1 mb-1.5">
                      {filteredArticles[0].content}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-medium text-white/70">{filteredArticles[0].time}</span>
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

            return (
              <div className="flex flex-col">
                {/* Top Stories (first 3) */}
                <div className="flex flex-col gap-3">
                  {list.slice(0, 3).map((article) => (
                    <StandardArticleCard key={article.id} article={article} />
                  ))}
                </div>

                {/* Trending Now (next 2) */}
                {list.length > 3 && (
                  <>
                    <SectionDivider title="Trending Now" />
                    <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3">
                      {list.slice(3, 5).map((article) => (
                        <LargeArticleCard key={article.id} article={article} />
                      ))}
                    </div>
                  </>
                )}

                {/* Latest News (remaining) */}
                {list.length > 5 && (
                  <>
                    <SectionDivider title="Latest News" />
                    <div className="flex flex-col gap-3">
                      {list.slice(5).map((article) => (
                        <StandardArticleCard key={article.id} article={article} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })()}

        </div>
      )}
    </PageShell>
  );
}
