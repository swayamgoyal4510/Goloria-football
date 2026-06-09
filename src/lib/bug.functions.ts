import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
const BugReportSchema = z.object({
  subject: z.string().min(5).max(100),
  description: z.string().min(10).max(2000),
  severity: z.enum(['low', 'medium', 'high', 'critical']).optional(),
});

export const submitBugReport = createServerFn({ method: "POST" })
  .inputValidator((data: { subject: string; description: string; severity?: string }) => BugReportSchema.parse(data))
  .handler(async ({ data }) => {
    // Robust webhook implementation
    const webhookUrl = process.env.BUG_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `**New Bug Report: ${data.subject}**\nSeverity: ${data.severity || 'none'}\n\n${data.description}`,
          allowed_mentions: { parse: [] }
        }),
      });
    }

    return { success: true };
  });
