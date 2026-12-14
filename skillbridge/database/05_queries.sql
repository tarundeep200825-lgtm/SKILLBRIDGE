-- =====================================================================
--  SkillBridge  |  FILE 5: QUERIES (DML, DQL, joins, subqueries, sets)
--  Syllabus: Lectures 7-13, Labs 3-6.  Every query is explained above it
--  and uses the SkillBridge data, so you can run them one by one.
-- =====================================================================
USE skillbridge;

-- =====================================================================
-- PART 1: DML  (Lab 3)   INSERT / UPDATE / DELETE
-- Each demo runs inside a transaction and is rolled back at the end,
-- so the sample data stays as it was.
-- =====================================================================
START TRANSACTION;

INSERT INTO students (name, roll_number, email, password_hash, branch, semester, about_me)
VALUES ('Test Student', 'CS24B999', 'test.student@college.edu', 'bcrypt_hash_demo', 'Computer Science', 1, 'Just testing');

UPDATE students SET about_me = 'Updated bio', semester = 2 WHERE roll_number = 'CS24B999';

SELECT student_id, name, semester, about_me FROM students WHERE roll_number = 'CS24B999';

DELETE FROM students WHERE roll_number = 'CS24B999';

ROLLBACK;

-- =====================================================================
-- PART 2: DQL  (Lab 4)   SELECT, WHERE, ORDER BY, LIMIT, LIKE, IN, BETWEEN
-- =====================================================================

-- Q1. All students of Computer Science, best rated first
SELECT name, semester, avg_rating
FROM   students
WHERE  branch = 'Computer Science'
ORDER BY avg_rating DESC;

-- Q2. Students whose name starts with a letter between A and K (LIKE)
SELECT name FROM students WHERE name LIKE 'A%' OR name LIKE 'D%' OR name LIKE 'I%';

-- Q3. Students in semester 4 to 6 (BETWEEN) and rating above 4.3
SELECT name, semester, avg_rating
FROM   students
WHERE  semester BETWEEN 4 AND 6 AND avg_rating > 4.3;

-- Q4. Skills in selected categories (IN)
SELECT skill_name, category FROM skills WHERE category IN ('Design', 'Music');

-- Q5. Top 3 teachers (LIMIT)
SELECT * FROM v_top_teachers LIMIT 3;

-- Q6. Notifications that are still unread for Aditi (student 1)
SELECT message, created_at FROM notifications WHERE student_id = 1 AND is_read = FALSE;

-- Q7. Students who have not written an "about me" (IS NULL) / DISTINCT branches
SELECT DISTINCT branch FROM students ORDER BY branch;

-- =====================================================================
-- PART 3: AGGREGATES, GROUP BY, HAVING  (Lab 4/5, Lecture 10)
-- =====================================================================

-- Q8. How many students in each branch
SELECT branch, COUNT(*) AS total_students
FROM   students
GROUP BY branch
ORDER BY total_students DESC;

-- Q9. Average / highest / lowest rating of all students
SELECT ROUND(AVG(avg_rating), 2) AS average, MAX(avg_rating) AS highest, MIN(avg_rating) AS lowest
FROM   students;

-- Q10. Branches that have more than 2 students (HAVING filters groups)
SELECT branch, COUNT(*) AS total_students, ROUND(AVG(avg_rating), 2) AS branch_rating
FROM   students
GROUP BY branch
HAVING COUNT(*) > 2;

-- Q11. Number of skills taught per category
SELECT sk.category, COUNT(*) AS teachers
FROM   student_skills ss
JOIN   skills sk ON sk.skill_id = ss.skill_id
WHERE  ss.role = 'teach'
GROUP BY sk.category
ORDER BY teachers DESC;

-- Q12. Total exchanges per status
SELECT status, COUNT(*) AS total FROM exchange_requests GROUP BY status;

-- =====================================================================
-- PART 4: JOINS  (Lab 6, Lecture 11)
-- =====================================================================

-- Q13. INNER JOIN: who teaches which skill
SELECT s.name AS teacher, sk.skill_name, ss.level
FROM   student_skills ss
INNER JOIN students s  ON s.student_id = ss.student_id
INNER JOIN skills   sk ON sk.skill_id  = ss.skill_id
WHERE  ss.role = 'teach'
ORDER BY sk.skill_name;

-- Q14. LEFT JOIN: ALL students, even those who never wrote a review
SELECT s.name, COUNT(r.review_id) AS reviews_given
FROM   students s
LEFT JOIN reviews r ON r.reviewer_id = s.student_id
GROUP BY s.student_id, s.name
ORDER BY reviews_given DESC, s.name;

-- Q15. RIGHT JOIN: ALL skills, even those nobody teaches
SELECT sk.skill_name, COUNT(ss.id) AS teachers
FROM   student_skills ss
RIGHT JOIN skills sk ON sk.skill_id = ss.skill_id AND ss.role = 'teach'
GROUP BY sk.skill_id, sk.skill_name
ORDER BY teachers, sk.skill_name;

-- Q16. FULL OUTER JOIN (MySQL has none, so LEFT JOIN UNION RIGHT JOIN)
SELECT s.name, f.friend_id
FROM   students s LEFT JOIN friends f ON f.student_id = s.student_id
UNION
SELECT s.name, f.friend_id
FROM   students s RIGHT JOIN friends f ON f.student_id = s.student_id;

