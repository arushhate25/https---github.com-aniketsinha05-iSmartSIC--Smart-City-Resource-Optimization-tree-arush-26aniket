interface Props {
  title: string;
  value: string | number;
  unit?: string;
}

const MetricCard: React.FC<Props> = ({ title, value, unit }) => {
  return (
    <div style={cardStyle}>
      <h4 style={{ marginBottom: "10px", color: "#6b7280" }}>{title}</h4>
      <h2 style={{ margin: 0 }}>
        {value} {unit}
      </h2>
    </div>
  );
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  flex: 1
};

export default MetricCard;