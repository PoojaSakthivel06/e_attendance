CREATE DATABASE IF NOT EXISTS attendance
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE attendance;

CREATE TABLE IF NOT EXISTS mentors (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  college VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_mentor_email_scope (email, college, department),
  KEY idx_mentor_scope (college, department)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS department_uploads (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  mentor_id INT UNSIGNED NOT NULL,
  college VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  students_pdf_path VARCHAR(255) NOT NULL,
  timetable_pdf_path VARCHAR(255) NOT NULL,
  students_excel_path VARCHAR(255) DEFAULT NULL,
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_upload_scope (college, department),
  CONSTRAINT fk_upload_mentor
    FOREIGN KEY (mentor_id) REFERENCES mentors (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
