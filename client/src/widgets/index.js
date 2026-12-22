import Metric from "./Metric.jsx";
import Status from "./Status.jsx";
import Table from "./Table.jsx";
import LineChart from "./LineChart.jsx";
import ExpiryTracker from "./ExpiryTracker.jsx";
import ActivityTimeline from "./ActivityTimeline.jsx";

// The widget catalog: every block the canvas knows how to draw.
export const widgets = {
  metric: Metric,
  status: Status,
  table: Table,
  lineChart: LineChart,
  expiryTracker: ExpiryTracker,
  activityTimeline: ActivityTimeline,
};
