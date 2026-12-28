// Runs the practice queries on a fresh in-memory database, using the SQLite built into Node.js 22.13 or later.
// Usage: node sql/run.js        runs every query
//        node sql/run.js 06     runs query 06
import { readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

export const queryNames = readdirSync(new URL("queries/", import.meta.url)).sort();

export function run(name) {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(read("schema.sql"));
    return db.prepare(read(`queries/${name}`)).all().map((row) => ({ ...row }));
  } finally {
    db.close();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const wanted = process.argv[2] ?? "";
  const names = queryNames.filter((name) => name.startsWith(wanted));
  if (names.length === 0) console.log(`No query starts with "${wanted}". Available:\n${queryNames.join("\n")}`);
  for (const name of names) {
    console.log(`\n=== ${name}\n${read(`queries/${name}`)}`);
    console.table(run(name));
  }
}
