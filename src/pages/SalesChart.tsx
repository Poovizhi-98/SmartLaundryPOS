import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

type SalesData = {
  day: string;
  sales: number;
};

const data: SalesData[] = [
  { day: "Mon", sales: 400 },
  { day: "Tue", sales: 700 },
  { day: "Wed", sales: 500 },
  { day: "Thu", sales: 900 },
  { day: "Fri", sales: 1200 },
  { day: "Sat", sales: 800 },
  { day: "Sun", sales: 600 }
];

const SalesChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height={230}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        
        {/* Grid */}
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

        {/* X Axis */}
        <XAxis
          dataKey="day"
          tick={{ fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        {/* Y Axis */}
        <YAxis
          tick={{ fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        {/* Tooltip */}
        <Tooltip
          contentStyle={{
            borderRadius: "8px",
            border: "none",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        />

        {/* Line */}
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#3b82f6"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />

      </LineChart>
    </ResponsiveContainer>
  );
};

export default SalesChart;