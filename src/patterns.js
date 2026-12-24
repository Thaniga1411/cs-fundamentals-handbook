/** Interview patterns from notes/03-algorithm-patterns.md. */
import { MinHeap } from "./data-structures.js";

/** Hashing: indices of two numbers that add up to target. O(n). */
export function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}

/** Hashing: are two strings anagrams? O(n). */
export function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const counts = new Map();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of b) {
    const c = counts.get(ch);
    if (!c) return false;
    counts.set(ch, c - 1);
  }
  return true;
}

/** Two pointers: is s a palindrome, ignoring case and non-alphanumerics? O(n), O(1) space. */
export function isPalindrome(s) {
  const ok = (c) => /[a-z0-9]/i.test(c);
  let i = 0, j = s.length - 1;
  while (i < j) {
    if (!ok(s[i])) i++;
    else if (!ok(s[j])) j--;
    else if (s[i++].toLowerCase() !== s[j--].toLowerCase()) return false;
  }
  return true;
}

/** Two pointers on a sorted array: all unique triplets summing to zero. O(n^2). */
export function threeSum(nums) {
  const a = [...nums].sort((x, y) => x - y);
  const out = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    let lo = i + 1, hi = a.length - 1;
    while (lo < hi) {
      const sum = a[i] + a[lo] + a[hi];
      if (sum < 0) lo++;
      else if (sum > 0) hi--;
      else {
        out.push([a[i], a[lo], a[hi]]);
        while (lo < hi && a[lo] === a[lo + 1]) lo++;
        while (lo < hi && a[hi] === a[hi - 1]) hi--;
        lo++; hi--;
      }
    }
  }
  return out;
}

/** Sliding window: length of the longest substring without repeating characters. O(n). */
export function longestUniqueSubstring(s) {
  const lastSeen = new Map();
  let start = 0, best = 0;
  for (let end = 0; end < s.length; end++) {
    if (lastSeen.get(s[end]) >= start) start = lastSeen.get(s[end]) + 1;
    lastSeen.set(s[end], end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}

/** Sliding window: maximum of each window of size k, using a monotonic deque. O(n). */
export function slidingWindowMax(nums, k) {
  const deque = []; // indices, values decreasing
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    while (deque.length && nums[deque.at(-1)] <= nums[i]) deque.pop();
    deque.push(i);
    if (deque[0] <= i - k) deque.shift();
    if (i >= k - 1) out.push(nums[deque[0]]);
  }
  return out;
}

/** Kadane's algorithm: largest sum of a contiguous subarray. O(n). */
export function maxSubarraySum(nums) {
  let best = nums[0], current = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

/** Prefix sums + hashing: number of subarrays summing to k. O(n). */
export function subarraySumEqualsK(nums, k) {
  const seen = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}

/** Stack: are brackets balanced? */
export function isValidBrackets(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if ("([{".includes(ch)) stack.push(ch);
    else if (ch in pairs && stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}

/** Monotonic stack: for each day, how many days until a warmer temperature (0 if none). O(n). */
export function dailyTemperatures(temps) {
  const out = new Array(temps.length).fill(0);
  const stack = [];
  temps.forEach((t, i) => {
    while (stack.length && temps[stack.at(-1)] < t) {
      const j = stack.pop();
      out[j] = i - j;
    }
    stack.push(i);
  });
  return out;
}

/** Heap: the k most frequent values. O(n log k). */
export function topKFrequent(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  const heap = new MinHeap((a, b) => a[1] - b[1]);
  for (const entry of freq) {
    heap.push(entry);
    if (heap.size > k) heap.pop();
  }
  const out = [];
  while (heap.size) out.push(heap.pop()[0]);
  return out.reverse();
}

/** Greedy: merge overlapping intervals. O(n log n). */
export function mergeIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [start, end] of sorted) {
    const last = out.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else out.push([start, end]);
  }
  return out;
}

/** Backtracking: every subset. O(2^n). */
export function subsets(nums) {
  const result = [], current = [];
  (function explore(i) {
    if (i === nums.length) return result.push([...current]);
    current.push(nums[i]); explore(i + 1);
    current.pop(); explore(i + 1);
  })(0);
  return result;
}

/** Backtracking: every permutation of distinct values. O(n * n!). */
export function permutations(nums) {
  const result = [];
  const used = new Array(nums.length).fill(false);
  const current = [];
  (function explore() {
    if (current.length === nums.length) return result.push([...current]);
    nums.forEach((x, i) => {
      if (used[i]) return;
      used[i] = true; current.push(x);
      explore();
      used[i] = false; current.pop();
    });
  })();
  return result;
}
