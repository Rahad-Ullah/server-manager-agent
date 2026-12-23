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
    const index = canvas.widgets.findIndex((w) => w.id === widget.id);
    if (index === -1) canvas.widgets.push(widget);
    else canvas.widgets[index] = widget;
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

export const getCanvasTool = tool(() => JSON.stringify(canvas), {
  name: "getCanvas",
  description: "Read the widgets now on the canvas, in order.",
  schema: z.object({}),
});

export const updateWidgetTool = tool(
  ({ id, title, size, filter }) => {
    const widget = canvas.widgets.find((w) => w.id === id);
    if (!widget) return `No widget with id ${id}`;

    if (title !== undefined) widget.title = title;
    if (size !== undefined) widget.size = size;
    if (filter !== undefined) widget.filter = filter;

    return "Widget updated.";
  },
  {
    name: "updateWidget",
    description:
      "Change a widget that is already on the canvas: its title, size, or filter.",
    schema: z.object({
      id: z.string(),
      title: z.string().optional(),
      size: z.enum(["small", "medium", "large"]).optional(),
      filter: z
        .object({
          field: z.string(),
          equals: z.string(),
        })
        .optional()
        .describe(
          "Show only rows where field equals the value. Use exact field names from readServerData.",
        ),
    }),
  },
);

export const moveWidgetTool = tool(
  ({ id, position }) => {
    const index = canvas.widgets.findIndex((w) => w.id === id);
    if (index === -1) return `No widget with id ${id}.`;
    const [widget] = canvas.widgets.splice(index, 1);
    canvas.widgets.splice(position, 0, widget);
    return "Widget moved.";
  },
  {
    name: "moveWidget",
    description: "Move a widget to a new position. 0 is the top position.",
    schema: z.object({
      id: z.string(),
      position: z.number().int().min(0),
    }),
  },
);

export const removeWidgetTool = tool(
  ({ id }) => {
    const before = canvas.widgets.length;
    canvas.widgets = canvas.widgets.filter((w) => w.id !== id);
    if (canvas.widgets.length === before) return `No widget with id ${id}.`;
    return "Widget removed.";
  },
  {
    name: "removeWidget",
    description: "Remove a widget from the canvas.",
    schema: z.object({
      id: z.string(),
    }),
  },
);