import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { NEWS_DATA } from "@/lib/news-data";

export const Route = createFileRoute("/news")({ component: NewsPage });

function NewsPage() {
  return (
    <PageShell>
      <PageHeader title="News" subtitle="World Cup News" hideSeasonSelector />
      
      <div className="flex flex-col gap-3 pb-8">
        {NEWS_DATA.map((article) => (
          <Link
            key={article.id}
            to="/news/$articleId"
            params={{ articleId: String(article.id) }}
            className="block active:scale-[0.98] transition-transform"
          >
            <article className="flex gap-4 p-3 rounded-2xl bg-[var(--card)] border border-border-subtle cursor-pointer">
              <div className="h-[90px] w-[100px] shrink-0 overflow-hidden rounded-[14px] bg-[#111111]">
                <img 
                  src={article.image} 
                  alt={article.headline} 
                  className="h-full w-full object-cover"
                />
              </div>
              
              <div className="flex flex-col justify-between py-1 flex-1 pr-1">
                <h3 className="text-[14px] font-bold text-foreground line-clamp-3 leading-snug">
                  {article.headline}
                </h3>
                
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[11px] font-bold text-foreground">{article.source}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span className="text-[11px] font-medium text-muted-foreground">{article.time}</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
