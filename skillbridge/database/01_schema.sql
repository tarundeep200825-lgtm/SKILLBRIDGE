-- =====================================================================
--  SkillBridge  |  DBMS Mini Project  |  FILE 1: SCHEMA (DDL)
--  Syllabus: Lab 1 (CREATE DATABASE / TABLE, ALTER, DROP)
--            Lab 2 (constraints: PK, FK, UNIQUE, NOT NULL, CHECK, DEFAULT)
--            Lab 7 (indexes)
--  Run order:  01_schema -> 02_sample_data -> 03_views -> 04_programs
--              (then 05_queries / 06_transactions_dcl for the demo)
-- =====================================================================

DROP DATABASE IF EXISTS skillbridge;
CREATE DATABASE skillbridge CHARACTER SET utf8mb4;
USE skillbridge;

-- ---------------------------------------------------------------------
-- 1. students  (one row per registered student)
-- ---------------------------------------------------------------------
CREATE TABLE students (
    student_id        INT           AUTO_INCREMENT PRIMARY KEY,
    name              VARCHAR(60)   NOT NULL,
    roll_number       VARCHAR(12)   NOT NULL UNIQUE,
    email             VARCHAR(100)  NOT NULL UNIQUE,
    password_hash     VARCHAR(100)  NOT NULL,
    branch            VARCHAR(50)   NOT NULL,
    semester          TINYINT       NOT NULL,
    about_me          VARCHAR(200),
    profile_picture   VARCHAR(255),
    avg_rating        DECIMAL(3,2)  NOT NULL DEFAULT 0.00,
    courses_taught    INT           NOT NULL DEFAULT 0,
    courses_learned   INT           NOT NULL DEFAULT 0,
    status            ENUM('active','suspended') NOT NULL DEFAULT 'active',
    created_at        TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_semester CHECK (semester BETWEEN 1 AND 8),
    CONSTRAINT chk_rating   CHECK (avg_rating BETWEEN 0 AND 5)
);

-- ---------------------------------------------------------------------
-- 2. skills  (master list of skills; a skill is stored only once)
-- ---------------------------------------------------------------------
CREATE TABLE skills (
    skill_id    INT          AUTO_INCREMENT PRIMARY KEY,
    skill_name  VARCHAR(50)  NOT NULL UNIQUE,
    category    ENUM('Frontend','Backend','Database','Programming',
                     'Design','Data Science','Language','Music') NOT NULL
);

