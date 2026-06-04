import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  component: FAQPage,
});

function FAQPage() {
  return (
    <PageShell>
      <PageHeader title="FAQ" subtitle="Frequently Asked Questions" showBackButton hideSeasonSelector />
      
      <div className="py-4">
        <div className="bg-card rounded-3xl border border-border-subtle p-2">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b border-border-subtle px-2">
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline hover:text-foreground transition-colors py-4 text-left">
                What is Goloria?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                Goloria is your premium destination for tracking the 2026 World Cup. It provides deep insights into teams, historical records, statistics, and live updates.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-border-subtle px-2">
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline hover:text-foreground transition-colors py-4 text-left">
                How do favourites work?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                You can save specific national teams and players to your favourites. This allows you to quickly access their stats, upcoming matches, and personalized news directly from the More page.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-border-subtle px-2">
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline hover:text-foreground transition-colors py-4 text-left">
                What does Premium include?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                Currently, upgrading to Goloria Premium unlocks a completely Ad-Free experience across the entire application. More exclusive features are planned for the future.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-none px-2">
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline hover:text-foreground transition-colors py-4 text-left">
                How do I report a bug?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                You can report a bug by navigating to More &gt; Report a Bug. Fill out the form with a clear subject and description of what went wrong, and our team will investigate.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </PageShell>
  );
}

