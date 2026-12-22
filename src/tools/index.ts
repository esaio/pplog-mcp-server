import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { z } from "zod";
import { withContext } from "../api_client/with-context.js";
import type { MCPContext } from "../context/mcp-context.js";
import {
  createPoem,
  createPoemSchema,
  getPoem,
  getPoemSchema,
  searchPoems,
  searchPoemsSchema,
} from "./poems.js";

export function setupTools(server: McpServer, context: MCPContext): void {
  server.registerTool(
    "get-poem",
    {
      title: "Get Poem",
      description:
        "Retrieves a poem from pplog by ID. The user's pplog settings may limit readable poems to a recent period; older poems are then reported as not found.",
      inputSchema: getPoemSchema.shape,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        openWorldHint: false,
      },
    },
    async (params: z.infer<typeof getPoemSchema>) =>
      withContext(context, getPoem, params),
  );

  server.registerTool(
    "search-poems",
    {
      title: "Search Poems",
      description:
        "Searches for poems in pplog with advanced query syntax support. The user's pplog settings may limit readable poems to a recent period; older poems are then omitted from the results.",
      inputSchema: searchPoemsSchema.shape,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        openWorldHint: false,
      },
    },
    async (params: z.infer<typeof searchPoemsSchema>) =>
      withContext(context, searchPoems, params),
  );

  server.registerTool(
    "create-poem",
    {
      title: "Create Poem",
      description:
        "Creates a pplog poem: a casual short note (not literary verse). Posting hides your previous poem from other readers. The user's pplog settings may disallow posting; if so, tell the user the reason and the settings URL from the error.",
      inputSchema: createPoemSchema.shape,
      annotations: {
        readOnlyHint: false,
        destructiveHint: true,
        openWorldHint: true,
      },
    },
    async (params: z.infer<typeof createPoemSchema>) =>
      withContext(context, createPoem, params),
  );
}