-- Q17. SELF JOIN: pairs of students from the same branch
SELECT a.name AS student_1, b.name AS student_2, a.branch
FROM   students a
JOIN   students b ON a.branch = b.branch AND a.student_id < b.student_id
ORDER BY a.branch;

-- Q18. Join of 4 tables: exchange list with readable names
SELECT e.exchange_id, r.name AS learner, t.name AS teacher,
       sk.skill_name AS skill_learned, off.skill_name AS skill_offered, e.status
FROM   exchange_requests e
JOIN   students r   ON r.student_id = e.requester_id
JOIN   students t   ON t.student_id = e.teacher_id
JOIN   skills   sk  ON sk.skill_id  = e.skill_id
JOIN   skills   off ON off.skill_id = e.offered_skill_id
ORDER BY e.exchange_id;

-- Q19. CROSS JOIN idea: every level with every category (small example)
SELECT c.category, l.level
FROM  (SELECT 'Frontend' AS category UNION SELECT 'Backend') c
CROSS JOIN (SELECT 'Beginner' AS level UNION SELECT 'Advanced') l;

-- Q20. Friends of Aditi with names (friends table stores each pair once)
SELECT s.name AS friend
FROM   friends f
JOIN   students s ON s.student_id = IF(f.student_id = 1, f.friend_id, f.student_id)
WHERE  f.student_id = 1 OR f.friend_id = 1;

-- =====================================================================
-- PART 5: NESTED, CORRELATED SUBQUERIES  (Lab 5, Lecture 12)
-- =====================================================================

-- Q21. Students rated higher than the overall average (subquery in WHERE)
SELECT name, avg_rating
FROM   students
WHERE  avg_rating > (SELECT AVG(avg_rating) FROM students)
ORDER BY avg_rating DESC;

-- Q22. Skills that somebody teaches (IN) ...
SELECT skill_name FROM skills
WHERE  skill_id IN (SELECT skill_id FROM student_skills WHERE role = 'teach');

-- Q23. ... and skills that NOBODY teaches (NOT EXISTS)
SELECT skill_name FROM skills sk
WHERE NOT EXISTS (SELECT 1 FROM student_skills ss
                  WHERE ss.skill_id = sk.skill_id AND ss.role = 'teach');

-- Q24. CORRELATED: each student with the number of skills they teach
--      (the inner query runs once per outer row)
SELECT s.name,
       (SELECT COUNT(*) FROM student_skills ss
        WHERE ss.student_id = s.student_id AND ss.role = 'teach') AS skills_taught
FROM   students s
ORDER BY skills_taught DESC;

-- Q25. CORRELATED: students rated above the average of their OWN branch
SELECT s.name, s.branch, s.avg_rating
FROM   students s
WHERE  s.avg_rating > (SELECT AVG(x.avg_rating) FROM students x WHERE x.branch = s.branch);

-- Q26. Teacher with the highest rating (subquery with MAX)
SELECT name, avg_rating FROM students
WHERE  avg_rating = (SELECT MAX(avg_rating) FROM students);

-- Q27. Students who have BOTH taught and learned (ALL / ANY style)
SELECT name FROM students WHERE courses_taught > 0 AND courses_learned > 0
  AND student_id IN (SELECT requester_id FROM exchange_requests WHERE status = 'completed');

-- Q28. Subquery in FROM (derived table): average completed per branch
SELECT branch, ROUND(AVG(total), 1) AS avg_courses_taught
FROM  (SELECT branch, courses_taught AS total FROM students) t
GROUP BY branch;

-- =====================================================================
-- PART 6: SET OPERATIONS  (Lecture 13)
-- =====================================================================

-- Q29. UNION: names of everyone who sent OR received a friend request
SELECT sender_id AS student_id FROM friend_requests
UNION
SELECT receiver_id FROM friend_requests;

-- Q30. INTERSECT: students who both TEACH and LEARN something
SELECT student_id FROM student_skills WHERE role = 'teach'
INTERSECT
SELECT student_id FROM student_skills WHERE role = 'learn';

-- Q31. MINUS (called EXCEPT in MySQL 8.0.31+/MariaDB): teach but never learn
SELECT student_id FROM student_skills WHERE role = 'teach'
EXCEPT
SELECT student_id FROM student_skills WHERE role = 'learn';

-- Q32. Same as Q31 for older MySQL that has no EXCEPT: use NOT IN
SELECT DISTINCT student_id FROM student_skills
WHERE  role = 'teach'
  AND  student_id NOT IN (SELECT student_id FROM student_skills WHERE role = 'learn');

-- =====================================================================
-- PART 7: USING VIEWS  (Lecture 14, Lab 7)
-- =====================================================================
SELECT * FROM v_browse_skills WHERE category = 'Frontend' ORDER BY skill_name;
SELECT * FROM v_student_profile ORDER BY avg_rating DESC LIMIT 5;
SELECT * FROM v_admin_stats;
SELECT * FROM v_incoming_requests WHERE teacher_id = 1;

-- =====================================================================
-- PART 8: FUNCTIONS IN QUERIES, EXPLAIN (indexes)  (Lab 7, 10)
-- =====================================================================
SELECT name, avg_rating, fn_rating_label(avg_rating) AS label,
       fn_avg_rating(student_id) AS calculated_from_reviews
FROM   students ORDER BY avg_rating DESC LIMIT 5;

-- EXPLAIN shows if MySQL uses an index. Look at the "key" column.
EXPLAIN SELECT * FROM notifications WHERE student_id = 1 AND is_read = FALSE;
EXPLAIN SELECT * FROM students WHERE branch = 'Electronics';
