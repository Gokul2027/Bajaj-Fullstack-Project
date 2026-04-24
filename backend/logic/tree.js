function buildChildTree(node, childrenMap, allowedNodes) {
  const nestedChildren = {};

  for (const child of childrenMap.get(node) || []) {
    if (allowedNodes && !allowedNodes.has(child)) {
      continue;
    }

    nestedChildren[child] = buildChildTree(child, childrenMap, allowedNodes);
  }

  return nestedChildren;
}

function buildNestedTree(root, childrenMap, nodes) {
  const allowedNodes = nodes ? new Set(nodes) : null;

  return {
    [root]: buildChildTree(root, childrenMap, allowedNodes)
  };
}

function getChildDepth(children) {
  const entries = Object.entries(children);

  if (entries.length === 0) {
    return 0;
  }

  return 1 + Math.max(...entries.map(([, subtree]) => getChildDepth(subtree)));
}

function getDepth(tree) {
  const entries = Object.entries(tree);

  if (entries.length === 0) {
    return 0;
  }

  const [, children] = entries[0];
  return 1 + getChildDepth(children);
}

module.exports = {
  buildNestedTree,
  getDepth
};

