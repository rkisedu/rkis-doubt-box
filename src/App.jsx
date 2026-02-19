import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import StudentLogin from './pages/student/StudentLogin'
import StudentHome from './pages/student/StudentHome'
import SubmitDoubt from './pages/student/SubmitDoubt'
import DoubtDetails from './pages/student/DoubtDetails'
import TeacherLogin from './pages/teacher/TeacherLogin'
import TeacherDashboard from './pages/teacher/TeacherDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/student/login" />} />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/home" element={<StudentHome />} />
        <Route path="/student/submit-doubt" element={<SubmitDoubt />} />
        <Route path="/student/doubt/:id" element={<DoubtDetails />} />
        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
