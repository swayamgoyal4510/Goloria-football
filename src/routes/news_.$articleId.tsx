import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { NEWS_DATA } from "@/lib/news-data";
import { ErrorBlock } from "@/components/PageShell";

export const Route = createFileRoute("/news_/$articleId")({
  component: ArticlePage,
});

function ArticlePage() {
  const { articleId } = Route.useParams();
  const router = useRouter();
  
  const article = NEWS_DATA.find((a) => String(a.id) === articleId);

  if (!article) {
    return (
      <div className="min-h-screen bg-background p-5 pt-12 text-foreground">
        <ErrorBlock 
          message="The news article you are looking for does not exist." 
        />
      </div>
    );
  }

  // Split content by paragraphs (empty lines)
  const paragraphs = article.content.split('\n\n').filter(p => p.trim() !== '');

  // Get up to 3 related articles (exclude current)
  const relatedArticles = NEWS_DATA.filter((a) => String(a.id) !== articleId).slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Hero Image */}
      <div className="relative h-[250px] w-full bg-[#111111]">
        <img 
          src={article.image} 
          alt={article.headline} 
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
      </div>

      {/* Content Container */}
      <div className="mx-auto max-w-[480px] px-5 -mt-6 relative z-10">
        
        {/* Navigation Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link 
            to="/news" 
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--card)] border border-border-subtle text-foreground active:scale-95 transition-transform"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            World Cup News
          </span>
        </div>

        {/* Meta Info */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold text-foreground">{article.source}</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span className="text-xs font-medium text-muted-foreground">{article.time}</span>
        </div>

        {/* Headline */}
        <h1 className="text-2xl font-bold text-foreground leading-tight mb-6">
          {article.headline}
        </h1>

        {/* Article Body */}
        <div className="space-y-5 text-[15px] leading-relaxed text-[#c0c0c0]">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        
        {/* Related Stories */}
        {relatedArticles.length > 0 && (
          <div className="mt-12 border-t border-border-subtle pt-8">
            <h2 className="text-lg font-bold text-foreground mb-4">Related Stories</h2>
            <div className="flex flex-col gap-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to="/news/$articleId"
                  params={{ articleId: String(rel.id) }}
                  className="block active:scale-[0.98] transition-transform"
                >
                  <article className="flex gap-4 p-3 rounded-2xl bg-[var(--card)] border border-border-subtle cursor-pointer hover:bg-hover transition-colors">
                    <div className="h-[90px] w-[100px] shrink-0 overflow-hidden rounded-[14px] bg-[#111111]">
                      <img 
                        src={rel.image} 
                        alt={rel.headline} 
                        className="h-full w-full object-cover"
                      />
                    </div>
                    
                    <div className="flex flex-col justify-between py-1 flex-1 pr-1">
                      <h3 className="text-[14px] font-bold text-foreground line-clamp-3 leading-snug">
                        {rel.headline}
                      </h3>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[11px] font-bold text-foreground">{rel.source}</span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="text-[11px] font-medium text-muted-foreground">{rel.time}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
