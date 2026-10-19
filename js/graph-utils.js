/* Shared graph queries. Relationship paths are undirected, not ownership chains. */
(function (root) {
  'use strict';
  function endpoint(value) { return typeof value === 'object' ? value.id : value; }
  function shortestPath(nodes, links, from, to, type = 'all') {
    const ids = new Set(nodes.map(n => n.id));
    if (!ids.has(from) || !ids.has(to)) return null;
    const adjacency = new Map([...ids].map(id => [id, []]));
    for (const link of links) {
      const a = endpoint(link.source), b = endpoint(link.target);
      if (!ids.has(a) || !ids.has(b) || (type !== 'all' && link.type !== type)) continue;
      adjacency.get(a).push({id: b, link});
      adjacency.get(b).push({id: a, link});
    }
    const queue = [from], previous = new Map([[from, null]]);
    for (let i = 0; i < queue.length; i++) {
      const current = queue[i];
      if (current === to) break;
      for (const edge of adjacency.get(current)) {
        if (previous.has(edge.id)) continue;
        previous.set(edge.id, {id: current, link: edge.link});
        queue.push(edge.id);
      }
    }
    if (!previous.has(to)) return null;
    const path = {nodes: [to], links: []};
    for (let current = to; current !== from;) {
      const step = previous.get(current);
      path.links.unshift(step.link);
      path.nodes.unshift(step.id);
      current = step.id;
    }
    return path;
  }
  function comparisonIds(input, knownIds, limit = 4) {
    return [...new Set(input.filter(id => knownIds.has(id)))].slice(0, limit);
  }
  function freshness(value, today = new Date().toISOString().slice(0, 10)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return 'unknown';
    const parsed = new Date(value);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) return 'unknown';
    const age = (Date.parse(today) - Date.parse(value)) / 86400000;
    return Number.isFinite(age) && age >= 0 ? (age <= 90 ? 'recent' : 'stale') : 'unknown';
  }
  const api = {shortestPath, comparisonIds, freshness};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GraphQueries = api;
})(typeof window === 'undefined' ? globalThis : window);
