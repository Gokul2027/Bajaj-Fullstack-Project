function BadgeList({ emptyText, items, tone, title }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <h2>{title}</h2>
        <p>{items.length > 0 ? `${items.length} item(s) found.` : emptyText}</p>
      </div>

      {items.length > 0 ? (
        <div className="badge-list">
          {items.map((item, index) => (
            <span className={`badge badge-${tone}`} key={`${item}-${index}`}>
              {item === '' ? 'Empty string' : item}
            </span>
          ))}
        </div>
      ) : (
        <div className="empty-inline">Nothing to show here.</div>
      )}
    </section>
  );
}

export default BadgeList;

