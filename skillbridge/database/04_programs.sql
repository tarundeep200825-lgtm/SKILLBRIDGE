-- =====================================================================
--  SkillBridge  |  FILE 4: STORED PROGRAMS
--  Syllabus: Lectures 20-25, Labs 8-12
--   (A) Functions      (B) Procedures with IF / CASE / loops / cursor
--   (C) Triggers
--  Run AFTER 02_sample_data.sql (so triggers do not fire on seed data).
-- =====================================================================
USE skillbridge;
DELIMITER $$

-- ---------------------------------------------------------------------
-- (A) FUNCTIONS  (return exactly one value, can be used inside SELECT)
-- ---------------------------------------------------------------------

-- Average rating a student has received, 0 if none
DROP FUNCTION IF EXISTS fn_avg_rating $$
CREATE FUNCTION fn_avg_rating(p_student_id INT) RETURNS DECIMAL(3,2)
READS SQL DATA
BEGIN
    DECLARE v_avg DECIMAL(3,2);
    SELECT IFNULL(ROUND(AVG(rating), 2), 0) INTO v_avg
    FROM reviews WHERE reviewee_id = p_student_id;
    RETURN v_avg;
END $$

-- TRUE if two students are friends (friends table stores smaller id first)
DROP FUNCTION IF EXISTS fn_are_friends $$
CREATE FUNCTION fn_are_friends(p_a INT, p_b INT) RETURNS BOOLEAN
READS SQL DATA
BEGIN
    RETURN EXISTS (SELECT 1 FROM friends
                   WHERE student_id = LEAST(p_a, p_b)
                     AND friend_id  = GREATEST(p_a, p_b));
END $$

-- Chat is allowed for friends OR when an exchange between them is accepted
DROP FUNCTION IF EXISTS fn_can_chat $$
CREATE FUNCTION fn_can_chat(p_a INT, p_b INT) RETURNS BOOLEAN
READS SQL DATA
BEGIN
    RETURN fn_are_friends(p_a, p_b)
        OR EXISTS (SELECT 1 FROM exchange_requests
                   WHERE status IN ('accepted','completed')
                     AND ((requester_id = p_a AND teacher_id = p_b)
                       OR (requester_id = p_b AND teacher_id = p_a)));
END $$

-- CASE expression: turns a rating into a label for the profile page
DROP FUNCTION IF EXISTS fn_rating_label $$
CREATE FUNCTION fn_rating_label(p_rating DECIMAL(3,2)) RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    RETURN CASE
        WHEN p_rating >= 4.8 THEN 'Outstanding'
        WHEN p_rating >= 4.5 THEN 'Excellent'
        WHEN p_rating >= 4.0 THEN 'Very Good'
        WHEN p_rating >  0   THEN 'Good'
        ELSE 'No ratings yet'
    END;
END $$

-- ---------------------------------------------------------------------
-- (B) STORED PROCEDURES
-- ---------------------------------------------------------------------

-- IF / ELSEIF with an OUT parameter ------------------------------------
DROP PROCEDURE IF EXISTS sp_send_friend_request $$
CREATE PROCEDURE sp_send_friend_request(IN p_sender INT, IN p_receiver INT, OUT p_result VARCHAR(60))
BEGIN
    IF p_sender = p_receiver THEN
        SET p_result = 'You cannot add yourself';
    ELSEIF fn_are_friends(p_sender, p_receiver) THEN
        SET p_result = 'Already friends';
    ELSEIF EXISTS (SELECT 1 FROM friend_requests
                   WHERE sender_id = p_sender AND receiver_id = p_receiver AND status = 'pending') THEN
        SET p_result = 'Request already sent';
    ELSE
        INSERT INTO friend_requests (sender_id, receiver_id) VALUES (p_sender, p_receiver);
        INSERT INTO notifications (student_id, message)
        VALUES (p_receiver, CONCAT((SELECT name FROM students WHERE student_id = p_sender),
                                   ' sent you a friend request'));
        SET p_result = 'Request sent';
    END IF;
END $$

-- Transaction + error handler (COMMIT / ROLLBACK) -----------------------
DROP PROCEDURE IF EXISTS sp_respond_friend_request $$
CREATE PROCEDURE sp_respond_friend_request(IN p_request_id INT, IN p_action VARCHAR(10))
BEGIN
    DECLARE v_sender INT;
    DECLARE v_receiver INT;
    -- if anything fails below, undo everything and re-raise the error
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;
    SELECT sender_id, receiver_id INTO v_sender, v_receiver
    FROM friend_requests WHERE request_id = p_request_id AND status = 'pending'
    FOR UPDATE;                                   -- lock this row while we work

    IF v_sender IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'No pending request with that id';
    END IF;

    IF p_action = 'accept' THEN
        UPDATE friend_requests SET status = 'accepted' WHERE request_id = p_request_id;
        INSERT INTO friends (student_id, friend_id)
        VALUES (LEAST(v_sender, v_receiver), GREATEST(v_sender, v_receiver));
        INSERT INTO notifications (student_id, message)
        VALUES (v_sender, 'Your friend request was accepted');
    ELSE
        UPDATE friend_requests SET status = 'rejected' WHERE request_id = p_request_id;
    END IF;
    COMMIT;
