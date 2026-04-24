function buildGraph(validEdges) {
  const childrenMap = new Map();
  const undirectedMap = new Map();
  const inDegree = new Map();
  const nodeOrder = new Map();
  const acceptedEdges = [];
  const parentByChild = new Map();
  let sequence = 0;

  function ensureNode(node) {
    if (!childrenMap.has(node)) {
      childrenMap.set(node, []);
    }

    if (!undirectedMap.has(node)) {
      undirectedMap.set(node, new Set());
    }

    if (!inDegree.has(node)) {
      inDegree.set(node, 0);
    }

    if (!nodeOrder.has(node)) {
      nodeOrder.set(node, sequence);
      sequence += 1;
    }
  }

  for (const edge of validEdges) {
    const [parent, child] = edge.split('->');

    if (parentByChild.has(child)) {
      continue;
    }

    ensureNode(parent);
    ensureNode(child);

    acceptedEdges.push(edge);
    parentByChild.set(child, parent);
    childrenMap.get(parent).push(child);
    undirectedMap.get(parent).add(child);
    undirectedMap.get(child).add(parent);
    inDegree.set(child, inDegree.get(child) + 1);
  }

  const orderedNodes = [...nodeOrder.entries()]
    .sort((left, right) => left[1] - right[1])
    .map(([node]) => node);

  const components = [];
  const visited = new Set();

  for (const startNode of orderedNodes) {
    if (visited.has(startNode)) {
      continue;
    }

    const queue = [startNode];
    const component = [];
    visited.add(startNode);

    while (queue.length > 0) {
      const current = queue.shift();
      component.push(current);

      for (const neighbour of undirectedMap.get(current) || []) {
        if (!visited.has(neighbour)) {
          visited.add(neighbour);
          queue.push(neighbour);
        }
      }
    }

    component.sort((left, right) => nodeOrder.get(left) - nodeOrder.get(right));
    components.push(component);
  }

  return {
    acceptedEdges,
    childrenMap,
    components,
    inDegree,
    nodeOrder
  };
}

module.exports = {
  buildGraph
};

