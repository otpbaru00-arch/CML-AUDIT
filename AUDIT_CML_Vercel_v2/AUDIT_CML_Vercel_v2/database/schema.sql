CREATE TABLE users(
id SERIAL PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(150),
password TEXT,
role VARCHAR(20),
status VARCHAR(20)
);

CREATE TABLE spreadsheet_sources(
id SERIAL PRIMARY KEY,
name VARCHAR(100),
url TEXT,
status VARCHAR(20)
);

CREATE TABLE audit_reports(
id SERIAL PRIMARY KEY,
source_id INT,
audit_date DATE,
tele VARCHAR(100),
member_id VARCHAR(100),
nominal NUMERIC,
description TEXT
);

CREATE TABLE archive_lock(
id SERIAL PRIMARY KEY,
source_id INT,
audit_date DATE,
status VARCHAR(20),
locked_by VARCHAR(100),
locked_at TIMESTAMP
);
