const identity = require('../config/identity');
const { hasCycle } = require('./cycles');
const { buildGraph } = require('./graph');
const { buildSummary } = require('./summary');
const { buildNestedTree, getDepth } = require('./tree');
const { validateAndDeduplicate } = require('./validate');

function selectRoot(nodes, inDegree) {
  const rootCandidates = nodes
    .filter((node) => (inDegree.get(node) || 0) === 0)
    .sort((left, right) => left.localeCompare(right));

  if (rootCandidates.length > 0) {
    return rootCandidates[0];
  }

  return [...nodes].sort((left, right) => left.localeCompare(right))[0] || '';
}

function buildHierarchy(nodes, childrenMap, inDegree) {
  const root = selectRoot(nodes, inDegree);

  if (hasCycle(nodes, childrenMap)) {
    return {
      root,
      tree: {},
      has_cycle: true
    };
  }

  const tree = buildNestedTree(root, childrenMap, nodes);

  return {
    root,
    tree,
    depth: getDepth(tree)
  };
}

function processBfhlRequest(entries) {
  const { duplicateEdges, invalidEntries, validEdges } = validateAndDeduplicate(entries);
  const { childrenMap, components, inDegree } = buildGraph(validEdges);

  const hierarchies = components.map((component) =>
    buildHierarchy(component, childrenMap, inDegree)
  );

  return {
    ...identity,
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: buildSummary(hierarchies)
  };
}

module.exports = {
  processBfhlRequest
};

