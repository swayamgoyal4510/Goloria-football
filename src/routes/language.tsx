import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Check } from "lucide-react";

export const Route = createFileRoute("/language")({
  component: LanguagePage,
});

function LanguagePage() {
  const [language, setLanguage] = useLocalStorage<string>("language", "English");

  const options = ["English"]; // Architecture supports more here later

  return (
    <PageShell>
      <PageHeader title="Language" subtitle="Select your preferred language" showBackButton hideSeasonSelector />
      
      <div className="py-4">
        <section className="mb-8">
          <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle">
            {options.map((option, index) => (
              <button
                key={option}
                onClick={() => setLanguage(option)}
                className={`w-full flex items-center justify-between px-4 py-4 transition-colors active:bg-hover ${
                  index !== options.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <span className="text-[15px] font-medium text-foreground">{option}</span>
                {language === option && (
                  <Check className="w-5 h-5 text-foreground" />
                )}
              </button>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

