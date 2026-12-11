import { Plugin } from "@/lib/types";

export const leadScorerOutreachPlugin: Plugin = {
  slug: "lead-scorer-outreach",
  title: "Lead Scorer Outreach",
  description: "Use 32 sales workflows to qualify CRM prospects, research accounts and prepare outreach drafts for review in Claude Code.",
  author: { name: "NYMPHAR.AI", url: "https://lead-scorer.com" },
  tags: ["sales", "crm", "outreach"],
  repoUrl: "https://github.com/nymphar-ai/lead-scorer-plugin",
  installCommand: `claude plugin marketplace add nymphar-ai/lead-scorer-plugin
claude plugin install lead-scorer-outreach@lead-scorer`,
  relatedItems: [{ type: "mcp-server", slug: "lead-scorer", relationship: "requires" }],
};
