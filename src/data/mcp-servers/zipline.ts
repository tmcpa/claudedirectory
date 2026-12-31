import { MCPServer } from "@/lib/types";

export const ziplineServer: MCPServer = {
  slug: "zipline",
  title: "Zipline",
  description:
    "Read the logs of GitHub Actions jobs on Zipline's Linux runners, rerun jobs, cancel runs, and check what they cost. Hosted server with OAuth sign-in through GitHub.",
  tags: ["cicd", "github-actions", "devops", "logs"],
  author: {
    name: "Zipline",
    url: "https://zipline.fast",
  },
  docsUrl: "https://zipline.fast/docs/mcp",
  installCommand: "claude mcp add --transport http zipline https://zipline.fast/mcp",
  config: `{
  "mcpServers": {
    "zipline": {
      "type": "http",
      "url": "https://zipline.fast/mcp"
    }
  }
}`,
};
