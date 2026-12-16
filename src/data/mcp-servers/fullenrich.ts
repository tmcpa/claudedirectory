import { MCPServer } from "@/lib/types";

export const fullenrichServer: MCPServer = {
  slug: "fullenrich",
  title: "FullEnrich",
  description: "Official FullEnrich remote MCP server. Search B2B people and companies, then enrich verified emails and phone numbers through a waterfall of 20+ data providers, and export the results. OAuth 2.1, no API key needed.",
  tags: ["sales", "b2b", "enrichment", "contact-data", "lead-generation", "crm"],
  author: {
    name: "FullEnrich",
    url: "https://fullenrich.com",
  },
  repoUrl: "https://github.com/FullEnrich/fullenrich-mcp",
  docsUrl: "https://docs.fullenrich.com",
  installCommand: "claude mcp add --transport http fullenrich https://mcp.fullenrich.com/mcp",
  config: `{
  "mcpServers": {
    "fullenrich": {
      "type": "http",
      "url": "https://mcp.fullenrich.com/mcp"
    }
  }
}`,
};
