import { MCPServer } from "@/lib/types";
import { productosMcp } from "./productos-mcp";
import { airtableServer } from "./airtable";
import { churnsolutionServer } from "./churnsolution";
import { apidogServer } from "./apidog";
import { atlassianServer } from "./atlassian";
import { awsServer } from "./aws";
import { bigqueryServer } from "./bigquery";
import { blueskyServer } from "./bluesky";
import { braveSearchServer } from "./brave-search";
import { browserbaseServer } from "./browserbase";
import { skyvernServer } from "./skyvern";
import { cloudflareServer } from "./cloudflare";
import { context7Server } from "./context7";
import { datadogServer } from "./datadog";
import { discordServer } from "./discord";
import { dockerServer } from "./docker";
import { e2bServer } from "./e2b";
import { elasticsearchServer } from "./elasticsearch";
import { exaServer } from "./exa";
import { fetchServer } from "./fetch";
import { figmaServer } from "./figma";
import { filesystemServer } from "./filesystem";
import { firecrawlServer } from "./firecrawl";
import { gitServer } from "./git";
import { githubServer } from "./github";
import { googleDriveServer } from "./google-drive";
import { googleMapsServer } from "./google-maps";
import { grafanaServer } from "./grafana";
import { healthvietnamServer } from "./healthvietnam";
import { jiraServer } from "./jira";
import { kubernetesServer } from "./kubernetes";
import { linearServer } from "./linear";
import { memoryServer } from "./memory";
import { mongodbServer } from "./mongodb";
import { neonServer } from "./neon";
import { neo4jServer } from "./neo4j";
import { notionServer } from "./notion";
import { obsidianServer } from "./obsidian";
import { playwrightServer } from "./playwright";
import { postgresServer } from "./postgres";
import { puppeteerServer } from "./puppeteer";
import { raygunServer } from "./raygun";
import { redisServer } from "./redis";
import { resendServer } from "./resend";
import { sentryServer } from "./sentry";
import { sequentialThinkingServer } from "./sequential-thinking";
import { shopifyServer } from "./shopify";
import { slackServer } from "./slack";
import { snowflakeServer } from "./snowflake";
import { sqliteServer } from "./sqlite";
import { stripeServer } from "./stripe";
import { supabaseServer } from "./supabase";
import { taskmasterServer } from "./taskmaster";
import { tavilyServer } from "./tavily";
import { terraformServer } from "./terraform";
import { timeServer } from "./time";
import { tursoServer } from "./turso";
import { upstashServer } from "./upstash";
import { vercelServer } from "./vercel";
import { youtubeServer } from "./youtube";
import { soulSpec } from "./soul-spec";
import { hubspotServer } from "./hubspot";
import { clickhouseServer } from "./clickhouse";
import { salesforceServer } from "./salesforce";
import { twilioServer } from "./twilio";
import { pineconeServer } from "./pinecone";
import { prismaServer } from "./prisma";
import { openaiServer } from "./openai";
import { pagerdutyServer } from "./pagerduty";
// Cloud providers
import { gcpServer } from "./gcp";
import { azureServer } from "./azure";
// Vector databases
import { weaviateServer } from "./weaviate";
import { milvusServer } from "./milvus";
import { chromadbServer } from "./chromadb";
// Data engineering
import { dbtServer } from "./dbt";
// Messaging
import { kafkaServer } from "./kafka";
// Deployment & hosting
import { netlifyServer } from "./netlify";
import { digitaloceanServer } from "./digitalocean";
// Analytics
import { amplitudeServer } from "./amplitude";
// New additions
import { mysqlServer } from "./mysql";
import { gitlabServer } from "./gitlab";
import { circleciServer } from "./circleci";
import { qdrantServer } from "./qdrant";
import { semgrepServer } from "./semgrep";
import { tinybirdServer } from "./tinybird";
import { axiomServer } from "./axiom";
import { newrelicServer } from "./newrelic";
import { trelloServer } from "./trello";
import { googleColabServer } from "./google-colab";
import { apifyServer } from "./apify";
import { rnwy } from "./rnwy";
import { publicGrantsServer } from "./public-grants";
import { trackmysharesServer } from "./trackmyshares";
import { findMcpServer } from "./find-mcp";
import { dottedsignServer } from "./dottedsign";
import { safeinstallServer } from "./safeinstall";
import { vibekitServer } from "./vibekit";

