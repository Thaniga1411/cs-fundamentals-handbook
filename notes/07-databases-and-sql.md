# 07 · Databases and SQL

## Relational basics
- A **table** stores rows (records) with fixed columns.
- A **primary key** uniquely identifies a row.
- A **foreign key** references a primary key in another table, which enforces relationships.
- Relationships: **one-to-one**, **one-to-many** (customer → orders), **many-to-many** (students ↔ courses, through a junction table).

## SQL you must know

```sql
-- Filter, sort, limit
SELECT name, price FROM products WHERE price < 500 ORDER BY price DESC LIMIT 10;

-- Aggregate per group; HAVING filters groups, WHERE filters rows
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
FROM orders
WHERE status <> 'cancelled'
GROUP BY customer_id
HAVING SUM(total) > 10000;

-- Joins
SELECT c.name, o.id, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;   -- keeps customers with no orders

-- Second-highest salary
SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);

-- Rank within groups (window function)
SELECT name, department, salary,
       DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rank_in_dept
FROM employees;
```

### Join types

| Join | Returns |
|---|---|
| `INNER JOIN` | Only rows that match in both tables |
| `LEFT JOIN` | All rows from the left table, plus matches (NULL where none) |
| `RIGHT JOIN` | All rows from the right table, plus matches |
| `FULL OUTER JOIN` | All rows from both |
| `CROSS JOIN` | Every combination (Cartesian product) |
| Self join | A table joined to itself (employee → manager) |

**Order SQL actually runs in:** `FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`. This is why you can't use a `SELECT` alias inside `WHERE`.

## Normalisation
Organise tables to remove duplicated data and update anomalies.

| Form | Rule | Breaks it |
|---|---|---|
| **1NF** | Atomic values, no repeating groups | A `phones` column holding "123, 456" |
| **2NF** | 1NF + every non-key column depends on the **whole** key | In `(order_id, product_id) → product_name`, the name depends only on `product_id` |
| **3NF** | 2NF + no column depends on another non-key column | Storing `city` and `pincode` together, when the city depends on the pincode |
| **BCNF** | Every determinant is a candidate key | Rarely asked in depth |

**Denormalisation** (deliberately duplicating data) is sometimes used for read performance, such as reporting tables.

## ACID transactions
A transaction is a group of operations that succeed or fail together, like a bank transfer.
- **Atomicity:** all or nothing.
- **Consistency:** constraints always hold before and after.
- **Isolation:** concurrent transactions don't see each other's half-finished work.
- **Durability:** once committed, the data survives crashes (thanks to the write-ahead log).

### Isolation levels and the anomalies they allow

| Level | Dirty read | Non-repeatable read | Phantom read |
|---|---|---|---|
| Read uncommitted | ✔ possible | ✔ | ✔ |
| Read committed | ✘ | ✔ | ✔ |
| Repeatable read | ✘ | ✘ | ✔ |
| Serializable | ✘ | ✘ | ✘ |

## Indexes
An index (usually a **B+ tree**) lets the database find rows without scanning the whole table: `O(log n)` instead of `O(n)`.
- ✅ Speeds up `WHERE`, `JOIN`, `ORDER BY` on the indexed columns
- ❌ Uses disk space and slows down `INSERT`/`UPDATE`/`DELETE`
- **Composite index** `(a, b)` helps queries on `a` or on `a AND b`, but not on `b` alone (the *leftmost prefix* rule).
- Use `EXPLAIN` to check whether a query uses an index.

## SQL vs NoSQL

| | SQL (PostgreSQL, MySQL) | NoSQL (MongoDB, Cassandra, Redis) |
|---|---|---|
| Schema | Fixed, enforced | Flexible |
| Relationships | Joins, foreign keys | Usually embedded or denormalised |
| Transactions | Strong ACID | Varies; often eventual consistency |
| Scaling | Vertical first; sharding is harder | Built for horizontal scaling |
| Best for | Money, orders, anything relational | Huge scale, flexible documents, caching |

## Common interview questions
- `DELETE` vs `TRUNCATE` vs `DROP`: remove some rows (logged, can roll back) / remove all rows quickly / remove the whole table.
- `UNION` vs `UNION ALL`: removes duplicates / keeps them (faster).
- What is a deadlock? Two transactions each wait for a lock the other holds. The database detects it and aborts one.
- How do you stop two users buying the last item? Use a transaction with a guarded update: `UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0`, then check the affected row count.

**Further reading:** *Database System Concepts* (Silberschatz et al.) · [PostgreSQL documentation](https://www.postgresql.org/docs/current/) · [Use The Index, Luke](https://use-the-index-luke.com/)
