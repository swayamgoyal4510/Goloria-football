import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { MessageCircle, Mail } from "lucide-react";

export const Route = createFileRoute("/contact-support")({
  component: ContactSupportPage,
});

function ContactSupportPage() {
  return (
    <PageShell>
      <PageHeader title="Contact Support" subtitle="Get help with your account" showBackButton hideSeasonSelector />
      
      <div className="py-4">
        <section className="mb-6">
          <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle p-6 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center mb-4">
              <MessageCircle className="w-8 h-8 text-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">We're here to help</h2>
            <p className="text-[14px] text-muted-foreground max-w-[260px] leading-relaxed mb-6">
              If you have any questions, billing issues, or feature requests, please reach out to us.
            </p>
            
            <a href="mailto:support@goloria.app" className="w-full flex items-center justify-center gap-2 bg-hover-strong hover:bg-hover-strong active:bg-white/30 transition-colors py-3.5 rounded-xl text-foreground font-semibold text-sm">
              <Mail className="w-4 h-4" />
              support@goloria.app
            </a>
          </div>
        </section>

        <section>
          <h3 className="mb-2.5 px-4 text-[13px] font-bold text-muted-foreground uppercase tracking-wider">Future Support Channels</h3>
          <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle p-5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              In-app live chat and dedicated ticket tracking will be available in a future update.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

