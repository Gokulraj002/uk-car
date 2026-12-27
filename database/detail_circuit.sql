-- Detail Circuit database. Works on MySQL 5.7+, MySQL 8 and MariaDB 10.3+.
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
  ('signature', 'package', 'Signature Detail & Ceramic Protection', 400, 416, 432, 448, '["ceramic-3"]', 1),
  ('ultimate', 'package', 'Ultimate Ceramic Protection Detail', 592, 608, 624, 640, '["ceramic-7","ceramic-glass","ceramic-wheel","engine-bay","leather-fabric","alcantara"]', 2),
  ('enhancement', 'package', 'Single-Stage Paint Enhancement Detail', 224, 240, 256, 272, '["hard-wax"]', 3),
  ('deep-clean', 'package', 'Deep Interior & Exterior Clean', NULL, NULL, NULL, NULL, '[]', 4),
  ('mini-valet', 'package', 'Maintenance Mini Valet', 52, 56, 60, 64, '[]', 5),
  ('coating-maintenance', 'package', 'Ceramic Coating Maintenance Detail', 44, 48, 52, 56, '[]', 6),
  ('ppf-front', 'specialist', 'Front-end paint protection film', NULL, NULL, NULL, NULL, '[]', 7),
  ('ppf-interior', 'specialist', 'Interior paint protection film', NULL, NULL, NULL, NULL, '[]', 8),
  ('tinting', 'specialist', 'Nano ceramic window tinting', NULL, NULL, NULL, NULL, '[]', 9),
  ('headlights', 'specialist', 'Headlight restoration', NULL, NULL, NULL, NULL, '[]', 10),
  ('old-paint', 'specialist', 'Old paintwork restoration', NULL, NULL, NULL, NULL, '[]', 11),
  ('classic', 'specialist', 'Classic car restoration', NULL, NULL, NULL, NULL, '[]', 12);

INSERT INTO extras (id, name, category, price_from, price_to, coating, sort) VALUES
  ('ceramic-1', '1-year ceramic coating', 'exterior', 80, 80, 1, 1),
  ('ceramic-3', '3-year ceramic coating', 'exterior', 200, 200, 1, 2),
  ('ceramic-7', '7-year 10H ceramic coating', 'exterior', 280, 280, 1, 3),
  ('ceramic-glass', 'Ceramic glass protection', 'exterior', 52, 52, 0, 4),
  ('ceramic-wheel', 'Ceramic wheel protection', 'exterior', 52, 52, 0, 5),
  ('sealant', '6-month paint sealant', 'exterior', 24, 24, 0, 6),
  ('hard-wax', 'Premium hard wax protection', 'exterior', 52, 52, 0, 7),
  ('rain-repellent', 'Rain-repellent glass treatment', 'exterior', 8, 8, 0, 8),
  ('engine-bay', 'Engine bay detailing and dressing', 'exterior', 24, 40, 0, 9),
  ('roof', 'Convertible roof cleaning and protection', 'exterior', 40, 40, 0, 10),
  ('touch-up', 'Scratch and stone-chip touch-up', 'exterior', NULL, NULL, 0, 11),
  ('screen-wash', 'Seasonal screen wash treatment', 'exterior', NULL, NULL, 0, 12),
  ('leather-fabric', 'Leather and fabric protection', 'interior', 52, 52, 0, 13),
  ('alcantara', 'Alcantara protection', 'interior', 52, 52, 0, 14),
  ('anti-fog', 'Interior glass anti-fog treatment', 'interior', 12, 12, 0, 15),
  ('air-con', 'Air-conditioning antibacterial treatment and deodorisation', 'interior', 24, 24, 0, 16),
  ('wet-vac', 'Wet vacuum extraction for stains and odours', 'interior', 32, 40, 0, 17),
  ('ozone', 'Ozone odour treatment', 'interior', 40, 40, 0, 18);
