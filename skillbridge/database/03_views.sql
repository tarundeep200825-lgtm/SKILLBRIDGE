-- =====================================================================
--  SkillBridge  |  FILE 3: VIEWS     Syllabus: Lecture 14, Lab 7
--  A view is a saved SELECT. The app can query it like a normal table.
-- =====================================================================
USE skillbridge;

-- Profile card: student + how many skills they teach / want to learn
CREATE OR REPLACE VIEW v_student_profile AS
SELECT  s.student_id, s.name, s.branch, s.semester, s.avg_rating,
        s.courses_taught, s.courses_learned,
        SUM(ss.role = 'teach') AS skills_teaching,
        SUM(ss.role = 'learn') AS skills_learning
FROM    students s
LEFT JOIN student_skills ss ON ss.student_id = s.student_id
GROUP BY s.student_id, s.name, s.branch, s.semester,
         s.avg_rating, s.courses_taught, s.courses_learned;

-- Browse Skills page: every skill that somebody teaches, with the teacher
CREATE OR REPLACE VIEW v_browse_skills AS
SELECT  sk.skill_id, sk.skill_name, sk.category, ss.level,
        st.student_id AS teacher_id, st.name AS teacher_name, ss.added_on
FROM    student_skills ss
JOIN    skills   sk ON sk.skill_id   = ss.skill_id
JOIN    students st ON st.student_id = ss.student_id
WHERE   ss.role = 'teach' AND st.status = 'active';

-- Leaderboard: best teachers first
CREATE OR REPLACE VIEW v_top_teachers AS
SELECT  student_id, name, avg_rating, courses_taught
FROM    students
WHERE   courses_taught > 0
ORDER BY avg_rating DESC, courses_taught DESC;

-- Admin dashboard numbers in one row
CREATE OR REPLACE VIEW v_admin_stats AS
SELECT  (SELECT COUNT(*) FROM students)                                   AS total_users,
        (SELECT COUNT(*) FROM exchange_requests WHERE status='accepted')  AS active_exchanges,
        (SELECT COUNT(*) FROM exchange_requests WHERE status='completed') AS completed_exchanges,
        (SELECT COUNT(*) FROM reports WHERE status='open')                AS open_reports;

-- Incoming requests with readable names (what the Exchanges > Incoming tab shows)
CREATE OR REPLACE VIEW v_incoming_requests AS
SELECT  e.exchange_id, e.teacher_id, r.name AS requester_name,
        sk.skill_name AS wants_to_learn, off.skill_name AS offers_in_return,
        e.message, e.created_at
FROM    exchange_requests e
JOIN    students r   ON r.student_id  = e.requester_id
JOIN    skills   sk  ON sk.skill_id   = e.skill_id
JOIN    skills   off ON off.skill_id  = e.offered_skill_id
WHERE   e.status = 'pending';

-- A simple updatable view (single table): operations on views, Lecture 14
CREATE OR REPLACE VIEW v_open_reports AS
SELECT report_id, reporter_id, reported_id, reason, status
FROM   reports
WHERE  status = 'open'
WITH CHECK OPTION;
