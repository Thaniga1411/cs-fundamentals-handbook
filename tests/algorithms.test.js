import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as dp from "../src/dynamic-programming.js";
import * as g from "../src/graphs.js";
import * as p from "../src/patterns.js";
import * as s from "../src/searching-sorting.js";

const randomArray = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 1000) - 500);

describe("searching", () => {
  const arr = [1, 3, 3, 5, 8, 13];
  it("binary search", () => {
    assert.equal(s.binarySearch(arr, 8), 4);
    assert.equal(s.binarySearch(arr, 4), -1);
    assert.equal(s.binarySearch([], 1), -1);
  });
  it("lower bound", () => {
    assert.equal(s.lowerBound(arr, 3), 1);
    assert.equal(s.lowerBound(arr, 4), 3);
    assert.equal(s.lowerBound(arr, 100), arr.length);
  });
  it("binary search on the answer: integer square root", () => {
    const isqrt = (n) => s.firstTrue(0, n, (x) => x * x > n) - 1;
    assert.equal(isqrt(26), 5);
    assert.equal(isqrt(25), 5);
  });
});

describe("sorting", () => {
  for (const name of ["mergeSort", "quickSort", "heapSort", "insertionSort"]) {
    it(`${name} matches Array.prototype.sort on random input`, () => {
      for (const n of [0, 1, 2, 10, 500]) {
        const input = randomArray(n);
        const copy = [...input];
        assert.deepEqual(s[name](input), [...input].sort((a, b) => a - b));
        assert.deepEqual(input, copy, "input must not be mutated");
      }
    });
  }
  it("mergeSort is stable", () => {
    const people = [{ n: "a", age: 30 }, { n: "b", age: 25 }, { n: "c", age: 30 }];
    assert.deepEqual(s.mergeSort(people, (x, y) => x.age - y.age).map((x) => x.n), ["b", "a", "c"]);
  });
  it("countingSort", () => {
    assert.deepEqual(s.countingSort([3, 0, 2, 3, 1]), [0, 1, 2, 3, 3]);
    assert.throws(() => s.countingSort([1, -1]));
  });
});

describe("patterns", () => {
  it("hashing", () => {
    assert.deepEqual(p.twoSum([2, 7, 11, 15], 9), [0, 1]);
    assert.equal(p.twoSum([1, 2], 10), null);
    assert.ok(p.isAnagram("listen", "silent"));
    assert.ok(!p.isAnagram("rat", "car"));
  });
  it("two pointers", () => {
    assert.ok(p.isPalindrome("A man, a plan, a canal: Panama"));
    assert.ok(!p.isPalindrome("race a car"));
    assert.deepEqual(p.threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]);
  });
  it("sliding window", () => {
    assert.equal(p.longestUniqueSubstring("abcabcbb"), 3);
    assert.equal(p.longestUniqueSubstring("pwwkew"), 3);
    assert.equal(p.longestUniqueSubstring(""), 0);
    assert.deepEqual(p.slidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3), [3, 3, 5, 5, 6, 7]);
  });
  it("Kadane and prefix sums", () => {
    assert.equal(p.maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
    assert.equal(p.maxSubarraySum([-3, -1, -2]), -1);
    assert.equal(p.subarraySumEqualsK([1, 1, 1], 2), 2);
    assert.equal(p.subarraySumEqualsK([1, -1, 0], 0), 3);
  });
  it("stacks", () => {
    assert.ok(p.isValidBrackets("({[]})[]"));
    assert.ok(!p.isValidBrackets("(]"));
    assert.ok(!p.isValidBrackets("(("));
    assert.deepEqual(p.dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
  });
  it("heap, greedy, backtracking", () => {
    assert.deepEqual(p.topKFrequent([1, 1, 1, 2, 2, 3], 2), [1, 2]);
    assert.deepEqual(p.mergeIntervals([[8, 10], [1, 3], [2, 6], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
    assert.equal(p.subsets([1, 2, 3]).length, 8);
    assert.equal(p.permutations([1, 2, 3, 4]).length, 24);
  });
});

describe("dynamic programming", () => {
  it("fibonacci and stairs", () => {
    assert.equal(dp.fibMemo(50), 12586269025);
    assert.equal(dp.fibIterative(50), 12586269025);
    assert.equal(dp.climbStairs(5), 8);
  });
  it("coin change beats greedy", () => {
    assert.equal(dp.coinChange([1, 3, 4], 6), 2); // 3 + 3, greedy would give 4 + 1 + 1
    assert.equal(dp.coinChange([2], 3), -1);
    assert.equal(dp.coinChange([1], 0), 0);
  });
  it("knapsack", () => {
    const items = [{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }, { weight: 5, value: 7 }];
    assert.equal(dp.knapsack(items, 7), 9);
  });
  it("sequences and strings", () => {
    assert.equal(dp.longestCommonSubsequence("abcde", "ace"), 3);
    assert.equal(dp.longestIncreasingSubsequence([10, 9, 2, 5, 3, 7, 101, 18]), 4);
    assert.equal(dp.editDistance("horse", "ros"), 3);
    assert.equal(dp.editDistance("", "abc"), 3);
  });
  it("grids and arrays", () => {
    assert.equal(dp.uniquePaths(3, 7), 28);
    assert.equal(dp.houseRobber([2, 7, 9, 3, 1]), 12);
  });
});

describe("graphs", () => {
  const graph = { A: ["B", "C"], B: ["D"], C: ["D", "E"], D: ["F"], E: ["F"], F: [] };
  it("BFS and DFS", () => {
    assert.equal(g.shortestPathLength(graph, "A", "F"), 3);
    assert.equal(g.shortestPathLength(graph, "F", "A"), -1);
    assert.deepEqual(g.dfsOrder(graph, "A"), ["A", "B", "D", "F", "C", "E"]);
  });
  it("number of islands", () => {
    const grid = ["11000", "11000", "00100", "00011"].map((r) => r.split(""));
    assert.equal(g.countIslands(grid), 3);
  });
  it("topological sort and cycles", () => {
    const order = g.topologicalSort(graph);
    assert.equal(order.length, 6);
    for (const [u, vs] of Object.entries(graph)) for (const v of vs) assert.ok(order.indexOf(u) < order.indexOf(v));
    const cyclic = { a: ["b"], b: ["c"], c: ["a"] };
    assert.equal(g.topologicalSort(cyclic), null);
    assert.ok(g.hasDirectedCycle(cyclic));
    assert.ok(!g.hasDirectedCycle(graph));
  });
  it("Dijkstra", () => {
    const weighted = { A: [["B", 4], ["C", 1]], C: [["B", 2], ["D", 7]], B: [["D", 1]], D: [] };
    const dist = g.dijkstra(weighted, "A");
    assert.equal(dist.get("B"), 3);
    assert.equal(dist.get("D"), 4);
    assert.throws(() => g.dijkstra({ A: [["B", -1]] }, "A"));
  });
  it("Kruskal MST", () => {
    assert.equal(g.minimumSpanningTreeWeight(4, [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4], [1, 3, 5]]), 7);
    assert.equal(g.minimumSpanningTreeWeight(3, [[0, 1, 1]]), null);
  });
});
