/*
  # Create Placed Students Table

  1. New Tables
    - `placed_students`
      - `id` (uuid, primary key) - Unique identifier
      - `student_name` (text) - Name of the student
      - `batch_year` (text) - Graduation batch year
      - `company_name` (text) - Company where placed
      - `position` (text) - Job position/role
      - `package_lpa` (numeric) - Annual package in LPA
      - `placement_date` (date) - Date of placement
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `placed_students` table
    - Add policy for public read access (for generating PDFs)
*/

CREATE TABLE IF NOT EXISTS placed_students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  batch_year text NOT NULL,
  company_name text NOT NULL,
  position text NOT NULL,
  package_lpa numeric NOT NULL DEFAULT 0,
  placement_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE placed_students ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view placed students"
  ON placed_students
  FOR SELECT
  TO public
  USING (true);