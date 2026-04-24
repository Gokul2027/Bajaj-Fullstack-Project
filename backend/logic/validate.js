const EDGE_PATTERN = /^[A-Z]->[A-Z]$/;

function normalizeEntry(entry) {
  if (typeof entry === 'string') {
    return entry.trim();
  }

  if (entry === null || entry === undefined) {
    return '';
  }

  return String(entry).trim();
}

function validateAndDeduplicate(entries) {
  const invalidEntries = [];
  const validEdges = [];
  const duplicateEdges = [];
  const seenEdges = new Set();
  const reportedDuplicates = new Set();

  for (const entry of entries) {
    const normalizedEntry = normalizeEntry(entry);

    if (!EDGE_PATTERN.test(normalizedEntry)) {
      invalidEntries.push(normalizedEntry);
      continue;
    }

    const [parent, child] = normalizedEntry.split('->');

    if (parent === child) {
      invalidEntries.push(normalizedEntry);
      continue;
    }

    if (seenEdges.has(normalizedEntry)) {
      if (!reportedDuplicates.has(normalizedEntry)) {
        reportedDuplicates.add(normalizedEntry);
        duplicateEdges.push(normalizedEntry);
      }
      continue;
    }

    seenEdges.add(normalizedEntry);
    validEdges.push(normalizedEntry);
  }

  return {
    validEdges,
    invalidEntries,
    duplicateEdges
  };
}

module.exports = {
  EDGE_PATTERN,
  normalizeEntry,
  validateAndDeduplicate
};

