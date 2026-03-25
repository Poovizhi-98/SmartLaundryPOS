import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import "../styles/donutchart.css";

type Props = {
  title: string;
};

const data = [
  { name: "Amount", value: 300 },
  { name: "Received", value: 200 },
  { name: "Outstanding", value: 100 },
];

const COLORS = ["#f59e0b", "#10b981", "#ef4444"];

const DonutChart: React.FC<Props> = ({ title }) => {
  const [showDetails, setShowDetails] = useState(true);

  const renderLabel = (entry: any) => {
    return `${(entry.percent * 100).toFixed(0)}%`;
  };

  return (
    <div className="orders-card">

      {/* HEADER */}
      <div className="orders-header">
        <span>{title}</span>

        <button
          className="details-btn"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Hide Details" : "Details"}
        </button>
      </div>

      {/* CHART */}
      <div className="chart-wrapper">
        <PieChart width={240} height={200}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            dataKey="value"
            label={renderLabel}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </div>

      {/* DETAILS */}
      {showDetails && (
        <div className="orders-details">

          <div className="detail-card blue">
            <span>Orders</span>
            <b>1</b>
          </div>

          <div className="detail-card orange">
            <span>Amount</span>
            <b>300</b>
          </div>

          <div className="detail-card green">
            <span>Received</span>
            <b>200</b>
          </div>

          <div className="detail-card red">
            <span>Outstanding</span>
            <b>100</b>
          </div>

        </div>
      )}
    </div>
  );
};

export default DonutChart;