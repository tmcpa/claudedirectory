import { MCPServer } from "@/lib/types";

export const altworthyServer: MCPServer = {
  slug: "altworthy",
  title: "Altworthy",
  description: "Find alternatives to Big Tech apps, compare up to four services and check who owns each one using dated sources.",
  tags: ["software", "alternatives", "ownership", "research"],
  author: { name: "Altworthy", url: "https://altworthy.com/" },
  docsUrl: "https://altworthy.com/agents",
  config: `{
  "mcpServers": {
    "altworthy": {
      "type": "http",
      "url": "https://altworthy.com/mcp"
    }
  }
}`,
};