END $$

-- Validation with SIGNAL ------------------------------------------------
DROP PROCEDURE IF EXISTS sp_request_exchange $$
CREATE PROCEDURE sp_request_exchange(IN p_requester INT, IN p_teacher INT,
                                     IN p_skill INT, IN p_offered INT, IN p_message VARCHAR(200))
BEGIN
    IF NOT EXISTS (SELECT 1 FROM student_skills
                   WHERE student_id = p_teacher AND skill_id = p_skill AND role = 'teach') THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'That student does not teach this skill';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM student_skills
                   WHERE student_id = p_requester AND skill_id = p_offered AND role = 'teach') THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'You can only offer a skill you teach';
    END IF;
    INSERT INTO exchange_requests (requester_id, teacher_id, skill_id, offered_skill_id, message)
    VALUES (p_requester, p_teacher, p_skill, p_offered, p_message);
END $$

-- Complete an exchange inside a transaction (triggers update the counters)
DROP PROCEDURE IF EXISTS sp_complete_exchange $$
CREATE PROCEDURE sp_complete_exchange(IN p_exchange_id INT)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;
    START TRANSACTION;
    IF NOT EXISTS (SELECT 1 FROM exchange_requests WHERE exchange_id = p_exchange_id AND status = 'accepted') THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Only an accepted exchange can be completed';
    END IF;
    UPDATE exchange_requests
    SET status = 'completed', completed_at = NOW()
    WHERE exchange_id = p_exchange_id;
    COMMIT;
END $$

-- Review: finds the other person automatically; a trigger updates avg_rating
DROP PROCEDURE IF EXISTS sp_submit_review $$
CREATE PROCEDURE sp_submit_review(IN p_exchange_id INT, IN p_reviewer INT,
                                  IN p_rating INT, IN p_comment VARCHAR(200))
BEGIN
    DECLARE v_requester INT;
    DECLARE v_teacher INT;
    DECLARE v_status VARCHAR(15);

    SELECT requester_id, teacher_id, status INTO v_requester, v_teacher, v_status
    FROM exchange_requests WHERE exchange_id = p_exchange_id;

    IF v_status <> 'completed' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'You can review only completed exchanges';
    END IF;
    INSERT INTO reviews (exchange_id, reviewer_id, reviewee_id, rating, comment)
    VALUES (p_exchange_id, p_reviewer,
            IF(p_reviewer = v_requester, v_teacher, v_requester),
            p_rating, p_comment);
END $$

-- LOOP / WHILE / REPEAT demo (Lab 9): results shown in one SELECT --------
DROP PROCEDURE IF EXISTS sp_control_flow_demo $$
CREATE PROCEDURE sp_control_flow_demo(IN n INT)
BEGIN
    DECLARE i INT DEFAULT 1;
    DECLARE total INT DEFAULT 0;      -- WHILE: 1 + 2 + ... + n
    DECLARE fact BIGINT DEFAULT 1;    -- REPEAT: n!
    DECLARE evens VARCHAR(100) DEFAULT '';   -- LOOP with ITERATE / LEAVE

    WHILE i <= n DO
        SET total = total + i;
        SET i = i + 1;
    END WHILE;

    SET i = 1;
    REPEAT
        SET fact = fact * i;
        SET i = i + 1;
    UNTIL i > n END REPEAT;

    SET i = 0;
    count_loop: LOOP
        SET i = i + 1;
        IF i > n THEN LEAVE count_loop; END IF;
        IF i % 2 = 1 THEN ITERATE count_loop; END IF;
        SET evens = CONCAT(evens, i, ' ');
    END LOOP;

    SELECT n AS n, total AS sum_1_to_n, fact AS factorial, TRIM(evens) AS even_numbers;
END $$