const curatedMcpServers: MCPServer[] = [
  // Featured servers first
  filesystemServer,
  githubServer,
  figmaServer,
  playwrightServer,
  supabaseServer,
  mongodbServer,
  cloudflareServer,
  linearServer,
  awsServer,
  e2bServer,
  postgresServer,
  sqliteServer,
  puppeteerServer,
  slackServer,
  braveSearchServer,
  memoryServer,
  apidogServer,
  taskmasterServer,
  // Non-featured servers
  fetchServer,
  gitServer,
  notionServer,
  googleDriveServer,
  googleMapsServer,
  sentryServer,
  sequentialThinkingServer,
  redisServer,
  timeServer,
  stripeServer,
  firecrawlServer,
  dockerServer,
  jiraServer,
  tavilyServer,
  exaServer,
  neo4jServer,
  vercelServer,
  grafanaServer,
  elasticsearchServer,
  kubernetesServer,
  terraformServer,
  // Data & Analytics
  snowflakeServer,
  bigqueryServer,
  datadogServer,
  // Social & Communication
  obsidianServer,
  blueskyServer,
  discordServer,
  youtubeServer,
  // Business Tools
  atlassianServer,
  airtableServer,
  churnsolutionServer,
  shopifyServer,
  raygunServer,
  // Database & Infrastructure
  neonServer,
  tursoServer,
  upstashServer,
  // Developer Tools
  context7Server,
  browserbaseServer,
  skyvernServer,
  resendServer,
  // CRM & Business
  hubspotServer,
  salesforceServer,
  // Analytics
  clickhouseServer,
  // AI Persona Management
  soulSpec,
  // Communications & Messaging
  twilioServer,
  // AI & Vector Databases
  pineconeServer,
  openaiServer,
  // ORM & Database Tools
  prismaServer,
  // Incident Management
  pagerdutyServer,
  // Cloud Providers
  gcpServer,
  azureServer,
  // Vector Databases
  weaviateServer,
  milvusServer,
  chromadbServer,
  // Data Engineering
  dbtServer,
  // Messaging & Streaming
  kafkaServer,
  // Deployment & Hosting
  netlifyServer,
  digitaloceanServer,
  // Product Analytics
  amplitudeServer,
  // New additions
  mysqlServer,
  gitlabServer,
  circleciServer,
  qdrantServer,
  semgrepServer,
  tinybirdServer,
  axiomServer,
  newrelicServer,
  trelloServer,
  googleColabServer,
  apifyServer,
  rnwy,
  // Finance & Grants
  publicGrantsServer,
  trackmysharesServer,
  // MCP Discovery
  findMcpServer,
  // Health & Clinical Reference
  healthvietnamServer,
  // eSignature
  dottedsignServer,
  safeinstallServer,
  productosMcp,
  // Hosting & Deployment
  vibekitServer,
];

// Auto-ingested MCP servers from curated awesome-mcp-servers lists.
// Generated by `scripts/ingest/awesome-mcp.mjs`. Curated entries above
// always win on slug collision.
import ingestedMcpServersRaw from "@/data/_ingested/mcp-servers.json";

const curatedMcpServerSlugs = new Set(curatedMcpServers.map((s) => s.slug));
const ingestedMcpServers: MCPServer[] = (ingestedMcpServersRaw as unknown as MCPServer[]).filter(
  (s) => s && s.slug && !curatedMcpServerSlugs.has(s.slug),
);

export const mcpServers: MCPServer[] = [...curatedMcpServers, ...ingestedMcpServers];

export function getMCPServerBySlug(slug: string): MCPServer | undefined {
  return mcpServers.find((s) => s.slug === slug);
}

export function getFeaturedMCPServers(): MCPServer[] {
  return mcpServers.filter((s) => s.featured);
}

export function getMCPServersByTag(tag: string): MCPServer[] {
  return mcpServers.filter((s) => s.tags.includes(tag));
}

export function getAllMCPServerTags(): string[] {
  const tags = new Set<string>();
  mcpServers.forEach((s) => s.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}
