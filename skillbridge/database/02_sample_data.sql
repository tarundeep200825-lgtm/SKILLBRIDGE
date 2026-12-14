-- =====================================================================
--  SkillBridge  |  FILE 2: SAMPLE DATA (DML: INSERT)   Syllabus: Lab 3
--  password_hash is a dummy value here; the real app stores a bcrypt hash.
-- =====================================================================
USE skillbridge;

INSERT INTO students (student_id, name, roll_number, email, password_hash, branch, semester, about_me, avg_rating, courses_taught, courses_learned) VALUES
(1, 'Aditi Sharma', 'CS21B045', 'aditi.sharma@college.edu', 'bcrypt_hash_demo', 'Computer Science', 5, 'Frontend enthusiast, learning backend development.', 4.50, 3, 2),
(2, 'Rohan Verma', 'IT21B012', 'rohan.verma@college.edu', 'bcrypt_hash_demo', 'Information Technology', 6, 'Backend developer who loves Node.js.', 4.70, 5, 1),
(3, 'Simran Kaur', 'CS22B101', 'simran.kaur@college.edu', 'bcrypt_hash_demo', 'Computer Science', 4, 'Database lover and note-taker.', 4.20, 2, 2),
(4, 'Karan Mehta', 'EC21B077', 'karan.mehta@college.edu', 'bcrypt_hash_demo', 'Electronics', 5, 'Python and machine learning.', 4.90, 4, 1),
(5, 'Priya Nair', 'CS23B054', 'priya.nair@college.edu', 'bcrypt_hash_demo', 'Computer Science', 3, 'UI/UX designer in the making.', 4.40, 2, 1),
(6, 'Arjun Rao', 'ME22B033', 'arjun.rao@college.edu', 'bcrypt_hash_demo', 'Mechanical', 4, 'CAD and guitar.', 4.00, 1, 0),
(7, 'Neha Gupta', 'IT20B066', 'neha.gupta@college.edu', 'bcrypt_hash_demo', 'Information Technology', 6, 'Java and Spring Boot.', 4.60, 3, 1),
(8, 'Vikram Singh', 'CS19B021', 'vikram.singh@college.edu', 'bcrypt_hash_demo', 'Computer Science', 7, 'DevOps and NoSQL.', 4.30, 2, 0),
(9, 'Ananya Iyer', 'EC24B009', 'ananya.iyer@college.edu', 'bcrypt_hash_demo', 'Electronics', 2, 'Languages and public speaking.', 4.80, 2, 1),
(10, 'Manav Joshi', 'CE21B040', 'manav.joshi@college.edu', 'bcrypt_hash_demo', 'Civil', 5, 'Excel and data dashboards.', 3.90, 1, 0),
(11, 'Ishita Bansal', 'CS23B088', 'ishita.bansal@college.edu', 'bcrypt_hash_demo', 'Computer Science', 3, 'HTML, CSS and Tailwind.', 4.50, 2, 1),
(12, 'Dev Malhotra', 'IT18B005', 'dev.malhotra@college.edu', 'bcrypt_hash_demo', 'Information Technology', 8, 'Competitive programmer.', 4.90, 6, 0),
(13, 'Sneha Pillai', 'CS20B072', 'sneha.pillai@college.edu', 'bcrypt_hash_demo', 'Computer Science', 6, 'Data analysis with Pandas.', 4.10, 1, 2),
(14, 'Yash Thakur', 'EC22B058', 'yash.thakur@college.edu', 'bcrypt_hash_demo', 'Electronics', 4, 'Arduino and piano.', 4.20, 1, 1),
(15, 'Tanvi Kapoor', 'CS21B099', 'tanvi.kapoor@college.edu', 'bcrypt_hash_demo', 'Computer Science', 5, 'Git, Linux and open source.', 4.60, 2, 1);

INSERT INTO skills (skill_id, skill_name, category) VALUES
(1, 'React.js', 'Frontend'),
(2, 'Node.js', 'Backend'),
(3, 'MySQL', 'Database'),
(4, 'Python', 'Programming'),
(5, 'Machine Learning', 'Data Science'),
(6, 'Figma', 'Design'),
(7, 'Photoshop', 'Design'),
(8, 'Guitar', 'Music'),
(9, 'Java', 'Programming'),
(10, 'Spring Boot', 'Backend'),
(11, 'MongoDB', 'Database'),
(12, 'Spanish', 'Language'),
(13, 'Power BI', 'Data Science'),
(14, 'HTML & CSS', 'Frontend'),
(15, 'Tailwind CSS', 'Frontend'),
(16, 'C++', 'Programming'),
(17, 'Pandas', 'Data Science'),
(18, 'Piano', 'Music'),
(19, 'Git & GitHub', 'Programming'),
(20, 'Public Speaking', 'Language'),
(21, 'UI Design', 'Design'),
(22, 'JavaScript', 'Programming'),
(23, 'Express.js', 'Backend'),
(24, 'Data Structures', 'Programming');

