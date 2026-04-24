function SummaryCard({ summary }) {
  const cards = [
    {
      label: 'Total Trees',
      value: summary.total_trees
    },
    {
      label: 'Total Cycles',
      value: summary.total_cycles
    },
    {
      label: 'Largest Tree Root',
      value: summary.largest_tree_root || 'None'
    }
  ];

  return (
    <section className="panel">
      <div className="section-heading">
        <h2>Summary</h2>
        <p>A quick snapshot of the processed graph groups.</p>
      </div>

      <div className="summary-grid">
        {cards.map((card) => (
          <article className="summary-card" key={card.label}>
            <span className="summary-label">{card.label}</span>
            <strong className="summary-value">{card.value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SummaryCard;

