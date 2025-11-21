import "../styles/statcard.css";

function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-info">
        <h4>{title}</h4>
        <p className="value">{value}</p>
      </div>

      <div className="stat-icon">
        {icon}
      </div>
    </div>
  );
}

export default StatCard;

