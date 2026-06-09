import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Bug, Send } from "lucide-react";
import React, { useState } from "react";
import { submitBugReport } from "@/lib/bug.functions";
import { useServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/report-bug")({
  component: ReportBugPage,
});

function ReportBugPage() {
  const [submitted, setSubmitted] = useState(false);

  const submitFn = useServerFn(submitBugReport);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const subject = (form.elements.namedItem("subject") as HTMLInputElement).value;
    const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;

    try {
      await submitFn({ data: { subject, description } });
      setSubmitted(true);
    } catch (err) {
      alert("Error submitting bug report. Please check your connection.");
    }
  };

  return (
    <PageShell>
      <PageHeader title="Report a Bug" subtitle="Help us improve" showBackButton />
      
      <div className="py-4">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
              <Send className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Thank You!</h2>
            <p className="text-sm text-muted-foreground">Your report has been successfully submitted and our team will look into it.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-8 px-6 py-2.5 rounded-full bg-hover-strong text-foreground font-semibold text-sm hover:bg-hover-strong transition-colors"
            >
              Submit another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle p-5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-hover flex items-center justify-center">
                  <Bug className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Found something that doesn't work right? Let us know the details below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">Subject</label>
                  <input 
                    id="subject"
                    type="text" 
                    required
                    placeholder="Brief description of the issue"
                    className="w-full bg-hover border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="description" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">Description</label>
                  <textarea 
                    id="description"
                    required
                    placeholder="Steps to reproduce, what you expected, and what actually happened..."
                    rows={5}
                    className="w-full bg-hover border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all resize-none"
                  />
                </div>
              </div>
            </div>
            
            <button 
              type="submit"
              className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Submit Report
            </button>
          </form>
        )}
      </div>
    </PageShell>
  );
}

