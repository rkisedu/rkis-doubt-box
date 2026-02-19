import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../config/supabase'

function DoubtDetails() {
  const [doubt, setDoubt] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const studentData = localStorage.getItem('student')
    if (!studentData) {
      navigate('/student/login')
      return
    }
    fetchDoubtDetails()
  }, [id, navigate])

  const fetchDoubtDetails = async () => {
    try {
      const { data, error } = await supabase
        .from('doubts')
        .select('*')
        .eq('id', id)
        .single()

      if (!error && data) {
        setDoubt(data)
      }
    } catch (err) {
      console.error('Error fetching doubt:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    )
  }

  if (!doubt) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Doubt not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center">
          <button
            onClick={() => navigate('/student/home')}
            className="mr-4 text-2xl"
          >
            ←
          </button>
          <h1 className="text-xl font-bold">Doubt Details</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-bold text-blue-600">{doubt.subject}</h2>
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

          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">Your Doubt:</p>
            <p className="text-gray-800 whitespace-pre-wrap">{doubt.doubt_text}</p>
          </div>

          {doubt.photo_url && (
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">Attached Photo:</p>
              <img
                src={doubt.photo_url}
                alt="Doubt"
                className="max-w-full h-auto rounded-lg border border-gray-200"
              />
            </div>
          )}

          <p className="text-sm text-gray-500">
            Submitted on:{' '}
            {new Date(doubt.created_at).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>

        {doubt.status === 'answered' && doubt.teacher_response && (
          <div className="bg-green-50 border border-green-200 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-green-800 mb-3">Teacher's Response</h3>
            <p className="text-gray-800 whitespace-pre-wrap">{doubt.teacher_response}</p>
            {doubt.answered_at && (
              <p className="text-sm text-gray-600 mt-3">
                Answered on:{' '}
                {new Date(doubt.answered_at).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default DoubtDetails
