import { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const Section = ({ title, content }) => (
  <div className="mb-8">
    <h2 className="text-xl font-semibold mb-3">{title}</h2>
    <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{content}</p>
  </div>
)

const ListSection = ({ title, items }) => {
  if (!items || items.length === 0) return null
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-600">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

const JobDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [msg, setMsg] = useState('')
  const [msgType, setMsgType] = useState('success')
  const [applied, setApplied] = useState(false)
  const [loading, setLoading] = useState(false)
  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${id}`)
        setJob(res.data.job)
      } catch (err) {
        console.log(err)
      }
    }

    const checkApplied = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/applications/myapps',
          { headers: { Authorization: `Bearer ${token}` } }
        )
        const already = res.data.apps.some(app => app.job_id?._id === id)
        setApplied(already)
      } catch (err) {
        console.log(err)
      }
    }

    fetchJob()
    checkApplied()
  }, [id])

  const handleApply = async () => {
    setLoading(true)
    try {
      const res = await axios.post(
        'http://localhost:5000/api/applications/apply',
        { job_id: id },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setMsg(res.data.msg)
      setMsgType('success')
      setApplied(true)
      setJob(prev => ({ ...prev, applicant_count: prev.applicant_count + 1 }))
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error applying')
      setMsgType('error')
    }
    setLoading(false)
  }

  if (!job) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center h-64 text-gray-400 text-lg">
        Loading...
      </div>
    </div>
  )

  const daysLeft = Math.ceil((new Date(job.expires_at) - new Date()) / (1000 * 60 * 60 * 24))
  const isFull = job.max_applicants > 0 && job.applicant_count >= job.max_applicants

  // Parse responsibilities & benefits into array if stored as string
  const toList = (val) => {
    if (!val) return []
    if (Array.isArray(val)) return val
    return val.split('\n').map(s => s.replace(/^•\s*/, '').trim()).filter(Boolean)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-gray-100">

          {/* Back */}
          <button
            onClick={() => navigate('/jobs')}
            className="text-sm text-gray-400 hover:text-black mb-8 flex items-center gap-1 transition"
          >
            ← Back to Jobs
          </button>

          {/* Header */}
          <div className="flex items-center gap-5 mb-8">
            {job.company_image ? (
              <img
                src={`http://localhost:5000/${job.company_image}`}
                alt="logo"
                className="w-16 h-16 object-cover rounded-xl border border-gray-100"
              />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl">
                🏢
              </div>
            )}
            <div>
              <h1 className="text-3xl font-semibold text-gray-900">{job.title}</h1>
              <p className="text-gray-500 mt-1">{job.company}</p>
              <p className="text-sm text-gray-400 mt-1">
                📍 {job.location} • {job.work_mode}
              </p>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid md:grid-cols-3 gap-5 mb-10 text-sm bg-gray-50 p-6 rounded-2xl">
            <p><span className="font-medium text-gray-700">Experience:</span> <span className="text-gray-500">{job.experience_level}</span></p>
            <p><span className="font-medium text-gray-700">Salary:</span> <span className="text-gray-500">{job.salary || 'Not disclosed'}</span></p>
            <p><span className="font-medium text-gray-700">Job Type:</span> <span className="text-gray-500">{job.job_type}</span></p>
            <p><span className="font-medium text-gray-700">Work Mode:</span> <span className="text-gray-500">{job.work_mode}</span></p>
            <p><span className="font-medium text-gray-700">Openings:</span> <span className="text-gray-500">{job.openings}</span></p>
            <p><span className="font-medium text-gray-700">Max Applicants:</span> <span className="text-gray-500">{job.max_applicants > 0 ? job.max_applicants : 'Unlimited'}</span></p>
            <p><span className="font-medium text-gray-700">Applied:</span> <span className="text-blue-600 font-medium">{job.applicant_count}</span></p>
            <p><span className="font-medium text-gray-700">Days Left:</span> <span className={`font-medium ${daysLeft <= 3 ? 'text-red-500' : 'text-amber-500'}`}>{daysLeft} days</span></p>
            {job.last_date && (
              <p><span className="font-medium text-gray-700">Last Date:</span> <span className="text-red-500">{job.last_date}</span></p>
            )}
          </div>

          {/* Job Description */}
          {job.description && <Section title="Job Description" content={job.description} />}

          {/* Skills */}
          {job.skills_required?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">Skills Required</h2>
              <div className="flex flex-wrap gap-3">
                {job.skills_required.map((skill, index) => (
                  <span key={index} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Responsibilities */}
          {job.responsibilities && (
            <ListSection
              title="Responsibilities"
              items={toList(job.responsibilities)}
            />
          )}

          {/* Benefits */}
          {job.benefits && (
            <ListSection
              title="Benefits & Perks"
              items={toList(job.benefits)}
            />
          )}

          {/* About Company */}
          {job.company_about && (
            <Section title="About the Company" content={job.company_about} />
          )}

          {/* Apply Message */}
          {msg && (
            <div className={`p-4 rounded-xl text-sm mb-6 text-center font-medium ${msgType === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
              {msg}
            </div>
          )}

          {/* Apply Button */}
          <div className="text-center mt-10">
            {applied ? (
              <div className="inline-block px-8 py-3 bg-green-50 text-green-700 border border-green-200 rounded-xl text-sm font-medium">
                ✅ Already Applied
              </div>
            ) : isFull ? (
              <div className="inline-block px-8 py-3 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium">
                ❌ Applications Full
              </div>
            ) : (
              <button
                onClick={handleApply}
                disabled={loading}
                className="px-10 py-3 bg-black text-white rounded-xl text-sm font-medium hover:opacity-80 transition disabled:opacity-50"
              >
                {loading ? 'Applying...' : '🚀 Apply Now'}
              </button>
            )}
          </div>

        </div>
      </section>
    </div>
  )
}

export default JobDetail