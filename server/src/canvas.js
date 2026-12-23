import z from "zod";
import { sources } from "./tools.js";
import { tool } from "langchain";

const widgetSchema = z.object({
  id: z.string().describe("A short unique id, like servers-status"),
  type: z
    .enum([
      "metric",
      "status",
      "table",
      "lineChart",
      "expiryTracker",
      "activityTimeline",
    ])
    .describe(
      "metric: one big number. status: whether things are running. table: rows and columns. lineChart: values over time. expiryTracker: how many days are left. activityTimeline: what happened recently.",
    ),
  title: z.string(),
  source: z.enum(sources).describe("Which data the widget shows."),
  size: z.enum(["small", "medium", "large"]),
});

export const canvas = { widgets: [] };

export const addWidgetTool = tool(
  (widget) => {
    canvas.widgets.push(widget);
    console.log("addWidget", JSON.stringify(widget));
    return "Widget added.";
  },
  {
    name: "addWidget",
    description:
      "Add a widget to the user's canvas. The widget loads its own data.",
    schema: widgetSchema,
  },
);
