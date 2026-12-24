/** Searching and sorting from notes/03-algorithm-patterns.md. All sorts return a new array. */

/** Index of target in a sorted array, or -1. O(log n). */
export function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

/** First index i with arr[i] >= target (arr.length if none). */
export function lowerBound(arr, target) {
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Binary search on the answer: smallest integer x in [lo, hi] where ok(x) is true, or -1. */
export function firstTrue(lo, hi, ok) {
  let ans = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (ok(mid)) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
}

/** Stable, O(n log n) always, O(n) extra space. */
export function mergeSort(arr, compare = (a, b) => a - b) {
  if (arr.length <= 1) return [...arr];
  const mid = arr.length >> 1;
  const left = mergeSort(arr.slice(0, mid), compare);
  const right = mergeSort(arr.slice(mid), compare);
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) out.push(compare(left[i], right[j]) <= 0 ? left[i++] : right[j++]);
  return out.concat(left.slice(i), right.slice(j));
}

/** In-place quicksort on a copy. Random pivot gives expected O(n log n); worst case O(n^2). */
export function quickSort(arr, compare = (a, b) => a - b) {
  const a = [...arr];
  const sort = (lo, hi) => {
    while (lo < hi) {
      const p = lo + Math.floor(Math.random() * (hi - lo + 1));
      [a[p], a[hi]] = [a[hi], a[p]];
      let store = lo;
      for (let i = lo; i < hi; i++) if (compare(a[i], a[hi]) < 0) { [a[i], a[store]] = [a[store], a[i]]; store++; }
      [a[store], a[hi]] = [a[hi], a[store]];
      // Recurse into the smaller half to keep the stack O(log n).
      if (store - lo < hi - store) { sort(lo, store - 1); lo = store + 1; }
      else { sort(store + 1, hi); hi = store - 1; }
    }
  };
  sort(0, a.length - 1);
  return a;
}

/** O(n log n) always, O(1) extra space on the copy, not stable. */
export function heapSort(arr) {
  const a = [...arr];
  const n = a.length;
  const sift = (i, size) => {
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < size && a[l] > a[m]) m = l;
      if (r < size && a[r] > a[m]) m = r;
      if (m === i) return;
      [a[i], a[m]] = [a[m], a[i]];
      i = m;
    }
  };
  for (let i = (n >> 1) - 1; i >= 0; i--) sift(i, n);
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    sift(0, end);
  }
  return a;
}

/** O(n^2) worst, O(n) on nearly sorted input. Stable. */
export function insertionSort(arr) {
  const a = [...arr];
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > x) a[j + 1] = a[j--];
    a[j + 1] = x;
  }
  return a;
}

/** O(n + k) for non-negative integers no larger than k. */
export function countingSort(arr) {
  if (!arr.length) return [];
  const max = Math.max(...arr);
  if (arr.some((x) => !Number.isInteger(x) || x < 0)) throw new RangeError("countingSort needs non-negative integers");
  const counts = new Array(max + 1).fill(0);
  for (const x of arr) counts[x]++;
  return counts.flatMap((c, value) => new Array(c).fill(value));
}
