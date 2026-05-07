CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT UNIQUE NOT NULL,
  password    TEXT NOT NULL,
  location    TEXT DEFAULT 'Vennesla, Agder',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE listings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT,
  emoji       TEXT NOT NULL DEFAULT '🔨',
  category    TEXT NOT NULL,
  price_per_day INT NOT NULL DEFAULT 0,
  available   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE bookings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id  UUID REFERENCES listings(id) ON DELETE CASCADE,
  borrower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  date_from   DATE NOT NULL,
  date_to     DATE NOT NULL,
  note        TEXT,
  status      TEXT DEFAULT 'pending',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_id     UUID REFERENCES users(id) ON DELETE CASCADE,
  to_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  booking_id  UUID REFERENCES bookings(id) ON DELETE SET NULL,
  body        TEXT NOT NULL,
  read        BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO users (id, name, email, password, location) VALUES
  ('11111111-0000-0000-0000-000000000001', 'Kari Larsen',  'kari@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Vennesla'),
  ('11111111-0000-0000-0000-000000000002', 'Per Hansen',   'per@example.com',  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Vennesla'),
  ('11111111-0000-0000-0000-000000000003', 'Lise Berg',    'lise@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Vennesla'),
  ('11111111-0000-0000-0000-000000000004', 'Tor Moen',     'tor@example.com',  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Vennesla');

INSERT INTO listings (user_id, title, description, emoji, category, price_per_day) VALUES
  ('11111111-0000-0000-0000-000000000002', 'Bosch slagbor', 'Kraftig slagbor med borsett. Perfekt til de fleste oppgaver hjemme.', '🔨', 'Verktøy', 50),
  ('11111111-0000-0000-0000-000000000003', 'Gressklipper (elektrisk)', 'Stille og effektiv elektrisk gressklipper med oppladbart batteri.', '🌿', 'Hage', 0),
  ('11111111-0000-0000-0000-000000000004', 'Tilhenger (stor)', '3,5 meter tilhenger med presenning. Egner seg til møbler og hageavfall.', '🚗', 'Transport', 150),
  ('11111111-0000-0000-0000-000000000002', 'Langrennski 185cm', 'Klassiske langrennski med støvler str. 43. Inkluderer staver.', '🎿', 'Sport', 40),
  ('11111111-0000-0000-0000-000000000003', 'Le Creuset støpejernsgryte', '28 cm gryte, perfekt til supper og gryteretter.', '🫕', 'Kjøkken', 0),
  ('11111111-0000-0000-0000-000000000004', 'Sammenleggbar stige (6m)', 'Aluminium stige, sammenleggbar og lett å transportere.', '🪜', 'Verktøy', 30);
