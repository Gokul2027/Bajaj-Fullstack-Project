function hasCycle(nodes, childrenMap) {
  const nodeSet = new Set(nodes);
  const visited = new Set();
  const recursionStack = new Set();

  function depthFirstSearch(node) {
    if (recursionStack.has(node)) {
      return true;
    }

    if (visited.has(node)) {
      return false;
    }

    visited.add(node);
    recursionStack.add(node);

    for (const child of childrenMap.get(node) || []) {
      if (!nodeSet.has(child)) {
        continue;
      }

      if (depthFirstSearch(child)) {
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  }

  for (const node of nodes) {
    if (depthFirstSearch(node)) {
      return true;
    }
  }

  return false;
}

module.exports = {
  hasCycle
};

