# SkillBridge Database (DBMS Mini Project)

MySQL 8 (works in MySQL Workbench). 14 tables, 6 views, 4 functions, 7 procedures, 6 triggers, 6 indexes.

## How to run (MySQL Workbench)
Open each file with **File > Open SQL Script** and press the lightning button (Execute All), in this order:

| # | File | What it has |
|---|---|---|
| 1 | `01_schema.sql` | Creates the database, tables, constraints, indexes, ALTER examples |
| 2 | `02_sample_data.sql` | Test data: 15 students, 24 skills, exchanges, reviews, messages... |
| 3 | `03_views.sql` | Views |
| 4 | `04_programs.sql` | Functions, procedures (IF, loops, cursor), triggers |
| 5 | `05_queries.sql` | 32 labelled queries: DML, DQL, GROUP BY/HAVING, all joins, subqueries, set operations |
| 6 | `06_transactions_dcl.sql` | Procedure demos, COMMIT/ROLLBACK/SAVEPOINT, locks, deadlock steps, GRANT/REVOKE |

Terminal alternative: `mysql -u root -p < 01_schema.sql` (repeat for each file).
File 6 changes data. Run files 1 to 4 again to reset.

Other deliverables: `ERDiagram.png`, `../docs/DATA_DICTIONARY.md` (and `.pdf`), `../docs/DBMS_NOTES.md` (theory, normalization, viva Q&A).

The SQL was executed and checked on a MySQL-compatible server (MariaDB 10.11). Two lines are written for MySQL 8 and differ slightly in MariaDB: `@@transaction_isolation` (MariaDB: `@@tx_isolation`).
