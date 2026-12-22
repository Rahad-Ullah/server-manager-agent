import { tool } from "langchain";
import z from "zod";

function getServerStatus({ name }) {
  return { name, status: "running", cpu: "12%" };
}

export const serverStatusTool = tool(getServerStatus, {
  name: "getServerStatus",
  description: "Get the current status and CPU usage of a server by its name.",
  schema: z.object({
    name: z
      .string()
      .describe(
        "The server name. Use 'my-server' if the user doesn't provide one.",
      ),
  }),
});
