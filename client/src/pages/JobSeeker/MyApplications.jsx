import { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from '../../components/Navbar'

const MyApplications = () => {
  const [apps, setApps] = useState([])

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:5000/api/applications/myapps',
          { headers: { Authorization: `Bearer ${token}` } }
        )
        setApps(res.data.apps)
      } catch (err) {
        console.log(err)
      }
    }
    fetchApps()
  }, [])

  const statusColor = (status) => {
    if (status === 'applied') return 'bg-blue-50 text-blue-700 border-blue-200'
    if (status === 'reviewed') return 'bg-yellow-50 text-yellow-700 border-yellow-200'
    if (status === 'rejected') return 'bg-red-50 text-red-600 border-red-200'
    return 'bg-gray-100 text-gray-600'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">My Applications</h1>
        <p className="text-sm text-gray-500 mb-6">Track all your job applications</p>

        {apps.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-sm">You haven't applied to any jobs yet.</p>
          </div>
        )}

        <div className="space-y-4">
          {apps.map((app) => {
            const job = app.job_id
            if (!job) return null
            const daysLeft = Math.ceil((new Date(job.expires_at) - new Date()) / (1000 * 60 * 60 * 24))
            return (
              <div key={app._id} className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {job.company_image ? (
                      <img src={`http://localhost:5000/${job.company_image}`} alt="co" className="w-10 h-10 rounded-lg object-cover border border-gray-100" />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">🏢</div>
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">{job.title}</h3>
                      <p className="text-xs text-gray-500">{job.company} • {job.location}</p>
                    </div>
                  </div>
                  <span className={`text-xs border px-2 py-1 rounded-full font-medium ${statusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">💼 {job.job_type}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">🎓 {job.experience_level}</span>
                  <span className={`text-xs px-2 py-1 rounded-md ${job.is_active ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                    {job.is_active ? `Active • ${daysLeft}d left` : 'Closed'}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-400">
                    Applied on {new Date(app.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                  <p className="text-xs text-gray-500">
                    👥 {job.applicant_count}{job.max_applicants > 0 ? `/${job.max_applicants}` : ''} applicants
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MyApplications