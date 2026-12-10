import { MCPServer } from "@/lib/types";

export const revenueScoutServer: MCPServer = {
  slug: "revenue-scout",
  title: "Revenue Scout",
  description:
    "Read vetted social media leads and original source evidence, and prepare replies for review in Claude Code.",
  tags: ["sales", "lead-discovery", "social-media"],
  author: {
    name: "Revenue Scout",
    url: "https://revenuescout.ai",
  },
  docsUrl: "https://revenuescout.ai/product/agents",
  config: `{
  "mcpServers": {
    "revenue_scout": {
      "type": "http",
      "url": "https://revenuescout.ai/api/mcp",
      "headers": {
        "Authorization": "Bearer \${REVENUE_SCOUT_API_KEY}"
      }
    }
  }
}`,
};
