import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ChevronLeft, Newspaper } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getLiveNews } from "@/lib/news-service";
import { ErrorBlock } from "@/components/PageShell";
import { ArticleImage } from "./news";

export const Route = createFileRoute("/news_/$articleId")({
  component: ArticlePage,
});

function ArticlePage() {
  const { articleId } = Route.useParams();
  const router = useRouter();

  const { data: articles, isLoading, isError } = useQuery({
    queryKey: ["live-news"],
    queryFn: () => getLiveNews(),
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-5 pt-safe text-foreground animate-pulse">
        <div className="h-10 bg-white/5 rounded-md w-full mb-4 mt-6"></div>
        <div className="h-10 bg-white/5 rounded-md w-3/4 mb-6"></div>
        <div className="h-4 bg-white/5 rounded-md w-1/4 mb-8"></div>
        <div className="h-6 bg-white/5 rounded-md w-full mb-8"></div>
        <div className="aspect-video w-full rounded-2xl bg-white/5 mb-8"></div>
        <div className="space-y-4">
          <div className="h-4 bg-white/5 rounded-md w-full"></div>
          <div className="h-4 bg-white/5 rounded-md w-full"></div>
          <div className="h-4 bg-white/5 rounded-md w-5/6"></div>
        </div>
      </div>
    );
  }

  if (isError || !articles) {
    return (
      <div className="min-h-screen bg-background p-5 pt-safe text-foreground flex flex-col pt-12">
        <ErrorBlock message="Failed to load news articles. Please try again." />
      </div>
    );
  }

  const article = articles.find((a) => a.id === articleId);

  if (!article) {
    return (
      <div className="min-h-screen bg-background p-5 pt-safe text-foreground flex flex-col pt-12">
        <ErrorBlock message="The news article you are looking for does not exist or has expired." />
      </div>
    );
  }

  const hasContent = article.content && article.content.trim().length > 0;
  const paragraphs = hasContent ? article.content.split('\n\n').filter(p => p.trim() !== '') : [];

  // Prioritize diversity in Related Stories
  const otherArticles = articles.filter((a) => a.id !== articleId);
  const differentSource = otherArticles.filter(a => a.source !== article.source);
  const sameSource = otherArticles.filter(a => a.source === article.source);

  // Try to get 4 articles from different sources first, fallback to same source if needed
  const relatedArticles = [...differentSource, ...sameSource].slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground pb-4 pt-safe">
      <article className="mx-auto max-w-[640px] px-5 pt-6">
        {/* 1. Headline */}
        <h1 className="text-[28px] md:text-[34px] font-bold text-white leading-[1.2] mb-5 tracking-tight">
          {article.headline}
        </h1>

        {/* 2. Source + Time */}
        <div className="flex items-center gap-2 mb-8">
          <span className="text-[13px] font-bold text-white/90 tracking-wide">{article.source}</span>
          <span className="text-white/30">•</span>
          <span className="text-[13px] font-medium text-white/60">{article.time}</span>
        </div>

        {/* 3. Summary (First Paragraph) */}
        {hasContent && paragraphs.length > 0 && (
          <p className="text-[18px] md:text-[20px] text-white/95 font-medium leading-relaxed mb-8">
            {paragraphs[0]}
          </p>
        )}

        {/* 4. Image */}
        {!article.image.startsWith("placeholder:") && (
          <div className="w-full aspect-video rounded-[16px] md:rounded-[20px] overflow-hidden mb-10 bg-[#111111] border border-white/5 shadow-md relative">
            <ArticleImage
              image={article.image}
              headline={article.headline}
              source={article.source}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        )}

        {/* 5. Article Content (Remaining Paragraphs) */}
        {hasContent && paragraphs.length > 1 ? (
          <div className="space-y-6 text-[17px] md:text-[18px] leading-[1.7] text-[#c0c0c0] mb-12">
            {paragraphs.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        ) : (
          !hasContent && (
            <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground/60 mb-12 bg-white/[0.02] rounded-2xl border border-white/5">
              <Newspaper className="w-10 h-10 mb-4 opacity-30" />
              <p className="text-sm">Full article text is not available directly in the feed.</p>
            </div>
          )
        )}

        {/* 6. Source Attribution */}
        <div className="mb-8 pt-4 border-t border-white/10 flex flex-row items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] text-white/50 font-medium">Source:</span>
            <span className="text-[13px] font-bold text-white/90">{article.source}</span>
          </div>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md font-bold text-[12px] transition-all active:scale-[0.98]"
          >
            View Original ↗
          </a>
        </div>

        {/* 7. Related Stories */}
        {relatedArticles.length > 0 && (
          <div className="pt-8 border-t border-white/10">
            <h2 className="text-[20px] font-bold text-white mb-6">Related Stories</h2>

            <div className="flex flex-col gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to="/news/$articleId"
                  params={{ articleId: rel.id }}
                  className="block active:scale-[0.98] transition-transform group"
                >
                  <article className="flex gap-4 p-4 rounded-[20px] bg-[var(--card)] border border-white/5 cursor-pointer hover:bg-white/5 hover:border-white/10 transition-all items-center shadow-sm">
                    {!rel.image.startsWith("placeholder:") && (
                      <div className="h-[84px] w-[120px] shrink-0 overflow-hidden rounded-[14px] bg-[#111111] relative">
                        <ArticleImage
                          image={rel.image}
                          headline={rel.headline}
                          source={rel.source}
                          className="absolute inset-0 h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    <div className="flex flex-col justify-center py-1 flex-1 pr-2">
                      <h3 className="text-[15px] font-bold text-white/90 line-clamp-3 leading-snug mb-3 group-hover:text-white transition-colors">
                        {rel.headline}
                      </h3>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-white/70">{rel.source}</span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="text-[11px] font-medium text-white/50">{rel.time}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
