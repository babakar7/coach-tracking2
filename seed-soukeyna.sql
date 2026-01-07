-- Seed data for coach Soukeyna
-- Run this in your Supabase SQL Editor after running the main schema

-- First, create the coach (or get existing)
INSERT INTO coaches (name)
VALUES ('Soukeyna')
ON CONFLICT (name) DO NOTHING;

-- Get the coach ID for the inserts
DO $$
DECLARE
  coach_uuid UUID;
BEGIN
  SELECT id INTO coach_uuid FROM coaches WHERE name = 'Soukeyna';

  -- Insert all training entries
  INSERT INTO training_entries (coach_id, date, hours, equipment, category) VALUES
  (coach_uuid, '2025-09-13', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-09-12', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-09-04', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-09-03', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-30', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-08-29', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-28', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-25', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-23', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-23', 1, 'mat', 'observation'),
  (coach_uuid, '2025-08-18', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-08-18', 1, 'reformer', 'observation'),
  (coach_uuid, '2025-08-16', 1, 'reformer', 'observation'),
  (coach_uuid, '2025-08-16', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-12', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-11', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-11', 1, 'reformer', 'observation'),
  (coach_uuid, '2025-08-09', 1, 'reformer', 'observation'),
  (coach_uuid, '2025-08-09', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-09', 1, 'mat', 'observation'),
  (coach_uuid, '2025-08-08', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-07', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-08-07', 1, 'reformer', 'observation'),
  (coach_uuid, '2025-08-02', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-08-02', 1, 'mat', 'observation'),
  (coach_uuid, '2025-08-01', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-31', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-31', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-07-31', 1, 'reformer', 'observation'),
  (coach_uuid, '2025-07-30', 1, 'mat', 'personal_practice'),
  (coach_uuid, '2025-07-30', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-29', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-29', 3, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-28', 2, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-28', 1, 'reformer', 'personal_practice'),
  (coach_uuid, '2025-07-14', 1, 'chair', 'personal_practice');
END $$;
