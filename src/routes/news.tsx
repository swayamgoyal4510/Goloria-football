import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { NEWS_DATA } from "@/lib/news-data";

export const Route = createFileRoute("/news")({ component: NewsPage });

const FILTERS = ["All", "FIFA", "Teams", "Hosts", "Records", "History"];

function NewsPage() {
  const featuredArticle = NEWS_DATA[0];
  const compactArticles = NEWS_DATA.slice(1);

  return (
    <PageShell>
      <PageHeader title="News" subtitle="World Cup News" hideSeasonSelector />
      
      {/* 1. Category Filters */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-6 mt-2">
        {FILTERS.map((filter, idx) => (
          <button
            key={filter}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap border transition-colors ${
              idx === 0 
                ? "bg-white text-black border-white" 
                : "bg-transparent text-white/70 border-border-subtle hover:bg-white/5"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-6 pb-8">
        
        {/* 2. TODAY Group (Featured Story) */}
        <div>
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">
            Today
          </h3>
          {featuredArticle && (
            <Link
              to="/news/$articleId"
              params={{ articleId: String(featuredArticle.id) }}
              className="block active:scale-[0.98] transition-transform"
            >
              <article className="flex flex-col overflow-hidden rounded-2xl bg-[var(--card)] border border-border-subtle cursor-pointer">
                <div className="h-[200px] w-full shrink-0 overflow-hidden bg-[#111111]">
                  <img 
                    src={featuredArticle.image} 
                    alt={featuredArticle.headline} 
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-foreground leading-tight mb-2">
                    {featuredArticle.headline}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-foreground">{featuredArticle.source}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span className="text-[11px] font-medium text-muted-foreground">{featuredArticle.time}</span>
                  </div>
                </div>
              </article>
            </Link>
          )}
        </div>

        {/* 3. THIS WEEK Group (Compact Articles) */}
        <div>
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">
            This Week
          </h3>
          <div className="flex flex-col gap-3">
            {compactArticles.map((article) => (
              <Link
                key={article.id}
                to="/news/$articleId"
                params={{ articleId: String(article.id) }}
                className="block active:scale-[0.98] transition-transform"
              >
                <article className="flex gap-3 p-2.5 rounded-xl bg-[var(--card)] border border-border-subtle cursor-pointer">
                  <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-lg bg-[#111111]">
                    <img 
                      src={article.image} 
                      alt={article.headline} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  
                  <div className="flex flex-col justify-center py-0.5 flex-1 pr-1">
                    <h3 className="text-[14px] font-bold text-foreground line-clamp-2 leading-snug mb-1.5">
                      {article.headline}
                    </h3>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-foreground uppercase tracking-wide">{article.source}</span>
                      <span className="h-0.5 w-0.5 rounded-full bg-white/20" />
                      <span className="text-[10px] font-medium text-muted-foreground">{article.time}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </PageShell>
  );
}
