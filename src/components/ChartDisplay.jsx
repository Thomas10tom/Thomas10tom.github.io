import React from 'react';

// Define a palette of distinct colours for up to seven tiers.  If there
// are more tiers than colours, the palette will repeat.  Feel free
// to adjust these hex codes to suit your aesthetic or theme.
const palette = [
  '#1f77b4', // blue
  '#ff7f0e', // orange
  '#2ca02c', // green
  '#d62728', // red
  '#9467bd', // purple
  '#8c564b', // brown
  '#e377c2', // pink
];
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

/**
 * ChartDisplay renders a stacked bar chart based on aggregated data.  Each bar
 * corresponds to a group (e.g. Section) and is subdivided by tier.  The keys
 * for each tier must be present on the objects in the `data` array (e.g.
 * `tier_0`, `tier_1`, etc.).  A single colour palette is used by recharts
 * automatically.  When no data is provided, it displays a message instead of
 * rendering an empty chart.
 */
export default function ChartDisplay({ data, tiers, groupLabel }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-white dark:bg-gray-800 rounded-lg shadow">
        <p className="text-gray-500 dark:text-gray-400">No data available for the selected filters.</p>
      </div>
    );
  }

  return (
    // Increase the chart height to fill more of the screen and accommodate long labels.
    <div className="w-full h-[600px] bg-white dark:bg-gray-800 rounded-lg shadow">
      <ResponsiveContainer width="100%" height="100%">
        {/* A horizontal stacked bar chart: categories on the y‑axis and values on the x‑axis. */}
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 20, right: 20, left: 220, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          {/* YAxis displays group names; we increase the left margin via BarChart to accommodate long labels */}
          <YAxis
            dataKey="groupName"
            type="category"
            width={150}
            tick={{ fontSize: 10 }}
            label={{ value: groupLabel, angle: -90, position: 'insideLeft', offset: -100 }}
          />
          <XAxis
            type="number"
            tick={{ fontSize: 10 }}
            label={{ value: 'Indicator value', position: 'insideBottom', offset: -10 }}
          />
          <Tooltip />
          <Legend verticalAlign="top" />
          {tiers.map((tier) => (
            <Bar
              key={tier}
              dataKey={`tier_${tier}`}
              stackId="a"
              name={tier === 0 ? 'Direct' : `Tier ${tier}`}
              // Assign distinct colours for each tier.  This palette cycles
              // through a sequence of colours defined below.
              fill={palette[tier % palette.length]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}