-- ---------------------------------------------------------------------
-- 3. student_skills  (M:N link between students and skills)
--    role tells if the student TEACHES or wants to LEARN that skill
-- ---------------------------------------------------------------------
CREATE TABLE student_skills (
    id          INT  AUTO_INCREMENT PRIMARY KEY,
    student_id  INT  NOT NULL,
    skill_id    INT  NOT NULL,
    role        ENUM('teach','learn') NOT NULL,
    level       ENUM('Beginner','Intermediate','Advanced') NOT NULL DEFAULT 'Beginner',
    added_on    DATE NOT NULL DEFAULT (CURRENT_DATE),
    CONSTRAINT fk_ss_student FOREIGN KEY (student_id) REFERENCES students(student_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_ss_skill   FOREIGN KEY (skill_id)   REFERENCES skills(skill_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT uq_student_skill_role UNIQUE (student_id, skill_id, role)
);

-- ---------------------------------------------------------------------
-- 4. friend_requests  (pending / accepted / rejected / cancelled)
-- ---------------------------------------------------------------------
CREATE TABLE friend_requests (
    request_id   INT  AUTO_INCREMENT PRIMARY KEY,
    sender_id    INT  NOT NULL,
    receiver_id  INT  NOT NULL,
    status       ENUM('pending','accepted','rejected','cancelled') NOT NULL DEFAULT 'pending',
    created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_fr_sender   FOREIGN KEY (sender_id)   REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_fr_receiver FOREIGN KEY (receiver_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT chk_fr_not_self CHECK (sender_id <> receiver_id)
);

-- ---------------------------------------------------------------------
-- 5. friends  (each friendship stored ONCE, smaller id first)
-- ---------------------------------------------------------------------
CREATE TABLE friends (
    student_id  INT  NOT NULL,
    friend_id   INT  NOT NULL,
    since       DATE NOT NULL DEFAULT (CURRENT_DATE),
    PRIMARY KEY (student_id, friend_id),
    CONSTRAINT fk_f_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_f_friend  FOREIGN KEY (friend_id)  REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT chk_f_order CHECK (student_id < friend_id)
);

-- ---------------------------------------------------------------------
-- 6. messages  (chat)
-- ---------------------------------------------------------------------
CREATE TABLE messages (
    message_id   INT  AUTO_INCREMENT PRIMARY KEY,
    sender_id    INT  NOT NULL,
    receiver_id  INT  NOT NULL,
    body         VARCHAR(500) NOT NULL,
    sent_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_seen      BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_m_sender   FOREIGN KEY (sender_id)   REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_m_receiver FOREIGN KEY (receiver_id) REFERENCES students(student_id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- 7. exchange_requests
--    requester wants to LEARN skill_id from teacher and offers offered_skill_id
-- ---------------------------------------------------------------------
CREATE TABLE exchange_requests (
    exchange_id       INT  AUTO_INCREMENT PRIMARY KEY,
    requester_id      INT  NOT NULL,
    teacher_id        INT  NOT NULL,
    skill_id          INT  NOT NULL,
    offered_skill_id  INT  NOT NULL,
    message           VARCHAR(200),
    status            ENUM('pending','accepted','rejected','cancelled','completed')
                      NOT NULL DEFAULT 'pending',
    created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at      TIMESTAMP NULL,
    CONSTRAINT fk_e_requester FOREIGN KEY (requester_id)     REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_e_teacher   FOREIGN KEY (teacher_id)       REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_e_skill     FOREIGN KEY (skill_id)         REFERENCES skills(skill_id),
    CONSTRAINT fk_e_offered   FOREIGN KEY (offered_skill_id) REFERENCES skills(skill_id),
    CONSTRAINT chk_e_not_self CHECK (requester_id <> teacher_id)
);

-- ---------------------------------------------------------------------
-- 8. reviews  (one review per person per exchange)
-- ---------------------------------------------------------------------
CREATE TABLE reviews (
    review_id    INT  AUTO_INCREMENT PRIMARY KEY,
    exchange_id  INT  NOT NULL,
    reviewer_id  INT  NOT NULL,
    reviewee_id  INT  NOT NULL,
    rating       TINYINT NOT NULL,
    comment      VARCHAR(200),
    created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_r_exchange FOREIGN KEY (exchange_id) REFERENCES exchange_requests(exchange_id) ON DELETE CASCADE,
    CONSTRAINT fk_r_reviewer FOREIGN KEY (reviewer_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_r_reviewee FOREIGN KEY (reviewee_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT chk_rating_range CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT uq_one_review UNIQUE (exchange_id, reviewer_id)
);

-- ---------------------------------------------------------------------
-- 9. notifications
-- ---------------------------------------------------------------------
CREATE TABLE notifications (
    notification_id  INT  AUTO_INCREMENT PRIMARY KEY,
    student_id       INT  NOT NULL,
    message          VARCHAR(200) NOT NULL,
    is_read          BOOLEAN NOT NULL DEFAULT FALSE,
    created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_n_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- 10. badges + 11. student_badges (achievement badges)
-- ---------------------------------------------------------------------
CREATE TABLE badges (
    badge_id     INT AUTO_INCREMENT PRIMARY KEY,
    badge_name   VARCHAR(40)  NOT NULL UNIQUE,
    description  VARCHAR(100) NOT NULL
);

CREATE TABLE student_badges (
    student_id  INT  NOT NULL,
    badge_id    INT  NOT NULL,
    earned_on   DATE NOT NULL DEFAULT (CURRENT_DATE),
    PRIMARY KEY (student_id, badge_id),
    CONSTRAINT fk_sb_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_sb_badge   FOREIGN KEY (badge_id)   REFERENCES badges(badge_id)     ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- 12. admins   13. reports
-- ---------------------------------------------------------------------
CREATE TABLE admins (
    admin_id       INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(60)  NOT NULL,
    email          VARCHAR(100) NOT NULL UNIQUE,
    password_hash  VARCHAR(100) NOT NULL
);

CREATE TABLE reports (
    report_id    INT AUTO_INCREMENT PRIMARY KEY,
    reporter_id  INT NOT NULL,
    reported_id  INT NOT NULL,
    reason       VARCHAR(200) NOT NULL,
    status       ENUM('open','resolved','dismissed') NOT NULL DEFAULT 'open',
    created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_rp_reporter FOREIGN KEY (reporter_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_rp_reported FOREIGN KEY (reported_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT chk_rp_not_self CHECK (reporter_id <> reported_id)
);

-- 14. activity_log: filled automatically by a trigger (see 04_programs.sql)
CREATE TABLE activity_log (
    log_id      INT AUTO_INCREMENT PRIMARY KEY,
    table_name  VARCHAR(30) NOT NULL,
    action      VARCHAR(30) NOT NULL,
    detail      VARCHAR(200),
    logged_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- INDEXES (Lecture 17-19, Lab 7): speed up the queries the app runs most
-- ---------------------------------------------------------------------
CREATE INDEX idx_messages_chat     ON messages (sender_id, receiver_id, sent_at);
CREATE INDEX idx_notif_unread      ON notifications (student_id, is_read);
CREATE INDEX idx_ss_skill          ON student_skills (skill_id, role);
CREATE INDEX idx_exchange_teacher  ON exchange_requests (teacher_id, status);
CREATE INDEX idx_reviews_reviewee  ON reviews (reviewee_id);
CREATE INDEX idx_students_branch   ON students (branch);

-- ---------------------------------------------------------------------
-- ALTER TABLE examples (Lab 1)
-- ---------------------------------------------------------------------
ALTER TABLE students ADD COLUMN github_username VARCHAR(40) NULL AFTER about_me;
ALTER TABLE students MODIFY COLUMN about_me VARCHAR(250);
ALTER TABLE students RENAME COLUMN profile_picture TO profile_picture_url;
-- ALTER TABLE students DROP COLUMN github_username;   -- (removes it again)
