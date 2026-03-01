import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface Props {
  staticVal: number;
  smartVal: number;
  actualVal: number;
}

const WaterComparisonChart: React.FC<Props> = ({
  staticVal,
  smartVal,
  actualVal
}) => {
  const data = [
    { name: "Static", value: staticVal },
    { name: "Smart", value: smartVal },
    { name: "Actual", value: actualVal }
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default WaterComparisonChart;