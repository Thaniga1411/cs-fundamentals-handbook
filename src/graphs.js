/** Graph algorithms from notes/05-graphs.md. Graphs are adjacency lists: { node: [neighbours] }. */
import { MinHeap, UnionFind } from "./data-structures.js";

/** BFS shortest path length (edges) in an unweighted graph, or -1. */
export function shortestPathLength(graph, start, goal) {
  const dist = new Map([[start, 0]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (node === goal) return dist.get(node);
    for (const next of graph[node] ?? []) {
      if (!dist.has(next)) {
        dist.set(next, dist.get(node) + 1);
        queue.push(next);
      }
    }
  }
  return -1;
}

/** Iterative DFS visit order (avoids recursion depth limits). */
export function dfsOrder(graph, start) {
  const seen = new Set();
  const order = [];
  const stack = [start];
  while (stack.length) {
    const node = stack.pop();
    if (seen.has(node)) continue;
    seen.add(node);
    order.push(node);
    for (const next of [...(graph[node] ?? [])].reverse()) if (!seen.has(next)) stack.push(next);
  }
  return order;
}

/** Number of islands: count connected groups of "1" in a grid. */
export function countIslands(grid) {
  const rows = grid.length, cols = grid[0]?.length ?? 0;
  const seen = grid.map((r) => r.map(() => false));
  let islands = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "1" || seen[r][c]) continue;
      islands++;
      const stack = [[r, c]];
      seen[r][c] = true;
      while (stack.length) {
        const [y, x] = stack.pop();
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ny = y + dy, nx = x + dx;
          if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && grid[ny][nx] === "1" && !seen[ny][nx]) {
            seen[ny][nx] = true;
            stack.push([ny, nx]);
          }
        }
      }
    }
  }
  return islands;
}

/** Kahn's algorithm. Returns a topological order, or null if the graph has a cycle. */
export function topologicalSort(graph) {
  const nodes = new Set(Object.keys(graph));
  for (const edges of Object.values(graph)) edges.forEach((n) => nodes.add(String(n)));
  const indegree = new Map([...nodes].map((n) => [n, 0]));
  for (const edges of Object.values(graph)) for (const n of edges) indegree.set(String(n), indegree.get(String(n)) + 1);
  const queue = [...nodes].filter((n) => indegree.get(n) === 0);
  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    order.push(node);
    for (const next of graph[node] ?? []) {
      const key = String(next);
      indegree.set(key, indegree.get(key) - 1);
      if (indegree.get(key) === 0) queue.push(key);
    }
  }
  return order.length === nodes.size ? order : null;
}

/**
 * Dijkstra's shortest paths from source. Weighted graph: { node: [[neighbour, weight], ...] }.
 * Returns a Map of node -> distance. Weights must be non-negative.
 */
export function dijkstra(graph, source) {
  const dist = new Map([[source, 0]]);
  const heap = new MinHeap((a, b) => a[1] - b[1]);
  heap.push([source, 0]);
  while (heap.size) {
    const [node, d] = heap.pop();
    if (d > (dist.get(node) ?? Infinity)) continue; // stale heap entry
    for (const [next, w] of graph[node] ?? []) {
      if (w < 0) throw new RangeError("Dijkstra requires non-negative weights");
      const nd = d + w;
      if (nd < (dist.get(next) ?? Infinity)) {
        dist.set(next, nd);
        heap.push([next, nd]);
      }
    }
  }
  return dist;
}

/** Kruskal's minimum spanning tree. Edges: [u, v, weight] with vertices 0..n-1. Returns total weight, or null if disconnected. */
export function minimumSpanningTreeWeight(n, edges) {
  const uf = new UnionFind(n);
  let total = 0;
  for (const [u, v, w] of [...edges].sort((a, b) => a[2] - b[2])) if (uf.union(u, v)) total += w;
  return uf.components === 1 ? total : null;
}

/** Cycle detection in a directed graph with three-colour DFS. */
export function hasDirectedCycle(graph) {
  const state = new Map(); // undefined = unvisited, 1 = in progress, 2 = done
  const visit = (node) => {
    if (state.get(node) === 1) return true;
    if (state.get(node) === 2) return false;
    state.set(node, 1);
    for (const next of graph[node] ?? []) if (visit(String(next))) return true;
    state.set(node, 2);
    return false;
  };
  return Object.keys(graph).some((n) => visit(n));
}
