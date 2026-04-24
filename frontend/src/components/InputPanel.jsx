function InputPanel({
  apiBaseUrl,
  loading,
  onChange,
  onClear,
  onLoadSample,
  onSubmit,
  value
}) {
  return (
    <section className="panel hero-panel">
      <div className="hero-copy">
        <span className="eyebrow">SRM Full Stack Challenge</span>
        <h1>SRM BFHL Node Processor</h1>
        <p>
          Paste comma-separated node strings, submit them to the API, and review how
          they are split into trees, cycles, duplicates, and invalid entries.
        </p>
      </div>

      <form className="input-form" onSubmit={onSubmit}>
        <label className="field-label" htmlFor="node-input">
          Node input
        </label>
        <textarea
          id="node-input"
          className="node-textarea"
          name="node-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="A->B, A->C, B->D, hello, 1->2"
          rows={8}
        />

        <div className="helper-row">
          <span className="helper-copy">
            API target:
            <code>{apiBaseUrl}</code>
          </span>
          <span className="helper-copy">Whitespace is trimmed before validation.</span>
        </div>

        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? 'Processing...' : 'Process Nodes'}
          </button>
          <button
            type="button"
            className="button button-secondary"
            onClick={onLoadSample}
            disabled={loading}
          >
            Load Sample
          </button>
          <button
            type="button"
            className="button button-ghost"
            onClick={onClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </form>
    </section>
  );
}

export default InputPanel;

