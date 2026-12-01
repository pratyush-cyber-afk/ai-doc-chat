import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { search, type AccessLevel } from "../lib/search";
import { formatContext } from "../lib/context";

const ACCESS_LEVEL: AccessLevel = "public";

const server = new McpServer({ name: "nova-docs", version: "1.0.0" });

server.registerTool(
  "search_docs",
  {
    title: "Search Charon Colonial documents",
    description:
      "Search the public Charon Colonial documents and return the most relevant excerpts.",
    inputSchema: {
      query: z
        .string()
        .min(1)
        .max(500)
        .describe("What to search for, in plain words"),
    },
  },
  async ({ query }) => {
    try {
      const results = await search(query, ACCESS_LEVEL);
      console.error(`search_docs "${query}" -> ${results.length} results`);
      const text = results.length
        ? formatContext(results)
        : "No matching documents.";
      return { content: [{ type: "text", text }] };
    } catch (err) {
      console.error("search_docs failed:", err);
      return {
        content: [
          { type: "text", text: "Document search is unavailable right now." },
        ],
        isError: true,
      };
    }
  },
);

const main = async () => {
  await server.connect(new StdioServerTransport());
  console.error("Nova MCP server running (stdio, access level: public)");
};

main();
