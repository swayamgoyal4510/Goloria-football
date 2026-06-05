import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { useQuery } from "@tanstack/react-query";
import { getLiveNews } from "@/lib/news-service";
import { Newspaper, AlertCircle, Trophy, Globe, ArrowRightLeft, Shield } from "lucide-react";

export function ArticleImage({ image, headline, source, className }: { image: string, headline: string, source: string, className?: string }) {
  if (image.startsWith("placeholder:")) {
    const category = image.split(":")[1];

    let Icon = Shield;
    let bgGradient = "from-blue-900/60 to-blue-950/90";

    if (category === "World Cup") {
      Icon = Trophy;
      bgGradient = "from-emerald-900/60 to-emerald-950/90";
    } else if (category === "Transfers") {
      Icon = ArrowRightLeft;
      bgGradient = "from-amber-900/60 to-amber-950/90";
    } else if (category === "International") {
      Icon = Globe;
      bgGradient = "from-purple-900/60 to-purple-950/90";
    }

    return (
      <div className={`relative flex flex-col items-center justify-center bg-gradient-to-br ${bgGradient} border border-white/5 ${className}`}>
        <Icon className="w-1/3 h-1/3 text-white/10" />
        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-bold text-white/80 uppercase tracking-widest border border-white/10 shadow-sm">
          {source}
        </div>
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={headline}
      className={`object-cover ${className}`}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
        if (e.currentTarget.parentElement) {
          e.currentTarget.parentElement.style.backgroundColor = '#111';
        }
      }}
    />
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
      <header className="mb-6 pt-safe">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">News</h1>
        </div>
      </header>

      {/* FILTER BAR */}
      {!isLoading && !isError && articles && articles.length > 0 && (
        <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md -mx-5 px-5 py-3 mb-6 border-b border-white/5">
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
          <div className="h-[280px] w-full rounded-[26px] bg-white/5 animate-pulse" />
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />
                  <div className="h-[280px] w-full shrink-0 overflow-hidden relative">
                    <ArticleImage
                      image={filteredArticles[0].image}
                      headline={filteredArticles[0].headline}
                      source={filteredArticles[0].source}
                      className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                    <div className="inline-block bg-white/20 backdrop-blur-md border border-white/10 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md mb-3 shadow-md">
                      {filteredArticles[0].source}
                    </div>
                    <h3 className="text-2xl font-bold text-white leading-tight mb-2 drop-shadow-md">
                      {filteredArticles[0].headline}
                    </h3>
                    <p className="text-white/80 text-[13px] line-clamp-2 mb-3">
                      {filteredArticles[0].content}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-medium text-white/70">{filteredArticles[0].time}</span>
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          )}

          {/* ARTICLE LIST */}
          <div className="flex flex-col gap-3">
            {(selectedCategory === 'All' ? filteredArticles.slice(1) : filteredArticles).map((article) => (
              <Link
                key={article.id}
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
            ))}
          </div>

        </div>
      )}
    </PageShell>
  );
}
