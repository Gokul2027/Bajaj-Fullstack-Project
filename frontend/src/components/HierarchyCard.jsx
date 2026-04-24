function renderTreeNodes(treeNode) {
  return Object.entries(treeNode).map(([label, children]) => {
    const hasChildren = Object.keys(children).length > 0;

    return (
      <li key={label} className="tree-node">
        <div className="tree-label">{label}</div>
        {hasChildren ? <ul className="tree-branch">{renderTreeNodes(children)}</ul> : null}
      </li>
    );
  });
}

function HierarchyCard({ hierarchy, index }) {
  return (
    <article className="panel hierarchy-card">
      <div className="hierarchy-header">
        <div>
          <span className="section-kicker">Hierarchy {index + 1}</span>
          <h3>Root {hierarchy.root}</h3>
        </div>

        <div className="hierarchy-meta">
          {hierarchy.has_cycle ? (
            <span className="pill pill-cycle">Cycle detected</span>
          ) : (
            <span className="pill pill-depth">Depth {hierarchy.depth}</span>
          )}
        </div>
      </div>

      {hierarchy.has_cycle ? (
        <div className="cycle-note">
          This connected group contains a directed cycle, so the API intentionally returns
          an empty tree object.
        </div>
      ) : (
        <div className="tree-shell">
          <ul className="tree-root">{renderTreeNodes(hierarchy.tree)}</ul>
        </div>
      )}

      <details className="raw-json">
        <summary>View raw hierarchy JSON</summary>
        <pre>{JSON.stringify(hierarchy, null, 2)}</pre>
      </details>
    </article>
  );
}

export default HierarchyCard;

