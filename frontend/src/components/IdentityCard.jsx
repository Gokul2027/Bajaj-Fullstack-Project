function IdentityCard({ response }) {
  const items = [
    { label: 'User ID', value: response.user_id },
    { label: 'Email ID', value: response.email_id },
    { label: 'Roll Number', value: response.college_roll_number }
  ];

  return (
    <section className="panel">
      <div className="section-heading">
        <h2>Submission Identity</h2>
        <p>The response below is returned directly by the backend.</p>
      </div>

      <div className="identity-grid">
        {items.map((item) => (
          <article className="identity-card" key={item.label}>
            <span className="identity-label">{item.label}</span>
            <strong className="identity-value">{item.value || 'Not provided'}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default IdentityCard;

