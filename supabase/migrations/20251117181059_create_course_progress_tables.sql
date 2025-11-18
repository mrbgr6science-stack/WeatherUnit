/*
  # Weather & Climate Mini-Course Database Schema

  1. New Tables
    - `student_progress`
      - `id` (uuid, primary key) - Unique identifier for each progress record
      - `student_name` (text) - Student's name
      - `current_lesson` (integer) - Current lesson number (1-3)
      - `completed_lessons` (jsonb) - Array of completed lesson numbers
      - `lesson_scores` (jsonb) - Object storing scores for each lesson
      - `created_at` (timestamptz) - When the record was created
      - `updated_at` (timestamptz) - Last update timestamp

    - `quiz_results`
      - `id` (uuid, primary key) - Unique identifier for each quiz attempt
      - `student_name` (text) - Student's name
      - `lesson_number` (integer) - Lesson number (1-3)
      - `score` (integer) - Quiz score
      - `total_questions` (integer) - Total number of questions
      - `answers` (jsonb) - Student's answers
      - `completed_at` (timestamptz) - When quiz was completed

  2. Security
    - Enable RLS on both tables
    - Add policies for public access (educational app)
*/

CREATE TABLE IF NOT EXISTS student_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  current_lesson integer DEFAULT 1,
  completed_lessons jsonb DEFAULT '[]'::jsonb,
  lesson_scores jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  lesson_number integer NOT NULL,
  score integer NOT NULL,
  total_questions integer NOT NULL,
  answers jsonb DEFAULT '{}'::jsonb,
  completed_at timestamptz DEFAULT now()
);

ALTER TABLE student_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to student_progress"
  ON student_progress FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert to student_progress"
  ON student_progress FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update to student_progress"
  ON student_progress FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public read access to quiz_results"
  ON quiz_results FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert to quiz_results"
  ON quiz_results FOR INSERT
  WITH CHECK (true);