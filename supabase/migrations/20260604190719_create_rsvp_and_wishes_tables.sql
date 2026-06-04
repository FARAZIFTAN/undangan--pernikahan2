/*
  # Create RSVP and Wishes tables for wedding invitation

  1. New Tables
    - `rsvp`
      - `id` (uuid, primary key)
      - `name` (text, guest name)
      - `guest_count` (integer, number of guests)
      - `attendance` (text, 'hadir' / 'tidak_hadir' / 'ragu')
      - `created_at` (timestamptz)
    - `wishes`
      - `id` (uuid, primary key)
      - `name` (text, sender name)
      - `message` (text, wish message)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Allow public INSERT for RSVP and Wishes (guests don't need accounts)
    - Allow public SELECT for Wishes (to display wishes list)
    - Allow public SELECT for RSVP (to check attendance counts)
*/

CREATE TABLE IF NOT EXISTS rsvp (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  guest_count integer NOT NULL DEFAULT 1,
  attendance text NOT NULL DEFAULT 'hadir',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rsvp ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit RSVP"
  ON rsvp FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can view RSVP"
  ON rsvp FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS wishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE wishes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit wishes"
  ON wishes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can view wishes"
  ON wishes FOR SELECT
  TO anon, authenticated
  USING (true);