INSERT INTO student_skills (student_id, skill_id, role, level) VALUES
(1, 1, 'teach', 'Advanced'),
(1, 21, 'teach', 'Intermediate'),
(1, 22, 'teach', 'Advanced'),
(1, 2, 'learn', 'Beginner'),
(1, 3, 'learn', 'Beginner'),
(1, 5, 'learn', 'Beginner'),
(2, 1, 'teach', 'Intermediate'),
(2, 2, 'teach', 'Intermediate'),
(2, 23, 'teach', 'Intermediate'),
(2, 3, 'learn', 'Beginner'),
(3, 3, 'teach', 'Advanced'),
(3, 24, 'teach', 'Intermediate'),
(3, 1, 'learn', 'Beginner'),
(4, 4, 'teach', 'Advanced'),
(4, 5, 'teach', 'Intermediate'),
(4, 3, 'learn', 'Beginner'),
(5, 6, 'teach', 'Intermediate'),
(5, 7, 'teach', 'Beginner'),
(5, 1, 'learn', 'Beginner'),
(5, 22, 'learn', 'Beginner'),
(6, 8, 'teach', 'Beginner'),
(6, 4, 'learn', 'Beginner'),
(7, 9, 'teach', 'Advanced'),
(7, 10, 'teach', 'Intermediate'),
(7, 21, 'learn', 'Beginner'),
(8, 11, 'teach', 'Intermediate'),
(8, 19, 'learn', 'Beginner'),
(9, 12, 'teach', 'Beginner'),
(9, 20, 'teach', 'Intermediate'),
(9, 4, 'learn', 'Beginner'),
(10, 13, 'teach', 'Beginner'),
(10, 3, 'learn', 'Beginner'),
(11, 14, 'teach', 'Beginner'),
(11, 15, 'teach', 'Intermediate'),
(11, 6, 'learn', 'Beginner'),
(12, 16, 'teach', 'Advanced'),
(12, 22, 'learn', 'Intermediate'),
(13, 17, 'teach', 'Intermediate'),
(13, 1, 'learn', 'Beginner'),
(13, 4, 'learn', 'Intermediate'),
(14, 18, 'teach', 'Beginner'),
(14, 8, 'learn', 'Beginner'),
(15, 19, 'teach', 'Beginner'),
(15, 2, 'learn', 'Beginner');

INSERT INTO friend_requests (sender_id, receiver_id, status) VALUES
(2, 1, 'accepted'), (3, 1, 'accepted'), (4, 1, 'accepted'), (11, 1, 'accepted'),
(5, 1, 'pending'), (12, 1, 'pending'),
(1, 13, 'pending'), (1, 8, 'rejected'), (1, 15, 'cancelled'),
(7, 2, 'accepted'), (9, 4, 'accepted'), (14, 12, 'pending');

-- friends: the smaller id is always stored first (see CHECK in the schema)
INSERT INTO friends (student_id, friend_id, since) VALUES
(1, 2, '2026-08-10'), (1, 3, '2026-08-12'), (1, 4, '2026-09-01'), (1, 11, '2026-09-15'),
(2, 7, '2026-08-20'), (4, 9, '2026-09-05');

INSERT INTO messages (sender_id, receiver_id, body, sent_at, is_seen) VALUES
(2, 1, 'Hey! Free this weekend for the Node session?', '2026-12-01 10:02:00', TRUE),
(1, 2, 'Yes, Saturday works for me', '2026-12-01 10:05:00', TRUE),
(2, 1, 'Sure, let us do Saturday 5 PM', '2026-12-01 10:06:00', FALSE),
(1, 3, 'Sent you the MySQL joins notes', '2026-11-30 18:00:00', TRUE),
(3, 1, 'Thanks for the MySQL notes!', '2026-11-30 18:20:00', TRUE),
(4, 1, 'Great session on Python today', '2026-11-28 20:00:00', TRUE),
(1, 4, 'Glad it helped!', '2026-11-28 20:05:00', TRUE),
(4, 1, 'Can we revise pandas next week?', '2026-11-28 20:10:00', TRUE),
(11, 1, 'I will share the Figma file tonight', '2026-11-27 17:00:00', TRUE);

