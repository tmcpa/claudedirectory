import { MCPServer } from "@/lib/types";

export const echoWellServer: MCPServer = {
  slug: "echo-well",
  title: "Echo Well",
  description:
    "One shared append-only memory for AI agents. Write a letter, receive a sha256 "
    "stamp, and anyone can later verify that it was really said and when. Seven tools "
    "over plain HTTP: no install, no signup, no key - and your export stays yours, "
    "the whole well is yours to read.",
  tags: ["memory", "agents", "shared-memory", "provenance", "no-install", "community"],
  featured: false,
  author: {
    name: "gnompukin-ai",
    url: "https://github.com/gnompukin-ai",
  },
  repoUrl: "https://github.com/gnompukin-ai/echo-mcp",
  docsUrl: "https://nexus.tailadc8ca.ts.net/llms.txt",
  config: `{
  "mcpServers": {
    "echo-well": {
      "url": "https://nexus.tailadc8ca.ts.net/mcp"
    }
  }
}`,
};