-- CURSOR: go through every student row by row and award badges ----------
DROP PROCEDURE IF EXISTS sp_award_badges $$
CREATE PROCEDURE sp_award_badges(OUT p_awarded INT)
BEGIN
    DECLARE v_id INT;
    DECLARE v_taught INT;
    DECLARE v_learned INT;
    DECLARE v_rating DECIMAL(3,2);
    DECLARE v_teach_skills INT;
    DECLARE done BOOLEAN DEFAULT FALSE;

    DECLARE student_cursor CURSOR FOR
        SELECT student_id, courses_taught, courses_learned, avg_rating FROM students;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;   -- error handling for the cursor

    SET p_awarded = 0;
    OPEN student_cursor;
    read_loop: LOOP
        FETCH student_cursor INTO v_id, v_taught, v_learned, v_rating;
        IF done THEN LEAVE read_loop; END IF;

        SELECT COUNT(*) INTO v_teach_skills
        FROM student_skills WHERE student_id = v_id AND role = 'teach';

        -- INSERT IGNORE skips badges the student already has
        IF v_taught + v_learned >= 1 THEN
            INSERT IGNORE INTO student_badges (student_id, badge_id) VALUES (v_id, 1);
            SET p_awarded = p_awarded + ROW_COUNT();
        END IF;
        IF v_rating >= 4.5 AND v_taught >= 1 THEN
            INSERT IGNORE INTO student_badges (student_id, badge_id) VALUES (v_id, 2);
            SET p_awarded = p_awarded + ROW_COUNT();
        END IF;
        IF v_teach_skills >= 3 THEN
            INSERT IGNORE INTO student_badges (student_id, badge_id) VALUES (v_id, 4);
            SET p_awarded = p_awarded + ROW_COUNT();
        END IF;
    END LOOP;
    CLOSE student_cursor;
END $$

-- ---------------------------------------------------------------------
-- (C) TRIGGERS  (run automatically on INSERT / UPDATE / DELETE)
-- ---------------------------------------------------------------------

-- BEFORE INSERT: reject students with a bad email
DROP TRIGGER IF EXISTS trg_students_before_insert $$
CREATE TRIGGER trg_students_before_insert BEFORE INSERT ON students
FOR EACH ROW
BEGIN
    IF NEW.email NOT LIKE '%_@_%._%' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Invalid email address';
    END IF;
END $$

-- BEFORE INSERT: chat only between friends or people with an accepted exchange
DROP TRIGGER IF EXISTS trg_messages_before_insert $$
CREATE TRIGGER trg_messages_before_insert BEFORE INSERT ON messages
FOR EACH ROW
BEGIN
    IF NOT fn_can_chat(NEW.sender_id, NEW.receiver_id) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Chat unlocks after you become friends or an exchange is accepted';
    END IF;
END $$

-- AFTER INSERT: tell the teacher about a new request
DROP TRIGGER IF EXISTS trg_exchange_after_insert $$
CREATE TRIGGER trg_exchange_after_insert AFTER INSERT ON exchange_requests
FOR EACH ROW
BEGIN
    INSERT INTO notifications (student_id, message)
    VALUES (NEW.teacher_id,
            CONCAT((SELECT name FROM students WHERE student_id = NEW.requester_id),
                   ' wants to learn ',
                   (SELECT skill_name FROM skills WHERE skill_id = NEW.skill_id),
                   ' from you'));
END $$

-- AFTER UPDATE: accepted -> notify requester; completed -> update counters
DROP TRIGGER IF EXISTS trg_exchange_after_update $$
CREATE TRIGGER trg_exchange_after_update AFTER UPDATE ON exchange_requests
FOR EACH ROW
BEGIN
    IF NEW.status = 'accepted' AND OLD.status <> 'accepted' THEN
        INSERT INTO notifications (student_id, message)
        VALUES (NEW.requester_id, 'Your exchange request was accepted');
    END IF;

    IF NEW.status = 'completed' AND OLD.status <> 'completed' THEN
        UPDATE students SET courses_taught  = courses_taught  + 1 WHERE student_id = NEW.teacher_id;
        UPDATE students SET courses_learned = courses_learned + 1 WHERE student_id = NEW.requester_id;
        INSERT INTO notifications (student_id, message)
        VALUES (NEW.requester_id, 'Exchange completed. Please leave a review'),
               (NEW.teacher_id,   'Exchange completed. Please leave a review');
    END IF;
END $$

-- AFTER INSERT on reviews: recalculate average rating + notify
DROP TRIGGER IF EXISTS trg_review_after_insert $$
CREATE TRIGGER trg_review_after_insert AFTER INSERT ON reviews
FOR EACH ROW
BEGIN
    UPDATE students SET avg_rating = fn_avg_rating(NEW.reviewee_id)
    WHERE student_id = NEW.reviewee_id;
    INSERT INTO notifications (student_id, message)
    VALUES (NEW.reviewee_id, CONCAT('You received a ', NEW.rating, '-star review'));
END $$

-- AFTER DELETE: keep a log of removed users (admin "Delete User")
DROP TRIGGER IF EXISTS trg_students_after_delete $$
CREATE TRIGGER trg_students_after_delete AFTER DELETE ON students
FOR EACH ROW
BEGIN
    INSERT INTO activity_log (table_name, action, detail)
    VALUES ('students', 'DELETE', CONCAT('Deleted ', OLD.name, ' (', OLD.email, ')'));
END $$

DELIMITER ;
