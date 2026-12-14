-- =====================================================================
--  SkillBridge  |  FILE 6: STORED PROGRAM DEMO, TRANSACTIONS, DCL
--  Syllabus: Lectures 13, 23-30, Labs 8-12
--  NOTE: the CALL demos in PART 1 really change data (the procedures
--  COMMIT). To start fresh again, re-run 01_schema.sql to 04_programs.sql.
-- =====================================================================
USE skillbridge;

-- =====================================================================
-- PART 1: CALLING PROCEDURES, FUNCTIONS AND SEEING TRIGGERS WORK
-- =====================================================================

-- Friend request (IF / ELSEIF + OUT parameter)
CALL sp_send_friend_request(1, 13, @result);   SELECT @result AS result;  -- Request already sent
CALL sp_send_friend_request(1, 1,  @result);   SELECT @result AS result;  -- cannot add yourself
CALL sp_send_friend_request(1, 6,  @result);   SELECT @result AS result;  -- Request sent

-- Accept request 5 (Priya -> Aditi): inside it a transaction inserts into friends
CALL sp_respond_friend_request(5, 'accept');
SELECT * FROM friends WHERE 1 IN (student_id, friend_id) ORDER BY since;

-- New exchange request: trigger trg_exchange_after_insert notifies the teacher
CALL sp_request_exchange(1, 7, 9, 1, 'Teach me Java, I teach React');
SELECT message FROM notifications WHERE student_id = 7 ORDER BY notification_id DESC LIMIT 1;

-- Complete exchange 2 (Aditi learns Node from Rohan): trigger updates counters
SELECT name, courses_taught, courses_learned FROM students WHERE student_id IN (1, 2);
CALL sp_complete_exchange(2);
SELECT name, courses_taught, courses_learned FROM students WHERE student_id IN (1, 2);

-- Review: trigger recalculates Rohan's average rating
SELECT name, avg_rating FROM students WHERE student_id = 2;
CALL sp_submit_review(2, 1, 5, 'Rohan explained Node.js very well');
SELECT name, avg_rating FROM students WHERE student_id = 2;

-- CURSOR procedure: awards badges to everyone who qualifies
CALL sp_award_badges(@new_badges);
SELECT @new_badges AS badges_awarded;

-- Loop demo (WHILE, REPEAT, LOOP/ITERATE/LEAVE)
CALL sp_control_flow_demo(6);

-- Triggers that BLOCK bad data (each of these raises an error on purpose):
-- CALL sp_request_exchange(1, 7, 1, 1, 'x');          -- 7 does not teach React
-- INSERT INTO messages (sender_id, receiver_id, body) VALUES (1, 10, 'hi');  -- not friends
-- INSERT INTO students (name, roll_number, email, password_hash, branch, semester)
--   VALUES ('Bad', 'X1', 'not-an-email', 'h', 'CSE', 1);                     -- invalid email
-- INSERT INTO reviews (exchange_id, reviewer_id, reviewee_id, rating) VALUES (1, 5, 1, 9);  -- CHECK fails

-- Delete trigger: admin removes a user, the log table remembers it
DELETE FROM students WHERE student_id = 10;
SELECT * FROM activity_log;

-- =====================================================================
-- PART 2: TRANSACTIONS AND ACID  (Lectures 26-28)
--   A tomic    - all steps happen or none
--   C onsistent- constraints always hold
--   I solated  - parallel users do not disturb each other
--   D urable   - after COMMIT data survives a crash
-- =====================================================================

-- 2.1 COMMIT: both updates are saved together
START TRANSACTION;
UPDATE students SET courses_taught  = courses_taught  + 1 WHERE student_id = 3;
UPDATE students SET courses_learned = courses_learned + 1 WHERE student_id = 6;
COMMIT;

-- 2.2 ROLLBACK: undo everything since START TRANSACTION
START TRANSACTION;
UPDATE students SET avg_rating = 0 WHERE branch = 'Computer Science';
SELECT name, avg_rating FROM students WHERE branch = 'Computer Science';  -- all zero here
ROLLBACK;
SELECT name, avg_rating FROM students WHERE branch = 'Computer Science';  -- back to normal

