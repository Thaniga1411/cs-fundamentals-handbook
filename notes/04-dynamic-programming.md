# 04 · Dynamic Programming

Dynamic programming (DP) solves a problem by **breaking it into overlapping subproblems, solving each one once, and reusing the answers.**

A problem needs DP when it has both:
1. **Optimal substructure:** the best answer is built from best answers to smaller problems.
2. **Overlapping subproblems:** the same smaller problems come up again and again.

## Two ways to write it

| | Top-down (memoisation) | Bottom-up (tabulation) |
|---|---|---|
| How | Recursion + cache | Loops filling a table |
| Pros | Natural to write from the recurrence | No recursion limit, easy to optimise space |
| Cons | Recursion depth limits | Must work out the fill order |

```js
// Fibonacci three ways
const fibNaive = (n) => (n < 2 ? n : fibNaive(n - 1) + fibNaive(n - 2)); // O(2^n)

function fibMemo(n, memo = new Map()) {                                  // O(n) time, O(n) space
  if (n < 2) return n;
  if (!memo.has(n)) memo.set(n, fibMemo(n - 1, memo) + fibMemo(n - 2, memo));
  return memo.get(n);
}

function fibIterative(n) {                                               // O(n) time, O(1) space
  let [a, b] = [0, 1];
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}
```

## The 4-step recipe
1. **Define the state:** what does `dp[i]` (or `dp[i][j]`) mean in one sentence?
2. **Write the transition:** how is `dp[i]` built from smaller states?
3. **Set the base cases.**
4. **Choose the order** and where the answer lives, then optimise space if only the last row or two is needed.

## Classic problems

### Climbing stairs (1 or 2 steps at a time)
- State: `dp[i]` = ways to reach step `i`
- Transition: `dp[i] = dp[i-1] + dp[i-2]`
- Same shape as Fibonacci.

### Coin change (fewest coins to make an amount)
- State: `dp[a]` = fewest coins that sum to `a`
- Transition: `dp[a] = min(dp[a − coin] + 1)` over every coin
- Base: `dp[0] = 0`; unreachable amounts stay `Infinity`
- Time `O(amount × coins)`

### 0/1 knapsack (each item used at most once)
- State: `dp[w]` = best value with capacity `w`
- Transition: for each item, loop `w` **downwards**: `dp[w] = max(dp[w], dp[w − weight] + value)`
- Looping downwards stops an item being reused in the same pass. Loop **upwards** and you get the *unbounded* knapsack instead.

### Longest common subsequence (LCS)
- State: `dp[i][j]` = LCS of the first `i` chars of A and the first `j` chars of B
- Transition: if `A[i-1] == B[j-1]` then `dp[i-1][j-1] + 1`, else `max(dp[i-1][j], dp[i][j-1])`
- Used by `diff` tools and DNA alignment.

### Longest increasing subsequence (LIS)
- `O(n²)` DP: `dp[i] = 1 + max(dp[j])` for `j < i` with `nums[j] < nums[i]`
- `O(n log n)` trick: keep the smallest possible tail for each length and binary-search where each number goes.

### Edit distance
- Minimum inserts, deletes and replacements to turn one word into another.
- `dp[i][j] = dp[i-1][j-1]` if the characters match, otherwise `1 + min(insert, delete, replace)`.
- Used by spell checkers.

## Recognising DP in a problem statement
Words like **"number of ways"**, **"minimum/maximum"**, **"longest/shortest"**, **"can you reach"** combined with choices at each step usually mean DP.

## Common mistakes
- Defining the state vaguely. If you can't explain `dp[i]` in one sentence, the transition will be wrong.
- Forgetting base cases or initialising the table with the wrong value (`0` vs `Infinity`).
- Using greedy when choices interact.

All of the problems above are implemented and tested in [`src/dynamic-programming.js`](../src/dynamic-programming.js).

**Further reading:** *Introduction to Algorithms*, chapter 14 (Dynamic Programming) · [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)
