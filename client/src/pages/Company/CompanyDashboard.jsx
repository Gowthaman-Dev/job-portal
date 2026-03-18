import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const CompanyDashboard = () => {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [msg, setMsg] = useState('')
  const token = localStorage.getItem('token')

  const fetchMyJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/jobs/company/myjobs',
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setJobs(res.data.jobs)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => { fetchMyJobs() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job?')) return
    try {
      const res = await axios.delete(`http://localhost:5000/api/jobs/delete/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setMsg(res.data.msg)
      fetchMyJobs()
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error')
    }
  }

  const handleClose = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/jobs/close/${id}`, {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setMsg(res.data.msg)
      fetchMyJobs()
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error')
    }
  }

  const activeJobs = jobs.filter(j => j.is_active).length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Company Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">{activeJobs} active job{activeJobs !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={() => navigate('/company/post')}
            className="px-4 py-2.5 bg-black text-white text-sm rounded-lg hover:opacity-80 transition"
          >
            + Post New Job
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
            <p className="text-xs text-gray-500 mt-1">Total Jobs</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{activeJobs}</p>
            <p className="text-xs text-gray-500 mt-1">Active</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{jobs.reduce((a, j) => a + j.applicant_count, 0)}</p>
            <p className="text-xs text-gray-500 mt-1">Total Applications</p>
          </div>
        </div>

        {msg && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-lg mb-4">
            {msg}
          </div>
        )}

        {jobs.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-sm">No jobs posted yet.</p>
            <button
              onClick={() => navigate('/company/post')}
              className="mt-4 px-4 py-2 bg-black text-white text-sm rounded-lg hover:opacity-80 transition"
            >
              Post your first job
            </button>
          </div>
        )}

        {/* Job Cards */}
        <div className="space-y-4">
          {jobs.map((job) => {
            const daysLeft = Math.ceil((new Date(job.expires_at) - new Date()) / (1000 * 60 * 60 * 24))
            return (
              <div key={job._id} className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {job.company_image ? (
                      <img src={`http://localhost:5000/${job.company_image}`} alt="co" className="w-11 h-11 rounded-lg object-cover border border-gray-100" />
                    ) : (
                      <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center text-xl">🏢</div>
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900">{job.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">📍 {job.location} • {job.job_type} • {job.experience_level}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${job.is_active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}`}>
                    {job.is_active ? 'Active' : 'Closed'}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4 bg-gray-50 rounded-lg p-3">
                  <div className="text-center">
                    <p className="text-lg font-bold text-blue-600">{job.applicant_count}</p>
                    <p className="text-xs text-gray-400">Applied</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-purple-600">
                      {job.max_applicants > 0 ? job.max_applicants - job.applicant_count : '∞'}
                    </p>
                    <p className="text-xs text-gray-400">Spots Left</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-lg font-bold ${daysLeft <= 3 ? 'text-red-500' : 'text-amber-500'}`}>
                      {Math.max(daysLeft, 0)}
                    </p>
                    <p className="text-xs text-gray-400">Days Left</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => navigate(`/company/applicants/${job._id}`)}
                    className="text-xs px-3 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition"
                  >
                    👥 Applicants ({job.applicant_count})
                  </button>
                  <button
                    onClick={() => navigate(`/company/edit/${job._id}`)}
                    className="text-xs px-3 py-2 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition"
                  >
                    ✏ Edit
                  </button>
                  {job.is_active && (
                    <button
                      onClick={() => handleClose(job._id)}
                      className="text-xs px-3 py-2 bg-orange-50 text-orange-700 border border-orange-200 rounded-lg hover:bg-orange-100 transition"
                    >
                      ❌ Close
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="text-xs px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CompanyDashboard