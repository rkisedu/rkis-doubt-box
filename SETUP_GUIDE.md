# Quick Setup Guide

## Step-by-Step Instructions

### 1. Install Node.js
If you don't have Node.js installed:
- Download from https://nodejs.org/
- Install the LTS version (recommended)
- Verify installation: Open terminal and run `node --version`

### 2. Install Dependencies
Open terminal in the project folder and run:
```bash
npm install
```

### 3. Configure Cloudinary (CRITICAL STEP)
The app won't work without this setup!

1. Login to Cloudinary: https://cloudinary.com
2. Go to Settings → Upload tab
3. Scroll down to "Upload presets" section
4. Click "Add upload preset"
5. Configure:
   - Preset name: `doubt_box_preset`
   - Signing Mode: Select "Unsigned" (IMPORTANT!)
   - Folder: `doubt_box` (optional)
6. Click Save

### 4. Add Sample Data to Supabase
1. Go to your Supabase project: https://cgmujagudkiontvqimlz.supabase.co
2. Click on "SQL Editor" in the left sidebar
3. Open the file `SAMPLE_DATA.sql` from this project
4. Copy all the SQL queries
5. Paste into Supabase SQL Editor
6. Click "Run" to insert sample data

This will create:
- 6 sample students with roll numbers (10A001, 10A002, 10B001, 11A001, 11B001, 12A001)
- 3 sample teachers
- 2 sample doubts (1 pending, 1 answered)

### 5. Run the Application
```bash
npm run dev
```

The app will open at: http://localhost:3000

### 6. Test the Application

**Test as Student:**
1. Go to http://localhost:3000/student/login
2. Enter roll number: `10A001`
3. Click Login
4. Try submitting a new doubt
5. View your doubts

**Test as Teacher:**
1. Go to http://localhost:3000/teacher/login
2. Enter name: `Dr. Rajesh Kumar`
3. Click Login
4. Switch between subject tabs
5. Try responding to a doubt

## Troubleshooting

### Photo Upload Not Working
- Make sure you created the unsigned upload preset in Cloudinary
- Check that the preset name is exactly: `doubt_box_preset`
- Verify Signing Mode is set to "Unsigned"

### Roll Number Not Found
- Make sure you ran the SAMPLE_DATA.sql queries in Supabase
- Check that the students table has data
- Try roll numbers: 10A001, 10A002, 10B001, 11A001, 11B001, 12A001

### App Not Starting
- Make sure Node.js is installed
- Delete `node_modules` folder and run `npm install` again
- Check that port 3000 is not being used by another application

### Database Connection Issues
- Verify your Supabase project is active
- Check that the Supabase URL and key in `src/config/supabase.js` are correct
- Ensure your database tables are created with the correct schema

## Adding Real Students

To add real students to the database:

1. Go to Supabase → Table Editor → students table
2. Click "Insert row"
3. Fill in:
   - name: Student's full name
   - class: e.g., "10-A", "11-B"
   - roll_number: Unique identifier (e.g., "10A001")
   - email: Student's email (optional)
4. Click Save

Students can then login using their roll number.

## Production Deployment

For production use:
1. Add password authentication for students
2. Implement proper teacher authentication
3. Add role-based access control
4. Set up proper environment variables
5. Enable Row Level Security (RLS) in Supabase
6. Deploy to Vercel, Netlify, or similar platform

## Support

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Verify all setup steps were completed
3. Ensure sample data was inserted correctly
4. Check that Cloudinary preset is configured as "Unsigned"