-- 2.3 SAVEPOINT: undo only a part
START TRANSACTION;
UPDATE students SET semester = semester + 1 WHERE student_id = 1;
SAVEPOINT after_first_update;
UPDATE students SET semester = semester + 1 WHERE student_id = 2;
ROLLBACK TO after_first_update;       -- undoes only student 2's update
COMMIT;                                -- student 1's update is saved
UPDATE students SET semester = semester - 1 WHERE student_id = 1;   -- put it back

-- 2.4 Atomicity example: a transfer of "teaching credit" that fails half way
--     (the second statement breaks a CHECK, so ROLLBACK keeps data consistent)
START TRANSACTION;
UPDATE students SET courses_taught = courses_taught + 1 WHERE student_id = 4;
-- UPDATE students SET avg_rating = 9 WHERE student_id = 4;   -- would fail: chk_rating
ROLLBACK;

-- =====================================================================
-- PART 3: CONCURRENCY PROBLEMS AND LOCKS  (Lectures 27-29)
-- Open TWO query tabs in MySQL Workbench (Session A and Session B).
-- =====================================================================
-- Dirty read / non-repeatable read / phantom read are controlled by the
-- ISOLATION LEVEL:
SELECT @@transaction_isolation;                 -- MySQL 8 default: REPEATABLE READ (MariaDB name: @@tx_isolation)
-- SET SESSION TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;  -- allows dirty reads
-- SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
-- SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;
-- SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;      -- safest, slowest

-- LOST UPDATE / LOCKING demo:
--  Session A:  START TRANSACTION;
--              SELECT avg_rating FROM students WHERE student_id = 1 FOR UPDATE;  -- row locked
--  Session B:  START TRANSACTION;
--              UPDATE students SET avg_rating = 3 WHERE student_id = 1;          -- WAITS...
--  Session A:  COMMIT;     -- now Session B continues

-- DEADLOCK demo (two sessions wait for each other):
--  Session A: START TRANSACTION; UPDATE students SET semester = 5 WHERE student_id = 1;
--  Session B: START TRANSACTION; UPDATE students SET semester = 5 WHERE student_id = 2;
--  Session A: UPDATE students SET semester = 5 WHERE student_id = 2;   -- waits for B
--  Session B: UPDATE students SET semester = 5 WHERE student_id = 1;   -- DEADLOCK!
--  MySQL detects it and rolls one session back with ERROR 1213.
--  Fix: always update rows in the SAME order (lowest id first).
SHOW ENGINE INNODB STATUS;     -- shows the latest deadlock

-- =====================================================================
-- PART 4: DCL - GRANT and REVOKE  (Lecture 13: security)
-- =====================================================================
CREATE USER IF NOT EXISTS 'sb_student'@'localhost' IDENTIFIED BY 'Student@123';
CREATE USER IF NOT EXISTS 'sb_admin'@'localhost'   IDENTIFIED BY 'Admin@123';

-- A normal app user can read and write only the tables the app needs
GRANT SELECT, INSERT, UPDATE ON skillbridge.students       TO 'sb_student'@'localhost';
GRANT SELECT, INSERT, UPDATE ON skillbridge.messages       TO 'sb_student'@'localhost';
GRANT SELECT ON skillbridge.v_browse_skills                TO 'sb_student'@'localhost';
GRANT EXECUTE ON PROCEDURE skillbridge.sp_send_friend_request TO 'sb_student'@'localhost';

-- Admin gets everything on this database
GRANT ALL PRIVILEGES ON skillbridge.* TO 'sb_admin'@'localhost';

SHOW GRANTS FOR 'sb_student'@'localhost';

-- Take a permission away again
REVOKE UPDATE ON skillbridge.students FROM 'sb_student'@'localhost';
SHOW GRANTS FOR 'sb_student'@'localhost';

DROP USER 'sb_student'@'localhost';
DROP USER 'sb_admin'@'localhost';

-- =====================================================================
-- PART 5: BACKUP AND RECOVERY  (Lecture 30)
-- Run these in a terminal (not in Workbench):
--   Backup :  mysqldump -u root -p skillbridge > skillbridge_backup.sql
--   Restore:  mysql -u root -p skillbridge < skillbridge_backup.sql
-- Recovery ideas: transaction log (redo/undo), checkpoints, backups plus
-- the binary log for point-in-time recovery. See docs/DBMS_NOTES.md.
-- =====================================================================
