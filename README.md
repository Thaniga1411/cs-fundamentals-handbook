# 📘 CS Fundamentals Handbook

**Interview-ready computer science notes, with tested code for every algorithm.**

![CI](https://github.com/Thaniga1411/cs-fundamentals-handbook/actions/workflows/ci.yml/badge.svg)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

A study companion for software engineering interviews. Each topic is explained in plain language with tables, diagrams in text, and code. The data structures and algorithms in the notes are implemented in [`src/`](src) and covered by tests, so every example actually works.

---

## 📚 Contents

| # | Topic | What's inside |
|---|---|---|
| 01 | [Time & Space Complexity](notes/01-complexity.md) | Big-O, growth rates, amortised analysis, operation cheat sheet |
| 02 | [Data Structures](notes/02-data-structures.md) | Arrays, linked lists, stacks, queues, hash maps, trees, heaps, tries, graphs, union-find |
| 03 | [Algorithm Patterns](notes/03-algorithm-patterns.md) | 12 interview patterns, sorting comparison, a 5-step problem-solving method |
| 04 | [Dynamic Programming](notes/04-dynamic-programming.md) | Memoisation vs tabulation, a 4-step recipe, 6 classic problems |
| 05 | [Graph Algorithms](notes/05-graphs.md) | BFS, DFS, topological sort, Dijkstra, MST, cycle detection |
| 06 | [OOP & Design Principles](notes/06-oop-and-design-principles.md) | Four pillars, SOLID, design patterns with real examples |
| 07 | [Databases & SQL](notes/07-databases-and-sql.md) | Joins, window functions, normalisation, ACID, isolation levels, indexes, SQL vs NoSQL |
| 08 | [Operating Systems](notes/08-operating-systems.md) | Processes vs threads, scheduling, synchronisation, deadlock, virtual memory |
| 09 | [Computer Networks](notes/09-computer-networks.md) | OSI/TCP-IP, TCP vs UDP, "what happens when you type a URL", HTTP, security |
| 10 | [System Design Basics](notes/10-system-design-basics.md) | Design framework, caching, sharding, queues, CAP, a worked URL shortener |
| 11 | [Git & Workflow](notes/11-git-and-workflow.md) | Commands, merge vs rebase, undoing mistakes, pull request workflow |
| 12 | [Interview Preparation](notes/12-interview-preparation.md) | Hiring loop, 8-week plan, STAR answers, project talking points |

---

## ☕ DSA in Java

19 common interview problems in [`java/`](java/src/main/java/com/thaniga/dsa), each with the idea and its time and space cost. Needs Java 21 and Maven.

| File | Problems |
|---|---|
| `ArraysAndHashing` | Two Sum, Group Anagrams, Product Except Self, Maximum Subarray |
| `PointersAndWindows` | 3Sum, Container With Most Water, Longest Substring Without Repeating Characters |
| `StacksAndSearch` | Valid Parentheses, Daily Temperatures, Search in Rotated Array, Kth Largest |
| `ListsAndTrees` | Reverse Linked List, Linked List Cycle, Level Order Traversal, Validate BST |
| `GraphsAndDp` | Number of Islands, Course Schedule, Coin Change, Longest Common Subsequence |
| `practice/Practice` | Five exercises I solve myself, with tests |

```bash
mvn -f java/pom.xml test                                                 # solved problems
mvn -f java/pom.xml test -Dskip.group=none -Dtest=PracticeTest           # practice exercises
```

## 🗃️ SQL practice

Ten interview questions in [`sql/queries`](sql/queries), each with the question and the idea: joins, `HAVING`, second highest salary, top N per group, running totals, `LAG`, correlated subqueries and recursive CTEs. The answers are checked by tests.

```bash
npm run sql          # run all ten (Node.js 22.13 or later, no database to install)
npm run sql 06       # run one
```

The same files are written to work in MySQL 8: run `sql/schema.sql` first, then any query.

---

## 💻 Code in JavaScript

Plain modern JavaScript (ES modules) with **zero dependencies**.

| File | Implements |
|---|---|
| [`data-structures.js`](src/data-structures.js) | Linked list helpers, Stack, Queue, MinHeap, LRU cache, Trie, Union-Find |
| [`searching-sorting.js`](src/searching-sorting.js) | Binary search, lower bound, binary search on the answer, merge/quick/heap/insertion/counting sort |
| [`patterns.js`](src/patterns.js) | Two Sum, anagram, palindrome, 3Sum, sliding window, Kadane, prefix sums, monotonic stack, top-K, intervals, subsets, permutations |
| [`dynamic-programming.js`](src/dynamic-programming.js) | Fibonacci, stairs, coin change, knapsack, LCS, LIS, edit distance, unique paths, house robber |
| [`graphs.js`](src/graphs.js) | BFS, DFS, number of islands, topological sort, Dijkstra, Kruskal, directed cycle detection |

### Run the tests

```bash
git clone https://github.com/Thaniga1411/cs-fundamentals-handbook.git
cd cs-fundamentals-handbook
npm test        # uses Node's built-in test runner, so there's nothing to install
```

The sorting tests compare each algorithm against the built-in sort on random input. They also check that the input is never mutated and that merge sort is stable.

### Use in your own code

```js
import { LRUCache } from "./src/data-structures.js";
import { dijkstra } from "./src/graphs.js";

const cache = new LRUCache(100);
const distances = dijkstra({ A: [["B", 4], ["C", 1]], C: [["B", 2]] }, "A"); // Map { A → 0, B → 3, C → 1 }
```

---

## 📖 Sources and further reading
The notes are original explanations, not copied text. They draw on these standard references, which are worth reading in full:
- *Introduction to Algorithms*, Cormen, Leiserson, Rivest & Stein
- *Algorithms*, Sedgewick & Wayne
- *Operating System Concepts*, Silberschatz, Galvin & Gagne · [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) (free)
- *Database System Concepts*, Silberschatz, Korth & Sudarshan
- *Computer Networking: A Top-Down Approach*, Kurose & Ross
- *Designing Data-Intensive Applications*, Martin Kleppmann · [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [MDN Web Docs](https://developer.mozilla.org/) · [Pro Git](https://git-scm.com/book/en/v2) · [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## 🤝 Contributing
Found a mistake or want to add a topic? Open an issue or a pull request. New algorithms should come with tests.

## License
MIT © Thaniga1411
