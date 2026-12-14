# DBMS Notes for SkillBridge (24CSE0209)

Read this once before the viva. Every topic is explained in plain words and points to the file where you can show it live.

## 0. Where is each syllabus topic? (quick map)

| Lecture / Lab | Topic | Show it in |
|---|---|---|
| L1-2 | DBMS vs file system, architecture, schema, instance | Section 1 below |
| L3-5 | Keys, ER model, ER to relational | `database/ERDiagram.png`, Section 2 |
| L4, L6 | Relational algebra | Section 3 |
| L7 / Lab 1-2 | DDL: CREATE, ALTER, DROP, constraints | `01_schema.sql` |
| L8 / Lab 3 | DML: INSERT, UPDATE, DELETE | `02_sample_data.sql`, `05_queries.sql` Part 1 |
| L9-10 / Lab 4-5 | SELECT, WHERE, ORDER BY, GROUP BY, HAVING | `05_queries.sql` Parts 2-3 |
| L11 / Lab 6 | Joins | `05_queries.sql` Part 4 |
| L12 / Lab 5 | Nested and correlated subqueries | `05_queries.sql` Part 5 |
| L13 | UNION, INTERSECT, MINUS, GRANT, REVOKE | `05_queries.sql` Part 6, `06_...sql` Part 4 |
| L14 / Lab 7 | Views | `03_views.sql` |
| L15-16 | Functional dependency, normalization | Section 4 |
| L17-19 / Lab 7 | Indexing, hashing, B-tree | `01_schema.sql` (indexes), Section 5 |
| L20-21 / Lab 8-9 | Stored program, variables, IF, loops | `04_programs.sql` (`sp_control_flow_demo`) |
| L22 / Lab 11 | Cursor and error handling | `sp_award_badges` |
| L23-24 / Lab 10 | Procedures and functions | `04_programs.sql` |
| L25 / Lab 12 | Triggers | `04_programs.sql` Part C |
| L26-28 | Transactions, ACID, concurrency, serializability | `06_...sql` Parts 2-3, Section 6 |
| L29-30 | Locks, deadlock, recovery | Section 7 |

## 1. DBMS basics

* **File system problems:** duplicate data, hard to search, no security, no multi-user safety. A **DBMS** solves these.
* **Schema** = structure (tables, columns). **Instance** = the data in it right now. **Metadata** = data about data (like `information_schema`).
* **Three-level architecture:** external (views), conceptual (tables), internal (files on disk). Changing storage does not break the app: this is *data independence*.
* **Users:** admin (DBA), developers, end users (our students).

## 2. ER model and conversion to tables

* **Entity** = thing (Student, Skill). **Attribute** = property (name). **Relationship** = link (Student teaches Skill).
* **Keys:** super key, candidate key, **primary key** (`student_id`), **unique key** (`email`), **foreign key** (`student_skills.student_id`).
* **Cardinality in our ER diagram**
  * Student 1 : N Notification (one student, many notifications)
  * Student M : N Skill  (a student teaches many skills, a skill has many teachers) becomes the **link table** `student_skills`
  * Student M : N Student (friends) becomes `friends`
  * Student M : N Badge becomes `student_badges`
* **ER to relational rules we used:** every entity becomes a table; 1:N puts the FK on the N side; M:N becomes a new table holding both FKs (and its own extra columns such as `role`, `level`, `since`).

## 3. Relational algebra with the SQL we wrote

| Operation | Symbol | Example (SkillBridge) | SQL |
|---|---|---|---|
| Selection | σ | students of Electronics: σ branch='Electronics' (students) | `SELECT * FROM students WHERE branch='Electronics'` |
| Projection | π | only names: π name (students) | `SELECT name FROM students` |
| Union | ∪ | senders ∪ receivers of friend requests | `UNION` (Q29) |
| Intersection | ∩ | teachers ∩ learners | `INTERSECT` (Q30) |
| Difference | − | teachers − learners | `EXCEPT` / `NOT IN` (Q31-32) |
| Cartesian product | × | students × skills | `CROSS JOIN` (Q19) |
| Join | ⋈ | students ⋈ student_skills ⋈ skills | `JOIN` (Q13) |
| Rename | ρ | ρ t (students) | `students AS t` |

Example in one line: `π name, skill_name ( σ role='teach' (students ⋈ student_skills ⋈ skills) )` is Q13.

## 4. Functional dependency and normalization

**Functional dependency (FD):** `A → B` means that if you know A you can find exactly one B. Example: `student_id → name, email, branch`. Also `email → student_id` (email is unique).

### A bad table (unnormalized)
One sheet that stores everything about an exchange:

| exch_id | learner_name | learner_branch | teacher_name | skills_taught | teacher_rating |
|---|---|---|---|---|---|
| 1 | Aditi, CS | CS | Rohan | Node.js, React | 4.7 |

**Problems:** repeated data (update anomaly), cannot add a teacher without an exchange (insert anomaly), deleting an exchange deletes the teacher (delete anomaly).

### 1NF: every cell holds ONE value, no repeating groups
Split `skills_taught` so each row has one skill. We did this with the `student_skills` table instead of a `skills` column.

### 2NF: 1NF + no partial dependency
A table with composite key `(student_id, skill_id)` must not also hold `skill_name` (it depends only on `skill_id`). So `skill_name` lives in `skills`, and `student_skills` has only `role` and `level`.

### 3NF: 2NF + no transitive dependency
`student_id → branch` is fine, but if a table had `student_id → department_id → department_head`, then `department_head` depends on the student only *through* the department. Move it to its own table. In SkillBridge, reviewer name is not stored in `reviews`; it is reached through `reviewer_id → students`. That keeps every table in 3NF.

