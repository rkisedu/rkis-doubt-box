import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../config/supabase'

function StudentHome() {
  const [student, setStudent] = useState(null)
  const [doubts, setDoubts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const studentData = localStorage.getItem('student')
    if (!studentData) {
      navigate('/student/login')
      return
    }
    const parsedStudent = JSON.parse(studentData)
    setStudent(parsedStudent)
    fetchDoubts(parsedStudent.id)
  }, [navigate])

  const fetchDoubts = async (studentId) => {
    try {
      const { data, error } = await supabase
        .from('doubts')
        .select('*')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })

      if (!error) {
        setDoubts(data || [])
      }
    } catch (err) {
      console.error('Error fetching doubts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('student')
    navigate('/student/login')
  }

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  if (!student) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">Welcome {student.name}</h1>
            <p className="text-blue-100">Class {student.class}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-blue-700 px-4 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        <button
          onClick={() => navigate('/student/submit-doubt')}
          className="w-full bg-green-600 text-white py-4 rounded-lg font-medium text-lg hover:bg-green-700 transition mb-6 shadow-md"
        >
          + Submit New Doubt
        </button>

        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">My Doubts</h2>

          {loading ? (
            <p className="text-gray-600 text-center py-8">Loading doubts...</p>
          ) : doubts.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No doubts submitted yet</p>
          ) : (
            <div className="space-y-3">
              {doubts.map((doubt) => (
                <div
                  key={doubt.id}
                  onClick={() => navigate(`/student/doubt/${doubt.id}`)}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-blue-600">{doubt.subject}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        doubt.status === 'answered'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {doubt.status === 'answered' ? 'Answered' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">
                    {truncateText(doubt.doubt_text, 50)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(doubt.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentHome
