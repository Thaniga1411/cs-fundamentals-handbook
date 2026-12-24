/** Core data structures from notes/02-data-structures.md. */

export class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

export const listFromArray = (values) => values.reduceRight((next, v) => new ListNode(v, next), null);

export function listToArray(head) {
  const out = [];
  for (let n = head; n; n = n.next) out.push(n.value);
  return out;
}

/** Reverse a singly linked list in O(n) time, O(1) space. */
export function reverseList(head) {
  let prev = null;
  while (head) [head.next, prev, head] = [prev, head, head.next];
  return prev;
}

/** Floyd's cycle detection: fast and slow pointers. */
export function hasCycle(head) {
  let slow = head, fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

export class Stack {
  #items = [];
  push(x) { this.#items.push(x); }
  pop() { return this.#items.pop(); }
  peek() { return this.#items.at(-1); }
  get size() { return this.#items.length; }
  isEmpty() { return this.#items.length === 0; }
}

/** Queue with O(1) enqueue and dequeue (a head index avoids Array.shift, which is O(n)). */
export class Queue {
  #items = [];
  #head = 0;
  enqueue(x) { this.#items.push(x); }
  dequeue() {
    if (this.isEmpty()) return undefined;
    const x = this.#items[this.#head++];
    if (this.#head > 1024 && this.#head * 2 > this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return x;
  }
  peek() { return this.#items[this.#head]; }
  get size() { return this.#items.length - this.#head; }
  isEmpty() { return this.size === 0; }
}

/** Binary min-heap. Pass a comparator for max-heaps or objects. */
export class MinHeap {
  #a = [];
  constructor(compare = (x, y) => x - y) { this.compare = compare; }
  get size() { return this.#a.length; }
  peek() { return this.#a[0]; }
  push(x) {
    const a = this.#a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(a[i], a[p]) >= 0) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.#a;
    if (!a.length) return undefined;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && this.compare(a[l], a[m]) < 0) m = l;
        if (r < a.length && this.compare(a[r], a[m]) < 0) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

/** Least-recently-used cache: O(1) get/put. A JS Map keeps insertion order, so the first key is the oldest. */
export class LRUCache {
  #map = new Map();
  constructor(capacity) {
    if (capacity < 1) throw new RangeError("capacity must be at least 1");
    this.capacity = capacity;
  }
  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, value);
    return value;
  }
  put(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.capacity) this.#map.delete(this.#map.keys().next().value);
  }
  get size() { return this.#map.size; }
}

export class Trie {
  #root = { children: new Map(), end: false };
  insert(word) {
    let node = this.#root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), end: false });
      node = node.children.get(ch);
    }
    node.end = true;
  }
  #walk(prefix) {
    let node = this.#root;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return null;
    }
    return node;
  }
  has(word) { return this.#walk(word)?.end === true; }
  startsWith(prefix) { return this.#walk(prefix) !== null; }
  /** Autocomplete: up to `limit` words beginning with prefix, in alphabetical order. */
  complete(prefix, limit = 10) {
    const start = this.#walk(prefix);
    const out = [];
    const dfs = (node, path) => {
      if (out.length >= limit) return;
      if (node.end) out.push(path);
      for (const ch of [...node.children.keys()].sort()) dfs(node.children.get(ch), path + ch);
    };
    if (start) dfs(start, prefix);
    return out;
  }
}

/** Disjoint set union with path compression and union by rank. */
export class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
    this.components = n;
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    this.components--;
    return true;
  }
  connected(a, b) { return this.find(a) === this.find(b); }
}
