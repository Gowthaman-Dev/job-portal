import { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const ViewApplicants = () => {
  const { job_id } = useParams()
  const navigate = useNavigate()
  const [applicants, setApplicants] = useState([])
  const [job, setJob] = useState(null)
  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/applications/applicants/${job_id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        )
        setApplicants(res.data.applicants)
        setJob(res.data.job)
      } catch (err) {
        console.log(err)
      }
    }
    fetchApplicants()
  }, [job_id])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <button onClick={() => navigate('/company')} className="text-sm text-gray-500 hover:text-black mb-6 flex items-center gap-1 transition">
          ← Back to Dashboard
        </button>

        {/* Job Summary */}
        {job && (
          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-semibold text-gray-900 text-lg">{job.title}</h2>
                <p className="text-sm text-gray-500 mt-1">📍 {job.location} • 💼 {job.job_type} • 🎓 {job.experience_level}</p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${job.is_active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}`}>
                {job.is_active ? 'Active' : 'Closed'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 bg-gray-50 rounded-lg p-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{applicants.length}</p>
                <p className="text-xs text-gray-400">Total Applicants</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">
                  {job.max_applicants > 0 ? job.max_applicants - job.applicant_count : '∞'}
                </p>
                <p className="text-xs text-gray-400">{job.max_applicants > 0 ? 'Spots Left' : 'Unlimited'}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-500">
                  {Math.max(Math.ceil((new Date(job.expires_at) - new Date()) / (1000 * 60 * 60 * 24)), 0)}
                </p>
                <p className="text-xs text-gray-400">Days Left</p>
              </div>
            </div>
          </div>
        )}

        <h2 className="font-semibold text-gray-900 mb-4">All Applicants ({applicants.length})</h2>

        {applicants.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-sm">No applicants yet.</p>
          </div>
        )}

        <div className="space-y-3">
          {applicants.map((app, index) => {
            const user = app.user_id
            if (!user) return null
            return (
              <div key={app._id} className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {user.profile_pic ? (
                      <img src={`http://localhost:5000/${user.profile_pic}`} alt="profile" className="w-12 h-12 rounded-full object-cover border-2 border-gray-100" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-bold">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">#{index + 1} {user.name}</p>
                      <p className="text-xs text-gray-500">📧 {user.email}</p>
                      {user.phone && <p className="text-xs text-gray-500">📞 {user.phone}</p>}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded-full">{app.status}</span>
                    <p className="text-xs text-gray-400 mt-1">{new Date(app.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {user.experience && <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-md">🎓 {user.experience}</span>}
                  {user.education && <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">📚 {user.education}</span>}
                </div>

                {user.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {user.skills.map((skill, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{skill}</span>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 flex-wrap pt-2 border-t border-gray-100">
                  {user.resume && (
                    <a href={`http://localhost:5000/${user.resume}`} target="_blank" rel="noreferrer"
                      className="text-xs px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition">
                      📄 Resume
                    </a>
                  )}
                  {user.linkedin && (
                    <a href={user.linkedin} target="_blank" rel="noreferrer"
                      className="text-xs px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition">
                      💼 LinkedIn
                    </a>
                  )}
                  {user.github && (
                    <a href={user.github} target="_blank" rel="noreferrer"
                      className="text-xs px-3 py-1.5 bg-gray-100 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-200 transition">
                      🐙 GitHub
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ViewApplicants