import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell>
      <PageHeader title="Terms of Service" showBackButton hideSeasonSelector />
      <div className="px-5 py-6 prose prose-invert max-w-none">
        <h3>1. Acceptance of Terms</h3>
        <p>
          By downloading, installing, or using this application, you agree to these Terms of Service. If you do not agree, please do not use the application.
        </p>

        <h3>2. Service Description</h3>
        <p>
          The application is a sports data and tracking dashboard. Data provided (such as live scores and standings) relies on third-party APIs and is provided "as is" for informational purposes. We do not guarantee the real-time accuracy of match events.
        </p>

        <h3>3. User Responsibilities</h3>
        <p>
          You agree to use the application for personal, non-commercial purposes only. You must not attempt to reverse engineer, scrape, or disrupt the application's underlying services or API infrastructure.
        </p>

        <h3>4. Intellectual Property</h3>
        <p>
          All trademarks, team names, and logos are the property of their respective owners and are used strictly for identification and informational purposes. This application is not officially affiliated with FIFA or any specific football clubs.
        </p>

        <h3>5. Limitation of Liability</h3>
        <p>
          We shall not be held liable for any direct, indirect, or consequential damages resulting from the use or inability to use the application.
        </p>

        <p className="text-sm text-muted-foreground mt-8">Last Updated: June 2026</p>
      </div>
    </PageShell>
  );
}
