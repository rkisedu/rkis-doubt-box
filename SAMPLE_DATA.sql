-- Sample data for testing the Digital Doubt Box application
-- Run these queries in your Supabase SQL Editor

-- Insert sample students
INSERT INTO students (name, class, roll_number, email) VALUES
('Rahul Sharma', '10-A', '10A001', 'rahul@example.com'),
('Priya Patel', '10-A', '10A002', 'priya@example.com'),
('Amit Kumar', '10-B', '10B001', 'amit@example.com'),
('Sneha Singh', '11-A', '11A001', 'sneha@example.com'),
('Rohan Verma', '11-B', '11B001', 'rohan@example.com'),
('Anjali Gupta', '12-A', '12A001', 'anjali@example.com');

-- Insert sample teachers
INSERT INTO teachers (name, email, subjects) VALUES
('Dr. Rajesh Kumar', 'rajesh@rkschool.com', ARRAY['Physics', 'Mathematics']),
('Mrs. Sunita Sharma', 'sunita@rkschool.com', ARRAY['Chemistry', 'Biology']),
('Mr. Vikram Singh', 'vikram@rkschool.com', ARRAY['English', 'Mathematics']);

-- Insert sample doubts (optional - for testing)
INSERT INTO doubts (student_id, student_name, class, subject, doubt_text, status) 
SELECT 
  id,
  name,
  class,
  'Physics',
  'I am confused about Newton''s Third Law. Can you explain with an example?',
  'pending'
FROM students 
WHERE roll_number = '10A001';

INSERT INTO doubts (student_id, student_name, class, subject, doubt_text, status, teacher_response, answered_at) 
SELECT 
  id,
  name,
  class,
  'Mathematics',
  'How do I solve quadratic equations using the formula method?',
  'answered',
  'To solve quadratic equations ax² + bx + c = 0, use the formula: x = (-b ± √(b²-4ac)) / 2a. First identify a, b, and c from your equation, then substitute these values into the formula.',
  NOW()
FROM students 
WHERE roll_number = '10A002';
