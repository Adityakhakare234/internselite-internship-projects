const Stats = ({ stats }) => {
  if (!stats) return null;

  const cards = [
    { label: "Total Tasks", value: stats.total, className: "stat-card--total" },
    { label: "Completed", value: stats.completed, className: "stat-card--completed" },
    { label: "Pending", value: stats.pending, className: "stat-card--pending" },
    { label: "Overdue", value: stats.overdue, className: "stat-card--overdue" },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card ${card.className}`}>
          <p className="stat-card__value">{card.value}</p>
          <p className="stat-card__label">{card.label}</p>
        </div>
      ))}
    </div>
  );
};

export default Stats;
