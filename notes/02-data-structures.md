# 02 · Core Data Structures

Choosing the right data structure is usually more important than clever code. Each section below says **what it is, when to use it, and its costs**. Working implementations are in [`src/data-structures.js`](../src/data-structures.js).

---

## Arrays
A contiguous block of memory. Index `i` lives at `base + i × size`, which is why access is `O(1)`.
- ✅ Fast random access, cache-friendly iteration
- ❌ Inserting or deleting in the middle shifts every later element (`O(n)`)
- **Use when:** you mostly read by index or iterate in order.

## Linked lists
Nodes that each hold a value and a pointer to the next node (doubly linked lists also point back).
- ✅ `O(1)` insert/delete when you already hold the node; no resizing
- ❌ `O(n)` access by position; poor cache locality
- **Classic problems:** reverse a list, detect a cycle (Floyd's fast/slow pointers), merge two sorted lists, find the middle node.

```js
// Reverse a singly linked list in O(n) time, O(1) space
function reverse(head) {
  let prev = null;
  while (head) [head.next, prev, head] = [prev, head, head.next];
  return prev;
}
```

## Stacks (LIFO: last in, first out)
`push`, `pop` and `peek` are all `O(1)`.
- **Use for:** undo history, matching brackets, the function call stack, DFS, "next greater element" problems (monotonic stack).

## Queues (FIFO: first in, first out)
`enqueue` and `dequeue` are `O(1)` (use a linked list or circular buffer, *not* `array.shift()`, which is `O(n)`).
- **Use for:** BFS, task scheduling, rate limiting, buffering.
- **Deque:** add or remove at both ends. Used for sliding-window maximum.

## Hash maps and hash sets
A hash function turns a key into an array index. Average `O(1)` insert, lookup and delete.
- **Collisions** happen when two keys hash to the same slot. They are handled by *chaining* (a list per slot) or *open addressing* (probe for the next free slot).
- The map **resizes** when the load factor (items ÷ slots) gets high, which keeps operations `O(1)` on average.
- Worst case is `O(n)` if many keys collide.
- **Use for:** counting frequencies, de-duplicating, caching, "have I seen this before?" checks.

## Trees
A hierarchy of nodes with no cycles. Key terms: root, leaf, height, depth, subtree.

**Binary search tree (BST):** left subtree < node < right subtree. Search, insert and delete are `O(h)`, which is `O(log n)` when balanced but `O(n)` if it degenerates into a line. Self-balancing variants (AVL, red-black) guarantee `O(log n)`. Java's `TreeMap` is a red-black tree.

**Traversals:**

| Order | Visit sequence | Typical use |
|---|---|---|
| Pre-order | node, left, right | Copy/serialise a tree |
| In-order | left, node, right | Gives a BST's values **sorted** |
| Post-order | left, right, node | Delete a tree, evaluate expressions |
| Level-order | row by row (BFS) | Shortest path in unweighted trees |

## Heaps (priority queues)
A complete binary tree where every parent is ≤ its children (min-heap). Stored compactly in an array: the children of index `i` are `2i + 1` and `2i + 2`.
- `peek` min: `O(1)`; `push` and `pop`: `O(log n)`; build from an array: `O(n)`
- **Use for:** "top K" problems, merging K sorted lists, Dijkstra's algorithm, scheduling.

## Tries (prefix trees)
Each edge is a character, and each path from the root spells a prefix.
- Insert and search are `O(length of word)`, independent of how many words are stored.
- **Use for:** autocomplete, spell check, word games.

## Graphs
Vertices connected by edges, which can be directed or undirected and weighted or unweighted.

| Representation | Space | Check edge (u,v) | Best for |
|---|---|---|---|
| Adjacency list | O(V + E) | O(degree) | Sparse graphs (most real graphs) |
| Adjacency matrix | O(V²) | O(1) | Dense graphs |

See [05 · Graphs](05-graphs.md) for traversals and shortest paths.

## Union-Find (Disjoint Set Union)
Tracks which items belong to the same group. With *path compression* and *union by rank*, both `find` and `union` are almost `O(1)`.
- **Use for:** connected components, cycle detection in undirected graphs, Kruskal's minimum spanning tree.

---

## Quick decision guide

| I need to… | Reach for |
|---|---|
| Look things up by key fast | Hash map |
| Keep items sorted while inserting | Balanced BST / `TreeMap` |
| Always get the smallest/largest quickly | Heap |
| Process in arrival order | Queue |
| Undo / backtrack / match pairs | Stack |
| Search by prefix | Trie |
| Group connected items | Union-Find |
| Evict least recently used items | Hash map + doubly linked list (LRU cache) |

**Further reading:** *Algorithms* (Sedgewick & Wayne) · [Java Collections Framework docs](https://docs.oracle.com/en/java/javase/21/core/java-collections-framework.html)