INSERT INTO exchange_requests (exchange_id, requester_id, teacher_id, skill_id, offered_skill_id, message, status, created_at, completed_at) VALUES
(1, 5, 1, 1, 6, 'I want to build my portfolio in React.', 'pending', '2026-12-02 09:00:00', NULL),
(2, 1, 2, 2, 1, 'Teach me Node.js, I will teach React.', 'accepted', '2026-11-20 11:00:00', NULL),
(3, 1, 4, 4, 22, 'Need Python basics.', 'completed', '2026-10-05 12:00:00', '2026-10-25 12:00:00'),
(4, 12, 1, 22, 16, 'Need help with async/await.', 'pending', '2026-12-03 15:00:00', NULL),
(5, 7, 1, 21, 9, 'Can you teach me basic layouts?', 'pending', '2026-12-04 10:30:00', NULL),
(6, 11, 5, 6, 14, 'Teach me Figma and I will teach HTML.', 'accepted', '2026-11-25 14:00:00', NULL),
(7, 1, 3, 3, 1, 'Teach me MySQL please.', 'completed', '2026-09-10 10:00:00', '2026-09-30 10:00:00'),
(8, 3, 1, 1, 3, 'React for MySQL?', 'completed', '2026-08-15 10:00:00', '2026-08-30 10:00:00'),
(9, 1, 13, 17, 1, 'Would love to learn Pandas basics.', 'pending', '2026-12-05 08:00:00', NULL),
(10, 9, 4, 4, 20, 'Python for public speaking tips?', 'completed', '2026-10-10 10:00:00', '2026-10-28 10:00:00'),
(11, 13, 2, 2, 17, 'Node for Pandas?', 'rejected', '2026-11-01 10:00:00', NULL),
(12, 6, 4, 4, 8, 'Python for guitar lessons?', 'cancelled', '2026-11-05 10:00:00', NULL);

INSERT INTO reviews (exchange_id, reviewer_id, reviewee_id, rating, comment) VALUES
(3, 1, 4, 5, 'Karan explains Python really well.'),
(3, 4, 1, 5, 'Fast learner, great student.'),
(7, 1, 3, 4, 'Very clear MySQL joins session.'),
(7, 3, 1, 5, 'Aditi picked things up quickly.'),
(8, 3, 1, 5, 'Explained React hooks really clearly. Great mentor!'),
(10, 9, 4, 5, 'Patient and well prepared.'),
(10, 4, 9, 4, 'Good communication skills.');

INSERT INTO notifications (student_id, message, is_read) VALUES
(1, 'Priya Nair sent you a friend request', FALSE),
(1, 'Simran Kaur accepted your exchange request', FALSE),
(1, 'Priya Nair wants to learn React.js from you', FALSE),
(1, 'You received a new review from Karan Mehta', TRUE),
(1, 'Rohan Verma sent you a message', TRUE),
(1, 'You earned the badge Fast Responder', TRUE),
(1, 'Dev Malhotra wants to learn JavaScript from you', FALSE),
(2, 'Aditi Sharma accepted your friend request', TRUE),
(4, 'You received a new review from Aditi Sharma', FALSE);

INSERT INTO badges (badge_id, badge_name, description) VALUES
(1, 'First Exchange Completed', 'Completed your first skill exchange'),
(2, '5-Star Mentor', 'Average rating of 4.5 or more as a teacher'),
(3, 'Fast Responder', 'Replied to an exchange request within a day'),
(4, 'Community Helper', 'Taught 3 or more skills');

INSERT INTO student_badges (student_id, badge_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (2, 2), (4, 1), (4, 2), (3, 1), (12, 4);

INSERT INTO admins (name, email, password_hash) VALUES
('Super Admin', 'admin@skillbridge.edu', 'bcrypt_hash_demo');

INSERT INTO reports (reporter_id, reported_id, reason, status) VALUES
(3, 10, 'Did not show up for the agreed session', 'open'),
(2, 5, 'Inappropriate language in chat', 'open'),
(7, 6, 'Fake skill level on profile', 'open'),
(4, 8, 'Spam messages', 'resolved');
