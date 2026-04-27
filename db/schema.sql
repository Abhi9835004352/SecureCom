CREATE DATABASE IF NOT EXISTS voting_db;
USE voting_db;

CREATE TABLE voters (
  voter_id    VARCHAR(20) PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  has_voted   BOOLEAN DEFAULT FALSE,
  role        ENUM('voter', 'admin') DEFAULT 'voter',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE elections (
  election_id INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(200) NOT NULL,
  start_time  DATETIME NOT NULL,
  end_time    DATETIME NOT NULL,
  status      ENUM('upcoming', 'active', 'closed') DEFAULT 'upcoming'
);

CREATE TABLE candidates (
  candidate_id  INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  party         VARCHAR(100),
  election_id   INT,
  FOREIGN KEY (election_id) REFERENCES elections(election_id)
);

CREATE TABLE votes (
  vote_id       INT AUTO_INCREMENT PRIMARY KEY,
  voter_id      VARCHAR(20),
  candidate_id  INT,
  election_id   INT,
  voted_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (voter_id)     REFERENCES voters(voter_id),
  FOREIGN KEY (candidate_id) REFERENCES candidates(candidate_id),
  FOREIGN KEY (election_id)  REFERENCES elections(election_id)
);