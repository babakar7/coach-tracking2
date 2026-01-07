-- Pilates Coach Training Tracker Schema
-- Run this in your Supabase SQL Editor

-- Create coaches table
CREATE TABLE IF NOT EXISTS coaches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create training_entries table
CREATE TABLE IF NOT EXISTS training_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  coach_id UUID NOT NULL REFERENCES coaches(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  hours DECIMAL(4,2) NOT NULL CHECK (hours > 0 AND hours <= 24),
  category TEXT NOT NULL CHECK (category IN ('personal_practice', 'observation')),
  equipment TEXT NOT NULL CHECK (equipment IN ('reformer', 'mat', 'chair')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries by coach
CREATE INDEX IF NOT EXISTS idx_training_entries_coach_id ON training_entries(coach_id);

-- Create index for date-based queries
CREATE INDEX IF NOT EXISTS idx_training_entries_date ON training_entries(date);

-- Enable Row Level Security (but allow all operations since no auth)
ALTER TABLE coaches ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_entries ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (no auth required)
CREATE POLICY "Allow all operations on coaches" ON coaches
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on training_entries" ON training_entries
  FOR ALL USING (true) WITH CHECK (true);

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at on training_entries
CREATE TRIGGER update_training_entries_updated_at
  BEFORE UPDATE ON training_entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
