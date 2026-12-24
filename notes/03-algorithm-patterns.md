# 03 · Algorithm Patterns for Coding Interviews

Most interview problems are variations of about a dozen patterns. Learn to **recognise the pattern from the problem statement** and the solution usually follows. Tested implementations are in [`src/patterns.js`](../src/patterns.js) and [`src/searching-sorting.js`](../src/searching-sorting.js).

---

## 1. Hashing (frequency map / seen set)
**Signal:** "find a pair", "count occurrences", "duplicates", "anagram".
**Idea:** trade `O(n)` memory to avoid a nested loop.

```js
// Two Sum: indices of two numbers adding up to target. O(n)
function twoSum(nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}
```

## 2. Two pointers
**Signal:** sorted array, "pair with sum", "remove duplicates in place", palindromes.
**Idea:** one pointer at each end, moving inward based on a comparison. `O(n)` time, `O(1)` space.

## 3. Sliding window
**Signal:** "longest/shortest **contiguous** subarray or substring that…".
**Idea:** grow the window on the right; shrink from the left when it becomes invalid. Each element enters and leaves once, so the total is `O(n)`.

```js
// Longest substring without repeating characters
function longestUniqueSubstring(s) {
  const lastSeen = new Map();
  let start = 0, best = 0;
  for (let end = 0; end < s.length; end++) {
    if (lastSeen.get(s[end]) >= start) start = lastSeen.get(s[end]) + 1;
    lastSeen.set(s[end], end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}
```

## 4. Prefix sums
**Signal:** many "sum of range i..j" queries, or "subarray sum equals K".
**Idea:** `prefix[i]` = sum of the first `i` elements, so `sum(i..j) = prefix[j+1] − prefix[i]` in `O(1)`.

## 5. Binary search (and "binary search on the answer")
**Signal:** sorted data, or "find the minimum X such that a condition holds" where the condition flips from false to true exactly once.
**Template that avoids off-by-one bugs:**

```js
// First index where arr[i] >= target (lower bound)
function lowerBound(arr, target) {
  let lo = 0, hi = arr.length;          // search space is [lo, hi)
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);  // avoids overflow in other languages
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
```

## 6. Fast and slow pointers
**Signal:** linked-list cycle, middle of a list, "happy number".
**Idea:** one pointer moves 1 step, the other 2 steps. If there is a cycle they meet; when the fast one hits the end, the slow one is at the middle.

## 7. Monotonic stack
**Signal:** "next greater/smaller element", "daily temperatures", "largest rectangle in histogram".
**Idea:** keep the stack sorted. When a new element breaks the order, pop and resolve the popped items. `O(n)`.

## 8. Heap / top-K
**Signal:** "K largest", "K most frequent", "merge K sorted lists", "median of a stream".
**Idea:** keep a heap of size K. Total `O(n log K)` instead of `O(n log n)` for a full sort.

## 9. BFS / DFS
**Signal:** grids, trees, graphs, "number of islands", "shortest path in an unweighted graph" (BFS), "all paths" (DFS). See [05 · Graphs](05-graphs.md).

## 10. Backtracking
**Signal:** "all combinations / permutations / subsets", N-Queens, Sudoku.
**Idea:** choose → explore → un-choose. Prune branches that cannot lead to a valid answer.

```js
function subsets(nums) {
  const result = [], current = [];
  (function explore(i) {
    if (i === nums.length) return result.push([...current]);
    current.push(nums[i]); explore(i + 1);   // include nums[i]
    current.pop();         explore(i + 1);   // exclude nums[i]
  })(0);
  return result;
}
```

## 11. Dynamic programming
**Signal:** "number of ways", "minimum cost", "maximum value", choices that overlap. See [04 · Dynamic Programming](04-dynamic-programming.md).

## 12. Greedy
**Signal:** making the locally best choice is provably globally optimal: interval scheduling (sort by end time), jump game, coin change with canonical coins.
**Watch out:** greedy fails for many problems (e.g. coin change with coins `[1, 3, 4]` and target `6`). Prove it or use DP.

---

## Sorting algorithms at a glance

| Algorithm | Best | Average | Worst | Space | Stable? |
|---|---|---|---|---|---|
| Bubble / insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting sort | O(n + k) | O(n + k) | O(n + k) | O(k) | Yes |

*Stable* means equal elements keep their original order. This matters when sorting records by one field after another.

## A 5-step method for any problem
1. **Clarify:** inputs, outputs, constraints, edge cases (empty, one element, duplicates, negatives).
2. **Brute force:** say it out loud with its complexity.
3. **Optimise:** match the pattern; ask what repeated work you can remove.
4. **Code:** clean names, small helper functions.
5. **Test:** walk through a normal case and an edge case by hand.

**Further reading:** *Cracking the Coding Interview* (Gayle Laakmann McDowell) · [NeetCode roadmap](https://neetcode.io/roadmap)
