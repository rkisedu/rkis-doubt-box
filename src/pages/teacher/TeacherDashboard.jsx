import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../config/supabase'

const SUBJECTS = ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English']

function TeacherDashboard() {
  const [teacher, setTeacher] = useState(null)
  const [activeTab, setActiveTab] = useState('Physics')
  const [doubts, setDoubts] = useState([])
  const [loading, setLoading] = useState(true)
  const [respondingTo, setRespondingTo] = useState(null)
  const [response, setResponse] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const teacherData = localStorage.getItem('teacher')
    if (!teacherData) {
      navigate('/teacher/login')
      return
    }
    setTeacher(JSON.parse(teacherData))
    fetchDoubts('Physics')
  }, [navigate])

  const fetchDoubts = async (subject) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('doubts')
        .select('*')
        .eq('subject', subject)
        .eq('status', 'pending')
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

  const handleTabChange = (subject) => {
    setActiveTab(subject)
    setRespondingTo(null)
    setResponse('')
    fetchDoubts(subject)
  }

  const handleRespond = (doubtId) => {
    setRespondingTo(doubtId)
    setResponse('')
  }

  const handleSubmitResponse = async (doubtId) => {
    if (!response.trim()) return

    setSubmitting(true)
    try {
      const { error } = await supabase
        .from('doubts')
        .update({
          status: 'answered',
          teacher_response: response,
          answered_at: new Date().toISOString()
        })
        .eq('id', doubtId)

      if (!error) {
        setRespondingTo(null)
        setResponse('')
        fetchDoubts(activeTab)
      }
    } catch (err) {
      console.error('Error submitting response:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('teacher')
    navigate('/teacher/login')
  }

  if (!teacher) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-purple-600 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Welcome {teacher.name}</h1>
          <button
            onClick={handleLogout}
            className="bg-purple-700 px-4 py-2 rounded-lg hover:bg-purple-800 transition"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow-md mb-4">
          <div className="flex overflow-x-auto border-b border-gray-200">
            {SUBJECTS.map((subject) => (
              <button
                key={subject}
                onClick={() => handleTabChange(subject)}
                className={`px-6 py-4 font-medium whitespace-nowrap transition ${
                  activeTab === subject
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Pending Doubts - {activeTab}
          </h2>

          {loading ? (
            <p className="text-gray-600 text-center py-8">Loading doubts...</p>
          ) : doubts.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No pending doubts</p>
          ) : (
            <div className="space-y-4">
              {doubts.map((doubt) => (
                <div
                  key={doubt.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="mb-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-gray-800">
                          {doubt.student_name}
                        </p>
                        <p className="text-sm text-gray-600">Class {doubt.class}</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(doubt.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <p className="text-gray-800 whitespace-pre-wrap mb-3">
                      {doubt.doubt_text}
                    </p>
                    {doubt.photo_url && (
                      <img
                        src={doubt.photo_url}
                        alt="Doubt"
                        className="max-w-full h-auto rounded-lg border border-gray-200 mb-3"
                      />
                    )}
                  </div>

                  {respondingTo === doubt.id ? (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <textarea
                        value={response}
                        onChange={(e) => setResponse(e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none mb-3"
                        placeholder="Type your response here..."
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSubmitResponse(doubt.id)}
                          disabled={submitting || !response.trim()}
                          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition"
                        >
                          {submitting ? 'Submitting...' : 'Submit Response'}
                        </button>
                        <button
                          onClick={() => setRespondingTo(null)}
                          className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRespond(doubt.id)}
                      className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
                    >
                      Respond
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TeacherDashboard
