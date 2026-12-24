# 01 · Time and Space Complexity

Complexity analysis answers one question: **how does the cost of an algorithm grow as the input grows?** We care about growth, not exact milliseconds, because hardware changes but growth rates do not.

## Big-O, Big-Θ, Big-Ω

| Notation | Meaning | Everyday reading |
|---|---|---|
| `O(f(n))` | Upper bound | "Never worse than f(n)" |
| `Ω(f(n))` | Lower bound | "Never better than f(n)" |
| `Θ(f(n))` | Tight bound | "Grows exactly like f(n)" |

In interviews, "Big-O" usually means the tight worst-case bound.

## Common growth rates (fastest to slowest)

| Complexity | Name | Example | n = 1,000,000 |
|---|---|---|---|
| `O(1)` | Constant | Array index, hash lookup (average) | 1 step |
| `O(log n)` | Logarithmic | Binary search | ~20 steps |
| `O(n)` | Linear | Scan an array | 10⁶ |
| `O(n log n)` | Linearithmic | Merge sort, heap sort | ~2×10⁷ |
| `O(n²)` | Quadratic | Nested loops over the same array | 10¹² (too slow) |
| `O(2ⁿ)` | Exponential | All subsets | impossible |
| `O(n!)` | Factorial | All permutations | impossible |

**Rule of thumb:** a modern machine does roughly 10⁸ simple operations per second. If `n ≤ 10⁵`, aim for `O(n log n)` or better.

## How to calculate it

1. **Drop constants:** `O(2n)` becomes `O(n)`.
2. **Keep the dominant term:** `O(n² + n)` becomes `O(n²)`.
3. **Sequential steps add:** a loop followed by another loop is `O(n + m)`.
4. **Nested steps multiply:** a loop inside a loop is `O(n · m)`.
5. **Halving each step gives a log:** `while (n > 1) n = n / 2` is `O(log n)`.
6. **Recursion:** count `branches ^ depth`. Naive Fibonacci makes 2 calls with depth n, so it is `O(2ⁿ)`.

```js
// O(n) time, O(1) extra space
function sum(arr) {
  let total = 0;
  for (const x of arr) total += x;
  return total;
}

// O(n²) time: every pair
function hasDuplicateSlow(arr) {
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++) if (arr[i] === arr[j]) return true;
  return false;
}

// O(n) time, O(n) space: trade memory for speed
function hasDuplicateFast(arr) {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}
```

The last two functions show the most common interview trade-off: **use extra memory (a hash set) to remove a nested loop.**

## Space complexity

Count the *extra* memory your algorithm allocates, including the **recursion stack**. A recursive DFS on a tree of height `h` uses `O(h)` stack space even if it allocates nothing else.

## Amortised analysis

Some operations are occasionally expensive but cheap on average. Appending to a dynamic array (JavaScript array, Java `ArrayList`, Python `list`) is `O(1)` **amortised**: when the array is full it doubles in size (`O(n)` copy), but that happens rarely enough that the average cost per append stays constant.

## Cheat sheet: data structure operations (average case)

| Structure | Access | Search | Insert | Delete |
|---|---|---|---|---|
| Array | O(1) | O(n) | O(n) | O(n) |
| Dynamic array (append) | O(1) | O(n) | O(1)* | O(n) |
| Linked list | O(n) | O(n) | O(1)** | O(1)** |
| Hash map | – | O(1) | O(1) | O(1) |
| Balanced BST | O(log n) | O(log n) | O(log n) | O(log n) |
| Binary heap | O(1) min | O(n) | O(log n) | O(log n) |

\* amortised · \** when you already hold the node

## Interview tips
- Always state **both** time and space complexity.
- Mention the brute force first, then improve it. This shows your thinking.
- When asked "can you do better?", the answer is usually a hash map, sorting, two pointers or binary search.

**Further reading:** *Introduction to Algorithms* (Cormen et al.), chapter 3 · [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
