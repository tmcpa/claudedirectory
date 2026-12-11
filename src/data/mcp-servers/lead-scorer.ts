import { MCPServer } from "@/lib/types";

export const leadScorerServer: MCPServer = {
  slug: "lead-scorer",
  title: "Lead Scorer MCP",
  description: "Connect a sales CRM with OAuth to read lead lists, save scores and prepare outreach drafts. CRM access and scoring are free. Optional enrichment uses credits.",
  author: { name: "NYMPHAR.AI", url: "https://lead-scorer.com" },
  tags: ["sales", "crm", "oauth"],
  repoUrl: "https://github.com/nymphar-ai/lead-scorer-plugin",
  docsUrl: "https://lead-scorer.com/docs/mcp",
  config: `{
  "mcpServers": {
    "lead-scorer": {
      "type": "http",
      "url": "https://mcp.lead-scorer.com/mcp"
    }
  }
}`,
  relatedItems: [{ type: "plugin", slug: "lead-scorer-outreach", relationship: "works-with" }],
};
