import { MultiServerMCPClient } from "@langchain/mcp-adapters";

export const mcpClient = new MultiServerMCPClient({
  mcpServers: {
    hostinger: {
      transport: "stdio",
      command: "npx",
      args: ["hostinger-api-mcp"],
      env: { API_TOKEN: process.env.HOSTINGER_API_TOKEN },
    },
  },
});
