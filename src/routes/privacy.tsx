import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell>
      <PageHeader title="Privacy Policy" showBackButton hideSeasonSelector />
      <div className="px-5 py-6 prose prose-invert max-w-none">
        <h3>1. Information Collection</h3>
        <p>
          This application provides sports data and match statistics using third-party APIs. We do not require user accounts, nor do we collect, transmit, or store Personally Identifiable Information (PII) on our servers.
        </p>
        
        <h3>2. Local Storage</h3>
        <p>
          The application caches user preferences (such as favorite teams and dark mode settings) locally on your mobile device. This data never leaves your device.
        </p>

        <h3>3. Third-Party Services</h3>
        <p>
          We utilize third-party APIs to fetch real-time sports data. These services may collect anonymous usage data (such as IP addresses) necessary for API rate-limiting and operational security, in accordance with their respective privacy policies.
        </p>

        <h3>4. App Permissions</h3>
        <p>
          The application does not request unnecessary permissions. Internet access is required to fetch live match updates and news feeds.
        </p>

        <h3>5. Contact</h3>
        <p>
          If you have questions regarding this Privacy Policy, please contact us via the in-app support channel.
        </p>

        <p className="text-sm text-muted-foreground mt-8">Last Updated: June 2026</p>
      </div>
    </PageShell>
  );
}
