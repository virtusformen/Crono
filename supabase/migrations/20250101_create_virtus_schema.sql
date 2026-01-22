DROP TABLE IF EXISTS podcasts CASCADE;
DROP TABLE IF EXISTS topics CASCADE;

CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  color TEXT NOT NULL DEFAULT '#C9A227',
  weeks INTEGER NOT NULL DEFAULT 4,
  day_of_week INTEGER NOT NULL DEFAULT 1,
  time TEXT NOT NULL DEFAULT '19:00',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS podcasts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  topic TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  duration INTEGER NOT NULL DEFAULT 60,
  week_number INTEGER,
  total_weeks INTEGER,
  color TEXT,
  guest TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_podcasts_date ON podcasts(date);
CREATE INDEX IF NOT EXISTS idx_podcasts_topic ON podcasts(topic);

ALTER TABLE topics REPLICA IDENTITY FULL;
ALTER TABLE podcasts REPLICA IDENTITY FULL;

ALTER PUBLICATION supabase_realtime ADD TABLE topics;
ALTER PUBLICATION supabase_realtime ADD TABLE podcasts;

INSERT INTO topics (name, color, weeks, day_of_week, time) VALUES
  ('Finanzas', '#C9A227', 5, 1, '19:00'),
  ('Liderazgo', '#4A90A4', 4, 2, '20:00'),
  ('Espiritualidad', '#7B68EE', 6, 3, '19:00'),
  ('Relaciones', '#CD5C5C', 4, 4, '20:00'),
  ('Salud', '#3CB371', 3, 5, '18:00')
ON CONFLICT (name) DO NOTHING;

INSERT INTO podcasts (title, topic, description, date, time, duration, week_number, total_weeks, color) VALUES
  ('Fundamentos de las Finanzas Personales', 'Finanzas', 'Introducción a la gestión financiera personal para hombres.', '2025-01-20', '19:00', 60, 1, 5, '#C9A227'),
  ('Presupuesto y Ahorro', 'Finanzas', 'Cómo crear un presupuesto efectivo y desarrollar el hábito del ahorro.', '2025-01-27', '19:00', 60, 2, 5, '#C9A227'),
  ('El Líder Interior', 'Liderazgo', 'Descubre las cualidades del líder que llevas dentro.', '2025-01-21', '20:00', 45, 1, 4, '#4A90A4'),
  ('Conexión Espiritual', 'Espiritualidad', 'Fortaleciendo tu relación con lo trascendente.', '2025-01-22', '19:00', 50, 1, 6, '#7B68EE'),
  ('Comunicación en Pareja', 'Relaciones', 'Herramientas para una comunicación efectiva.', '2025-01-23', '20:00', 55, 1, 4, '#CD5C5C'),
  ('Ejercicio y Disciplina', 'Salud', 'La importancia del ejercicio en la vida del hombre.', '2025-01-24', '18:00', 40, 1, 3, '#3CB371'),
  ('Inversiones Básicas', 'Finanzas', 'Introducción al mundo de las inversiones.', '2025-02-03', '19:00', 60, 3, 5, '#C9A227'),
  ('Liderazgo en el Hogar', 'Liderazgo', 'Cómo liderar con amor y sabiduría en casa.', '2025-01-28', '20:00', 45, 2, 4, '#4A90A4');
