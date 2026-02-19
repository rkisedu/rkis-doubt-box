# Digital Doubt Box - R K International School

A web application for students to submit academic doubts and teachers to respond to them.

## Features

### Student Interface
- Login with roll number
- Submit doubts with optional photo upload
- View all submitted doubts with status (Pending/Answered)
- View teacher responses

### Teacher Interface
- Login with name
- View pending doubts by subject
- Respond to student doubts
- Mark doubts as answered

## Tech Stack
- Frontend: React + Vite
- Styling: Tailwind CSS
- Backend: Supabase
- Image Upload: Cloudinary
- Routing: React Router

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Cloudinary Setup (IMPORTANT)
Before running the app, you need to create an unsigned upload preset in Cloudinary:

1. Go to https://cloudinary.com and login
2. Navigate to Settings → Upload
3. Scroll to "Upload presets"
4. Click "Add upload preset"
5. Set the following:
   - Preset name: `doubt_box_preset`
   - Signing Mode: **Unsigned**
   - Folder: `doubt_box` (optional)
6. Click "Save"

The app is already configured with your Cloudinary credentials:
- Cloud Name: dqbqh2fzq
- Upload Preset: doubt_box_preset

### 3. Supabase Setup
The app is already configured with your Supabase credentials. Make sure your database has the following tables:

**students table:**
- id (uuid, primary key)
- name (text)
- class (text)
- roll_number (text, unique)
- email (text)
- created_at (timestamp)

**teachers table:**
- id (uuid, primary key)
- name (text)
- email (text)
- subjects (text[])
- created_at (timestamp)

**doubts table:**
- id (uuid, primary key)
- student_id (uuid, foreign key to students)
- student_name (text)
- class (text)
- subject (text)
- doubt_text (text)
- photo_url (text, nullable)
- status (text, default: 'pending')
- teacher_response (text, nullable)
- created_at (timestamp)
- answered_at (timestamp, nullable)

### 4. Run the Application
```bash
npm run dev
```

The app will start at http://localhost:3000

## Usage

### For Students
1. Go to http://localhost:3000/student/login
2. Enter your roll number
3. Submit doubts with optional photos
4. View responses from teachers

### For Teachers
1. Go to http://localhost:3000/teacher/login
2. Enter your name
3. Select subject tab
4. View and respond to pending doubts

## Project Structure
```
digital-doubt-box/
├── src/
│   ├── config/
│   │   ├── supabase.js       # Supabase configuration
│   │   └── cloudinary.js     # Cloudinary upload function
│   ├── pages/
│   │   ├── student/
│   │   │   ├── StudentLogin.jsx
│   │   │   ├── StudentHome.jsx
│   │   │   ├── SubmitDoubt.jsx
│   │   │   └── DoubtDetails.jsx
│   │   └── teacher/
│   │       ├── TeacherLogin.jsx
│   │       └── TeacherDashboard.jsx
│   ├── App.jsx               # Main app with routing
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Mobile Optimization
- All buttons are sized for easy touch interaction
- Responsive design works on all screen sizes
- Mobile-first approach with large text and spacing

## Notes
- Photo upload is optional - doubts can be submitted without photos
- If photo upload fails, the doubt is still submitted
- Doubts are sorted by newest first
- Teachers only see pending doubts in their selected subject
