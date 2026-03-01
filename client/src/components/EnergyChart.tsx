import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface Props {
  value: number;
}

const EnergyChart: React.FC<Props> = ({ value }) => {
  const data = [
    { name: "Energy Demand", mw: value }
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="mw" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default EnergyChart;