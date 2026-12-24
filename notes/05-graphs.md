# 05 · Graph Algorithms

A graph is a set of **vertices** (nodes) connected by **edges**. Social networks, road maps, web links, course prerequisites and package dependencies are all graphs. Implementations are in [`src/graphs.js`](../src/graphs.js).

## Breadth-first search (BFS)
Explores level by level using a **queue**.
- Finds the **shortest path in an unweighted graph**.
- Time `O(V + E)`, space `O(V)`.

```js
function shortestPathLength(graph, start, goal) {
  const dist = new Map([[start, 0]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {   // index instead of shift(): O(1)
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
```

## Depth-first search (DFS)
Goes as deep as possible before backtracking, using **recursion or a stack**.
- Use for: connected components, cycle detection, topological sort, path finding, flood fill ("number of islands").
- Time `O(V + E)`.

## Grids are graphs too
Each cell is a vertex with up to 4 neighbours. Keep a `visited` set (or mark cells in place) so you never process a cell twice.

```js
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
```

## Topological sort (Kahn's algorithm)
Orders the vertices of a **directed acyclic graph (DAG)** so every edge points forward, for example the order to take courses with prerequisites, or to build packages with dependencies.
1. Count the incoming edges (in-degree) of every vertex.
2. Start a queue with all vertices that have in-degree 0.
3. Pop a vertex, add it to the order, and decrement its neighbours' in-degrees. Push any that reach 0.
4. If the order has fewer than V vertices, the graph has a **cycle**.

## Shortest paths in weighted graphs

| Algorithm | Handles | Time | Notes |
|---|---|---|---|
| BFS | Unweighted | O(V + E) | Simplest |
| Dijkstra | Non-negative weights | O((V + E) log V) | Greedy with a min-heap |
| Bellman-Ford | Negative weights | O(V · E) | Detects negative cycles |
| Floyd-Warshall | All pairs | O(V³) | Small graphs only |

**Dijkstra's idea:** always settle the closest unsettled vertex next (taken from a min-heap), then relax its edges: if `dist[u] + w < dist[v]`, update `dist[v]`. It fails with negative edges because a settled vertex could later get cheaper.

## Minimum spanning tree (MST)
The cheapest set of edges that connects every vertex without cycles, for example laying cable to connect cities.
- **Kruskal:** sort the edges by weight and add each one unless it creates a cycle (check with Union-Find). `O(E log E)`.
- **Prim:** grow the tree from one vertex, always adding the cheapest edge that leaves it (min-heap).

## Cycle detection
- **Undirected:** DFS that reaches a visited vertex other than its parent, or Union-Find.
- **Directed:** DFS with three colours (unvisited, in progress, done). Reaching an "in progress" vertex means a cycle. Kahn's algorithm also detects it.

## Interview checklist
- Ask: directed or undirected? Weighted? Can it have cycles? Is it connected?
- Build an adjacency list first.
- Unweighted shortest path → **BFS**. Weighted → **Dijkstra**. Dependencies → **topological sort**. Grouping → **Union-Find** or DFS.

**Further reading:** *Algorithms* (Sedgewick & Wayne), part 4 · [CP-Algorithms: graphs](https://cp-algorithms.com/)
