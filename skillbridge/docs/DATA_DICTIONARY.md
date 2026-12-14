# Data Dictionary

Generated from the live database (`information_schema`). PK = primary key, UNI = unique, MUL = indexed / foreign key.


## activity_log
Automatic log written by a trigger.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| log_id | int(11) | NO | - | PRI |
| table_name | varchar(30) | NO | - | - |
| action | varchar(30) | NO | - | - |
| detail | varchar(200) | YES | NULL | - |
| logged_at | timestamp | NO | current_timestamp() | - |

## admins
Admin accounts.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| admin_id | int(11) | NO | - | PRI |
| name | varchar(60) | NO | - | - |
| email | varchar(100) | NO | - | UNI |
| password_hash | varchar(100) | NO | - | - |

## badges
List of achievement badges.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| badge_id | int(11) | NO | - | PRI |
| badge_name | varchar(40) | NO | - | UNI |
| description | varchar(100) | NO | - | - |

## exchange_requests
Skill exchange requests and their lifecycle.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| exchange_id | int(11) | NO | - | PRI |
| requester_id | int(11) | NO | - | MUL |
| teacher_id | int(11) | NO | - | MUL |
| skill_id | int(11) | NO | - | MUL |
| offered_skill_id | int(11) | NO | - | MUL |
| message | varchar(200) | YES | NULL | - |
| status | enum('pending','accepted','rejected','cancelled','completed') | NO | 'pending' | - |
| created_at | timestamp | NO | current_timestamp() | - |
| completed_at | timestamp | YES | NULL | - |

## friends
Accepted friendships (stored once, smaller id first).

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| student_id | int(11) | NO | - | PRI |
| friend_id | int(11) | NO | - | PRI |
| since | date | NO | curdate() | - |

## friend_requests
Friend requests and their status.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| request_id | int(11) | NO | - | PRI |
| sender_id | int(11) | NO | - | MUL |
| receiver_id | int(11) | NO | - | MUL |
| status | enum('pending','accepted','rejected','cancelled') | NO | 'pending' | - |
| created_at | timestamp | NO | current_timestamp() | - |

## messages
Chat messages.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| message_id | int(11) | NO | - | PRI |
| sender_id | int(11) | NO | - | MUL |
| receiver_id | int(11) | NO | - | MUL |
| body | varchar(500) | NO | - | - |
| sent_at | timestamp | NO | current_timestamp() | - |
| is_seen | tinyint(1) | NO | 0 | - |

## notifications
Notifications shown in the bell and notification page.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| notification_id | int(11) | NO | - | PRI |
| student_id | int(11) | NO | - | MUL |
| message | varchar(200) | NO | - | - |
| is_read | tinyint(1) | NO | 0 | - |
| created_at | timestamp | NO | current_timestamp() | - |

## reports
Student-to-student reports handled by admin.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| report_id | int(11) | NO | - | PRI |
| reporter_id | int(11) | NO | - | MUL |
| reported_id | int(11) | NO | - | MUL |
| reason | varchar(200) | NO | - | - |
| status | enum('open','resolved','dismissed') | NO | 'open' | - |
| created_at | timestamp | NO | current_timestamp() | - |

## reviews
Ratings and comments after an exchange.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| review_id | int(11) | NO | - | PRI |
| exchange_id | int(11) | NO | - | MUL |
| reviewer_id | int(11) | NO | - | MUL |
| reviewee_id | int(11) | NO | - | MUL |
| rating | tinyint(4) | NO | - | - |
| comment | varchar(200) | YES | NULL | - |
| created_at | timestamp | NO | current_timestamp() | - |

## skills
Master list of skills.

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| skill_id | int(11) | NO | - | PRI |
| skill_name | varchar(50) | NO | - | UNI |
| category | enum('Frontend','Backend','Database','Programming','Design','Data Science','Language','Music') | NO | - | - |

## students
Registered students (also holds rating and counters).

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| student_id | int(11) | NO | - | PRI |
| name | varchar(60) | NO | - | - |
| roll_number | varchar(12) | NO | - | UNI |
| email | varchar(100) | NO | - | UNI |
| password_hash | varchar(100) | NO | - | - |
| branch | varchar(50) | NO | - | MUL |
| semester | tinyint(4) | NO | - | - |
| about_me | varchar(250) | YES | NULL | - |
| github_username | varchar(40) | YES | NULL | - |
| profile_picture_url | varchar(255) | YES | NULL | - |
| avg_rating | decimal(3,2) | NO | 0.00 | - |
| courses_taught | int(11) | NO | 0 | - |
| courses_learned | int(11) | NO | 0 | - |
| status | enum('active','suspended') | NO | 'active' | - |
| created_at | timestamp | NO | current_timestamp() | - |

## student_badges
Badges earned by students (M:N).

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| student_id | int(11) | NO | - | PRI |
| badge_id | int(11) | NO | - | PRI |
| earned_on | date | NO | curdate() | - |

## student_skills
Which student teaches / wants to learn which skill (M:N).

| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| id | int(11) | NO | - | PRI |
| student_id | int(11) | NO | - | MUL |
| skill_id | int(11) | NO | - | MUL |
| role | enum('teach','learn') | NO | - | - |
| level | enum('Beginner','Intermediate','Advanced') | NO | 'Beginner' | - |
| added_on | date | NO | curdate() | - |

## v_admin_stats


| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| total_users | bigint(21) | YES | NULL | - |
| active_exchanges | bigint(21) | YES | NULL | - |
| completed_exchanges | bigint(21) | YES | NULL | - |
| open_reports | bigint(21) | YES | NULL | - |

## v_browse_skills


| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| skill_id | int(11) | NO | 0 | - |
| skill_name | varchar(50) | NO | - | - |
| category | enum('Frontend','Backend','Database','Programming','Design','Data Science','Language','Music') | NO | - | - |
| level | enum('Beginner','Intermediate','Advanced') | NO | 'Beginner' | - |
| teacher_id | int(11) | NO | 0 | - |
| teacher_name | varchar(60) | NO | - | - |
| added_on | date | NO | curdate() | - |

## v_incoming_requests


| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| exchange_id | int(11) | NO | 0 | - |
| teacher_id | int(11) | NO | - | - |
| requester_name | varchar(60) | NO | - | - |
| wants_to_learn | varchar(50) | NO | - | - |
| offers_in_return | varchar(50) | NO | - | - |
| message | varchar(200) | YES | NULL | - |
| created_at | timestamp | NO | current_timestamp() | - |

## v_open_reports


| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| report_id | int(11) | NO | 0 | - |
| reporter_id | int(11) | NO | - | - |
| reported_id | int(11) | NO | - | - |
| reason | varchar(200) | NO | - | - |
| status | enum('open','resolved','dismissed') | NO | 'open' | - |

## v_student_profile


| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| student_id | int(11) | NO | 0 | - |
| name | varchar(60) | NO | - | - |
| branch | varchar(50) | NO | - | - |
| semester | tinyint(4) | NO | - | - |
| avg_rating | decimal(3,2) | NO | 0.00 | - |
| courses_taught | int(11) | NO | 0 | - |
| courses_learned | int(11) | NO | 0 | - |
| skills_teaching | decimal(23,0) | YES | NULL | - |
| skills_learning | decimal(23,0) | YES | NULL | - |

## v_top_teachers


| Column | Type | Null | Default | Key |
|---|---|---|---|---|
| student_id | int(11) | NO | 0 | - |
| name | varchar(60) | NO | - | - |
| avg_rating | decimal(3,2) | NO | 0.00 | - |
| courses_taught | int(11) | NO | 0 | - |
