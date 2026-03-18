import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const JobList = () => {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [filters, setFilters] = useState({
    search: '', job_type: '', experience_level: '', location: ''
  })
  const name = localStorage.getItem('name') || 'User'

  const fetchJobs = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.search) params.append('search', filters.search)
      if (filters.job_type) params.append('job_type', filters.job_type)
      if (filters.experience_level) params.append('experience_level', filters.experience_level)
      if (filters.location) params.append('location', filters.location)
      const res = await axios.get(`http://localhost:5000/api/jobs?${params.toString()}`)
      setJobs(res.data.jobs)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => { fetchJobs() }, [filters])

  const handleFilterChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value })

  const clearFilters = () =>
    setFilters({ search: '', job_type: '', experience_level: '', location: '' })

  const hasFilters = filters.search || filters.job_type || filters.experience_level || filters.location

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Welcome back, {name} 👋
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Find your next opportunity</p>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <span className="absolute left-3 top-3 text-gray-400 text-sm">🔍</span>
          <input
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search jobs by title..."
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black bg-white"
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap gap-3 mb-6">
          <select
            name="experience_level"
            value={filters.experience_level}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-black"
          >
            <option value="">All Experience</option>
            <option value="fresher">🎓 Fresher</option>
            <option value="1-2 years">1-2 Years</option>
            <option value="2-5 years">2-5 Years</option>
            <option value="5+ years">5+ Years</option>
          </select>

          <select
            name="job_type"
            value={filters.job_type}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-black"
          >
            <option value="">All Job Types</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="internship">Internship</option>
            <option value="remote">Remote</option>
          </select>

          <input
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
            placeholder="📍 Location"
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-black"
          />

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm hover:bg-red-100 transition"
            >
              ✕ Clear
            </button>
          )}
        </div>

        {/* Result count */}
        <p className="text-sm text-gray-500 mb-4">
          {jobs.length} active job{jobs.length !== 1 ? 's' : ''} found
        </p>

        {/* Empty state */}
        {jobs.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm">No jobs found. Try different filters.</p>
          </div>
        )}

        {/* Job Cards */}
        <div className="space-y-4">
          {jobs.map((job) => {
            const daysLeft = Math.ceil((new Date(job.expires_at) - new Date()) / (1000 * 60 * 60 * 24))
            const isNew = (new Date() - new Date(job.createdAt)) / (1000 * 60 * 60 * 24) <= 2

            return (
              <div key={job._id} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 hover:shadow-sm transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {job.company_image ? (
                      <img
                        src={`http://localhost:5000/${job.company_image}`}
                        alt="company"
                        className="w-11 h-11 rounded-lg object-cover border border-gray-100"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center text-lg">
                        🏢
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900 text-base">{job.title}</h3>
                      <p className="text-gray-500 text-sm">{job.company}</p>
                    </div>
                  </div>
                  {isNew && (
                    <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-1 rounded-full font-medium">
                      New
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {job.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md">📍 {job.location}</span>
                  <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">💼 {job.job_type}</span>
                  <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-md">🎓 {job.experience_level}</span>
                  {job.salary && job.salary !== 'Not disclosed' && (
                    <span className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-md">💰 {job.salary}</span>
                  )}
                </div>

                {/* Skills */}
                {job.skills_required?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {job.skills_required.slice(0, 4).map((skill, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                    {job.skills_required.length > 4 && (
                      <span className="text-xs text-gray-400 px-2 py-0.5">
                        +{job.skills_required.length - 4} more
                      </span>
                    )}
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className={daysLeft <= 3 ? 'text-red-500 font-medium' : ''}>
                      ⏱ {daysLeft}d left
                    </span>
                    <span>
                      👥 {job.applicant_count} applied
                      {job.max_applicants > 0 ? ` / ${job.max_applicants}` : ''}
                    </span>
                  </div>
                  <button
                    onClick={() => navigate(`/jobs/${job._id}`)}
                    className="px-4 py-2 bg-black text-white text-sm rounded-lg hover:opacity-80 transition"
                  >
                    View Job →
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

export default JobList