### BCNF: for every FD `X → Y`, X must be a super key
All our FDs have a key on the left (`student_id`, `skill_id`, `exchange_id`, `(student_id, skill_id, role)` ...), so the schema is in **BCNF**.

### Lossless join and dependency preservation
Splitting a table is *lossless* if joining the pieces gives back the original rows with no extra or missing rows. Our splits are lossless because they join on a key (`student_id`, `skill_id`). We keep all FDs inside single tables, so the decomposition is also *dependency preserving*.

### Honest note: one planned denormalization
`students.avg_rating`, `courses_taught`, `courses_learned` can be calculated from `reviews` and `exchange_requests`. We store them on purpose for fast reading on every profile page and keep them correct with **triggers**. This is a normal design trade-off (speed vs. redundancy). Say it before the examiner asks.

## 5. Storage, indexing, hashing, B-tree

* Data is stored in **blocks/pages** inside files. A search without an index reads every row (**full table scan**).
* **Index** = a sorted lookup structure (like a book index). Speeds up `WHERE`, `JOIN`, `ORDER BY`; slows down INSERT/UPDATE slightly and uses space.
* **Primary index** = on the primary key. In InnoDB the table itself is stored in primary-key order (**clustered index**). Other indexes are **secondary indexes**.
* **B-tree / B+ tree:** balanced tree, every leaf at the same depth, so a lookup takes O(log n) disk reads. MySQL InnoDB uses B+ trees. It supports `=`, `<`, `>`, `BETWEEN`, `ORDER BY`.
* **Hashing:** hash function maps a key to a bucket. Very fast for `=` but useless for ranges. (MySQL MEMORY engine.)
* **Our indexes** (in `01_schema.sql`): `idx_messages_chat` (chat history), `idx_notif_unread` (bell badge), `idx_exchange_teacher` (incoming tab), `idx_ss_skill`, `idx_reviews_reviewee`, `idx_students_branch`. Run `EXPLAIN` from `05_queries.sql` and read the `key` column to prove an index is used.

## 6. Transactions, ACID, concurrency, serializability

A **transaction** = a group of SQL steps treated as one unit. Example: completing an exchange updates the exchange, two students' counters and two notifications. Either all happen or none (`sp_complete_exchange`).

* **Atomicity:** all or nothing (ROLLBACK on error).
* **Consistency:** constraints (CHECK, FK, UNIQUE) always remain true.
* **Isolation:** parallel transactions do not see half-done work.
* **Durability:** after COMMIT it survives a crash (redo log).

**Concurrency problems:** lost update, dirty read (reading uncommitted data), non-repeatable read, phantom read. Isolation levels from weakest to strongest: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ (MySQL default), SERIALIZABLE.

**Serializability:** a mixed (interleaved) schedule is fine if its result equals some one-after-another (serial) schedule. Checked with a **precedence graph**: if it has no cycle, the schedule is *conflict serializable*.

## 7. Locks, deadlock, recovery

* **Shared lock (S)** for reading, **exclusive lock (X)** for writing. `SELECT ... FOR UPDATE` takes an X lock (see `sp_respond_friend_request`).
* **Two-Phase Locking (2PL):** growing phase (only get locks), then shrinking phase (only release). Guarantees serializability.
* **Deadlock:** A waits for B and B waits for A. MySQL detects it and kills one transaction (error 1213). Prevent by always locking rows in the same order. Demo steps are in `06_transactions_dcl.sql` Part 3.
* **Recovery:** the DBMS writes a **log** before changing data (write-ahead logging). After a crash: **redo** committed work, **undo** uncommitted work. **Checkpoints** reduce how much of the log must be read. Backups (`mysqldump`) plus the binary log allow point-in-time recovery.

## 8. Stored programs: when to use which

| | Function | Procedure | Trigger |
|---|---|---|---|
| Called by | inside SELECT | `CALL` | automatically |
| Returns | exactly one value | 0 or more results, OUT params | nothing |
| Example | `fn_avg_rating(2)` | `sp_complete_exchange(2)` | `trg_review_after_insert` |

**Cursor:** reads a query result one row at a time (`sp_award_badges`). Always: DECLARE, OPEN, FETCH in a loop, CLOSE, and a `NOT FOUND` handler so the loop ends.

## 9. Likely viva questions (short answers)

1. **Why a separate `student_skills` table?** Student-Skill is many-to-many; a link table avoids repeating groups (1NF) and partial dependencies (2NF).
2. **Primary key vs unique key?** One PK per table, never NULL. Many unique keys allowed (`email`, `roll_number`).
3. **What does ON DELETE CASCADE do?** Deleting a student also deletes their skills, messages and notifications automatically.
4. **INNER vs LEFT JOIN?** INNER keeps only matches; LEFT keeps all left rows (Q14 lists students even with zero reviews).
5. **WHERE vs HAVING?** WHERE filters rows before grouping; HAVING filters groups after aggregate (Q10).
6. **Correlated subquery?** Inner query uses a column of the outer query and runs once per outer row (Q24, Q25).
7. **Why is the schema in BCNF?** Every determinant is a key (Section 4).
8. **View vs table?** A view stores a query, not data. It hides complexity and adds security.
9. **Why a trigger for ratings?** So `avg_rating` is always right whatever application writes to the table.
10. **How do you stop two users editing the same row?** Transaction + `FOR UPDATE` row lock.
11. **MINUS in MySQL?** Not available; use `EXCEPT` (8.0.31+) or `NOT IN` / `NOT EXISTS`.
12. **What happens if the server crashes mid-transaction?** Uncommitted changes are undone using the undo log; committed ones are redone from the redo log.
