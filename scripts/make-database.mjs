// Writes database/detail_circuit.sql, with prices and extras taken from src/content/services.js.
// Run from the project root: node scripts/make-database.mjs
import { readFileSync, writeFileSync } from "node:fs";

// services.js has no imports, so it can be loaded on its own.
const code = readFileSync("src/content/services.js", "utf8");
const { services, extras, specialist } = await import(`data:text/javascript,${encodeURIComponent(code)}`);

const q = (v) => (v === null || v === undefined ? "NULL" : typeof v === "number" ? v : `'${String(v).replace(/\\/g, "\\\\").replace(/'/g, "''")}'`);
const rows = (list) => list.map((r) => `  (${r.map(q).join(", ")})`).join(",\n");

const serviceRows = [
  ...services.map((s, i) => [s.id, "package", s.name, s.prices?.small, s.prices?.medium, s.prices?.large, s.prices?.xl, JSON.stringify(s.covers ?? []), i + 1]),
  ...specialist.map((s, i) => [s.id, "specialist", s.name, null, null, null, null, "[]", services.length + i + 1]),
];
const extraRows = extras.map((e, i) => [e.id, e.name, e.group, e.price?.[0], e.price?.[1], e.coating ? 1 : 0, i + 1]);

writeFileSync("database/detail_circuit.sql", `-- Detail Circuit database. Works on MySQL 5.7+, MySQL 8 and MariaDB 10.3+.
-- In phpMyAdmin: open your database, choose Import, pick this file, press Import.
-- Made by scripts/make-database.mjs. Import it once, into an empty database: it
-- stops with an error, and changes nothing, if the tables are already there.

SET NAMES utf8mb4;

CREATE TABLE admins (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Failed sign-ins, used to slow down password guessing.
CREATE TABLE login_attempts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip_hash CHAR(64) NOT NULL,
  attempted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ip_time (ip_hash, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Packages have a price per vehicle size. All four NULL means "price on request".
-- covers: ids of extras the package already includes.
CREATE TABLE services (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  kind ENUM('package', 'specialist') NOT NULL,
  name VARCHAR(150) NOT NULL,
  price_small INT UNSIGNED NULL,
  price_medium INT UNSIGNED NULL,
  price_large INT UNSIGNED NULL,
  price_xl INT UNSIGNED NULL,
  covers TEXT NOT NULL,
  sort INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Both prices NULL means "price on request". Only one paint coating can be picked at a time.
CREATE TABLE extras (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category ENUM('exterior', 'interior') NOT NULL,
  price_from INT UNSIGNED NULL,
  price_to INT UNSIGNED NULL,
  coating TINYINT(1) NOT NULL DEFAULT 0,
  visible TINYINT(1) NOT NULL DEFAULT 1,
  sort INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Names and prices are copied in as text, so later price changes never alter an old enquiry.
CREATE TABLE enquiries (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('new', 'contacted', 'booked', 'completed', 'cancelled') NOT NULL DEFAULT 'new',
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(200) NOT NULL,
  vehicle VARCHAR(120) NOT NULL,
  vehicle_size VARCHAR(40) NOT NULL,
  address VARCHAR(300) NOT NULL,
  service VARCHAR(150) NOT NULL,
  extras TEXT NOT NULL,
  guide_price VARCHAR(60) NOT NULL,
  to_price TEXT NOT NULL,
  preferred_date DATE NULL,
  notes TEXT NOT NULL,
  admin_notes TEXT NOT NULL,
  emailed TINYINT(1) NOT NULL DEFAULT 0,
  ip_hash CHAR(64) NOT NULL,
  KEY status_time (status, created_at),
  KEY ip_time (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE gallery (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  alt VARCHAR(200) NOT NULL,
  before_image VARCHAR(100) NOT NULL,
  after_image VARCHAR(100) NOT NULL,
  visible TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE reviews (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  vehicle VARCHAR(120) NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  source VARCHAR(100) NOT NULL DEFAULT '',
  visible TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact details shown on the site, and where enquiry emails go. Empty means hidden.
CREATE TABLE settings (
  name VARCHAR(40) NOT NULL PRIMARY KEY,
  value VARCHAR(500) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Website text, photos and service details changed in the admin panel. Anything not here uses the original.
CREATE TABLE content (
  name VARCHAR(120) NOT NULL PRIMARY KEY,
  value MEDIUMTEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO settings (name) VALUES
  ('phone'), ('email'), ('whatsapp'), ('instagram'), ('hours'), ('registeredOffice'), ('notify_email');

INSERT INTO services (id, kind, name, price_small, price_medium, price_large, price_xl, covers, sort) VALUES
${rows(serviceRows)};

INSERT INTO extras (id, name, category, price_from, price_to, coating, sort) VALUES
${rows(extraRows)};
`);
console.log(`database/detail_circuit.sql: ${serviceRows.length} services, ${extraRows.length} extras`);
