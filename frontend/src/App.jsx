import { useState } from 'react';

import { API_BASE_URL, submitBfhl } from './api/bfhl';
import BadgeList from './components/BadgeList';
import HierarchyCard from './components/HierarchyCard';
import IdentityCard from './components/IdentityCard';
import InputPanel from './components/InputPanel';
import SummaryCard from './components/SummaryCard';

const SAMPLE_INPUT =
  'A->B, A->C, B->D, C->E, E->F, X->Y, Y->Z, Z->X, P->Q, Q->R, G->H, G->H, G->I, hello, 1->2, A->';

function splitInput(rawInput) {
  return rawInput.split(',').map((item) => item.trim());
}

function App() {
  const [rawInput, setRawInput] = useState(SAMPLE_INPUT);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const previewCount = rawInput.trim() === '' ? 0 : splitInput(rawInput).length;

  async function handleSubmit(event) {
    event.preventDefault();

    if (rawInput.trim() === '') {
      setError('Enter at least one comma-separated value before submitting.');
      setResponse(null);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = await submitBfhl(splitInput(rawInput));
      setResponse(payload);
    } catch (requestError) {
      setResponse(null);
      setError(requestError instanceof Error ? requestError.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  function handleLoadSample() {
    setRawInput(SAMPLE_INPUT);
    setError('');
  }

  function handleClear() {
    setRawInput('');
    setResponse(null);
    setError('');
  }

  return (
    <div className="app-shell">
      <div className="backdrop backdrop-one" />
      <div className="backdrop backdrop-two" />

      <main className="page">
        <InputPanel
          apiBaseUrl={API_BASE_URL}
          loading={loading}
          onChange={setRawInput}
          onClear={handleClear}
          onLoadSample={handleLoadSample}
          onSubmit={handleSubmit}
          value={rawInput}
        />

        <section className="status-strip">
          <div className="status-card">
            <span className="status-label">Entries queued</span>
            <strong>{previewCount}</strong>
          </div>
          <div className="status-card">
            <span className="status-label">Backend route</span>
            <strong>/bfhl</strong>
          </div>
          <div className="status-card">
            <span className="status-label">CORS-ready</span>
            <strong>Enabled</strong>
          </div>
        </section>

        {error ? <section className="error-banner">{error}</section> : null}

        {response ? (
          <div className="results-grid">
            <IdentityCard response={response} />
            <SummaryCard summary={response.summary} />

            <section className="results-column">
              <div className="section-heading">
                <h2>Hierarchies</h2>
                <p>
                  {response.hierarchies.length > 0
                    ? 'Each independent graph group is rendered below.'
                    : 'No valid graph groups were produced from the current input.'}
                </p>
              </div>

              {response.hierarchies.length > 0 ? (
                <div className="hierarchy-grid">
                  {response.hierarchies.map((hierarchy, index) => (
                    <HierarchyCard
                      key={`${hierarchy.root}-${index}`}
                      hierarchy={hierarchy}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <section className="panel empty-state">
                  The API did not return any hierarchies for this input set.
                </section>
              )}
            </section>

            <div className="badge-grid">
              <BadgeList
                title="Invalid Entries"
                tone="danger"
                items={response.invalid_entries}
                emptyText="No invalid entries were found."
              />
              <BadgeList
                title="Duplicate Edges"
                tone="warning"
                items={response.duplicate_edges}
                emptyText="No repeated edges were reported."
              />
            </div>
          </div>
        ) : (
          <section className="panel empty-state">
            <h2>Ready to process</h2>
            <p>
              Submit the input above to see the backend response rendered as identity,
              summary, hierarchies, invalid entries, and duplicate edges.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
