-- 1. Which modules exist
CREATE TABLE object_definitions (
  id    SERIAL PRIMARY KEY,
  name  VARCHAR(50) UNIQUE NOT NULL,
  label VARCHAR(50) NOT NULL
);

-- 2. Which fields each module has
CREATE TABLE field_definitions (
  id          SERIAL PRIMARY KEY,
  object_id   INT NOT NULL REFERENCES object_definitions(id) ON DELETE CASCADE,
  name        VARCHAR(50) NOT NULL,
  label       VARCHAR(50) NOT NULL,
  field_type  VARCHAR(20) NOT NULL CHECK (field_type IN ('text','email','number','date','select')),
  is_required BOOLEAN NOT NULL DEFAULT FALSE,
  options     JSONB NOT NULL DEFAULT '[]',
  sort_order  INT NOT NULL DEFAULT 0,
  UNIQUE (object_id, name)
);

-- 3. The actual data
CREATE TABLE records (
  id         SERIAL PRIMARY KEY,
  object_id  INT NOT NULL REFERENCES object_definitions(id) ON DELETE CASCADE,
  data       JSONB NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- here inserting demoDATA HERE 
-- Dummy data

