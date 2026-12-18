import { MCPServer } from "@/lib/types";

export const healthvietnamServer: MCPServer = {
  slug: "healthvietnam",
  title: "Health Vietnam",
  description:
    "Zero-auth, read-only Streamable HTTP MCP providing 41 clinical/health calculators (WHO Asia-Pacific BMI, CKD-EPI 2021 eGFR, ADAG HbA1c), ICD-10/WHO ATC medical hubs, and 8-language medical guides. Non-diagnostic reference; avoid sharing identifiable PHI.",
  tags: ["health", "medical", "calculators", "nutrition", "multilingual", "remote-mcp"],
  author: {
    name: "Health Vietnam",
    url: "https://github.com/healthvietnam",
  },
  repoUrl: "https://github.com/healthvietnam/healthvietnam.com",
  docsUrl: "https://github.com/healthvietnam/healthvietnam.com/tree/main/mcp",
  installCommand: "claude mcp add --transport http healthvietnam https://healthvietnam.com/mcp",
  config: `{
  "mcpServers": {
    "healthvietnam": {
      "type": "http",
      "url": "https://healthvietnam.com/mcp"
    }
  }
}`,
};
