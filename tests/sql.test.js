import assert from "node:assert/strict";
import test from "node:test";

// node:sqlite arrived without a flag in Node 22.13.
const sql = await import("../sql/run.js").catch(() => null);

const expected = {
  "01": [["Meera", "Engineering"], ["Arjun", "Engineering"], ["Divya", "Engineering"], ["Karthik", "Sales"], ["Nisha", "Sales"], ["Rahul", "Sales"], ["Sana", "Support"]],
  "02": [["Legal"]],
  "03": [["Rahul", 115000, "Karthik", 110000]],
  "04": [["Engineering", 3, 110000], ["Sales", 3, 95000]],
  "05": [[115000]],
  "06": [["Engineering", "Meera", 150000, 1], ["Engineering", "Arjun", 90000, 2], ["Engineering", "Divya", 90000, 2], ["Sales", "Rahul", 115000, 1], ["Sales", "Karthik", 110000, 2], ["Support", "Sana", 55000, 1]],
  "07": [["2026-01", 5000, 5000], ["2026-02", 4000, 9000], ["2026-03", 8000, 17000]],
  "08": [["Nisha", "2026-01", 1000, null], ["Nisha", "2026-02", 3000, 2000], ["Nisha", "2026-03", 2000, -1000], ["Rahul", "2026-01", 4000, null], ["Rahul", "2026-02", 1000, -3000], ["Rahul", "2026-03", 6000, 5000]],
  "09": [["Meera", 150000], ["Rahul", 115000], ["Karthik", 110000]],
  "10": [[1, "Meera"], [2, "Arjun"], [2, "Divya"], [2, "Karthik"], [2, "Sana"], [2, "Vikram"], [3, "Nisha"], [3, "Rahul"]],
};

test("every SQL query has an expected answer", { skip: !sql }, () => {
  assert.deepEqual(sql.queryNames.map((n) => n.slice(0, 2)), Object.keys(expected).sort());
});

for (const number of Object.keys(expected).sort()) {
  test(`SQL query ${number}`, { skip: !sql }, () => {
    const name = sql.queryNames.find((n) => n.startsWith(number));
    assert.deepEqual(sql.run(name).map(Object.values), expected[number]);
  });
}
