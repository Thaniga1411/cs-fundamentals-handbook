import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  hasCycle, listFromArray, listToArray, LRUCache, MinHeap, Queue, reverseList, Stack, Trie, UnionFind,
} from "../src/data-structures.js";

describe("linked list", () => {
  it("reverses", () => {
    assert.deepEqual(listToArray(reverseList(listFromArray([1, 2, 3, 4]))), [4, 3, 2, 1]);
    assert.equal(reverseList(null), null);
  });
  it("detects cycles", () => {
    const head = listFromArray([1, 2, 3, 4]);
    assert.equal(hasCycle(head), false);
    head.next.next.next.next = head.next;
    assert.equal(hasCycle(head), true);
  });
});

describe("stack and queue", () => {
  it("stack is LIFO", () => {
    const s = new Stack();
    [1, 2, 3].forEach((x) => s.push(x));
    assert.equal(s.peek(), 3);
    assert.deepEqual([s.pop(), s.pop(), s.pop(), s.pop()], [3, 2, 1, undefined]);
    assert.ok(s.isEmpty());
  });
  it("queue is FIFO and stays correct after compaction", () => {
    const q = new Queue();
    for (let i = 0; i < 5000; i++) q.enqueue(i);
    for (let i = 0; i < 4000; i++) assert.equal(q.dequeue(), i);
    assert.equal(q.size, 1000);
    assert.equal(q.peek(), 4000);
  });
});

describe("MinHeap", () => {
  it("pops values in sorted order", () => {
    const h = new MinHeap();
    const values = [5, 3, 8, 1, 9, 2, 7, 1];
    values.forEach((v) => h.push(v));
    const out = [];
    while (h.size) out.push(h.pop());
    assert.deepEqual(out, [...values].sort((a, b) => a - b));
    assert.equal(h.pop(), undefined);
  });
  it("supports a max-heap comparator", () => {
    const h = new MinHeap((a, b) => b - a);
    [4, 10, 2].forEach((v) => h.push(v));
    assert.equal(h.pop(), 10);
  });
});

describe("LRUCache", () => {
  it("evicts the least recently used key", () => {
    const c = new LRUCache(2);
    c.put("a", 1);
    c.put("b", 2);
    c.get("a");
    c.put("c", 3);
    assert.equal(c.get("b"), undefined);
    assert.equal(c.get("a"), 1);
    assert.equal(c.get("c"), 3);
    assert.equal(c.size, 2);
  });
});

describe("Trie", () => {
  it("supports search, prefix and autocomplete", () => {
    const t = new Trie();
    ["car", "card", "care", "cat", "dog"].forEach((w) => t.insert(w));
    assert.ok(t.has("car"));
    assert.ok(!t.has("ca"));
    assert.ok(t.startsWith("ca"));
    assert.deepEqual(t.complete("car"), ["car", "card", "care"]);
    assert.deepEqual(t.complete("x"), []);
  });
});

describe("UnionFind", () => {
  it("tracks components", () => {
    const uf = new UnionFind(5);
    uf.union(0, 1);
    uf.union(3, 4);
    assert.ok(uf.connected(0, 1));
    assert.ok(!uf.connected(1, 3));
    assert.equal(uf.components, 3);
    assert.equal(uf.union(0, 1), false);
  });
});
