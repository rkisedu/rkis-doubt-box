import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../config/supabase'
import { uploadToCloudinary } from '../../config/cloudinary'

const SUBJECTS = ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English']

function SubmitDoubt() {
  const [student, setStudent] = useState(null)
  const [subject, setSubject] = useState('')
  const [doubtText, setDoubtText] = useState('')
  const [photo, setPhoto] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const studentData = localStorage.getItem('student')
    if (!studentData) {
      navigate('/student/login')
      return
    }
    setStudent(JSON.parse(studentData))
  }, [navigate])

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      let photoUrl = null

      if (photo) {
        photoUrl = await uploadToCloudinary(photo)
        if (!photoUrl) {
          console.warn('Photo upload failed, continuing without photo')
        }
      }

      const { error: insertError } = await supabase.from('doubts').insert([
        {
          student_id: student.id,
          student_name: student.name,
          class: student.class,
          subject: subject,
          doubt_text: doubtText,
          photo_url: photoUrl,
          status: 'pending'
        }
      ])

      if (insertError) throw insertError

      setSuccess(true)
      setTimeout(() => {
        navigate('/student/home')
      }, 2000)
    } catch (err) {
      setError('Failed to submit doubt. Please try again.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (!student) return null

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
          <h1 className="text-xl font-bold">Submit New Doubt</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          {success ? (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-6 rounded-lg text-center">
              <p className="text-lg font-medium mb-2">Doubt submitted successfully!</p>
              <p>Teachers will respond within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Select Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  required
                >
                  <option value="">Choose a subject</option>
                  {SUBJECTS.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Write your doubt
                </label>
                <textarea
                  value={doubtText}
                  onChange={(e) => setDoubtText(e.target.value)}
                  maxLength={500}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg resize-none"
                  placeholder="Describe your doubt in detail..."
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  {doubtText.length}/500 characters
                </p>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Upload Photo (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {photo && (
                  <p className="text-sm text-green-600 mt-2">
                    Photo selected: {photo.name}
                  </p>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-medium text-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
              >
                {loading ? 'Submitting...' : 'Submit Doubt'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default SubmitDoubt
