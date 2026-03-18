import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const EditJob = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [form, setForm] = useState({
    title: '', description: '', location: '',
    job_type: 'full-time', experience_level: 'fresher',
    salary: '', skills_required: '', openings: 1,
    last_date: '', max_applicants: '',
    responsibilities: '', benefits: '',
    work_mode: 'onsite', company_about: ''
  })
  const [msg, setMsg] = useState('')
  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${id}`)
        const job = res.data.job
        setForm({
          title: job.title || '',
          description: job.description || '',
          location: job.location || '',
          job_type: job.job_type || 'full-time',
          experience_level: job.experience_level || 'fresher',
          salary: job.salary || '',
          skills_required: job.skills_required?.join(', ') || '',
          openings: job.openings || 1,
          last_date: job.last_date || '',
          max_applicants: job.max_applicants || '',
          responsibilities: job.responsibilities || '',
          benefits: job.benefits || '',
          work_mode: job.work_mode || 'onsite',
          company_about: job.company_about || ''
        })
      } catch (err) {
        console.log(err)
      }
    }
    fetchJob()
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.put(`http://localhost:5000/api/jobs/update/${id}`, form,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      alert(res.data.msg)
      navigate('/company')
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Update error')
    }
  }

  const inputCls = "w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black bg-white"
  const labelCls = "block text-sm font-medium text-gray-700 mb-1.5"
  const sectionCls = "text-sm font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 mt-6"

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button onClick={() => navigate('/company')} className="text-sm text-gray-500 hover:text-black mb-6 flex items-center gap-1 transition">
          ← Back
        </button>
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Job</h1>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <form onSubmit={handleSubmit}>

            <p className={sectionCls}>Job Details</p>
            <div className="mb-4">
              <label className={labelCls}>Job Title *</label>
              <input name="title" value={form.title} onChange={handleChange} required className={inputCls} />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Location *</label>
                <input name="location" value={form.location} onChange={handleChange} required className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Work Mode</label>
                <select name="work_mode" value={form.work_mode} onChange={handleChange} className={inputCls}>
                  <option value="onsite">Onsite</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Job Type</label>
                <select name="job_type" value={form.job_type} onChange={handleChange} className={inputCls}>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="internship">Internship</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Experience Level</label>
                <select name="experience_level" value={form.experience_level} onChange={handleChange} className={inputCls}>
                  <option value="fresher">Fresher</option>
                  <option value="1-2 years">1-2 Years</option>
                  <option value="2-5 years">2-5 Years</option>
                  <option value="5+ years">5+ Years</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Salary</label>
                <input name="salary" value={form.salary} onChange={handleChange} placeholder="3-5 LPA" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Openings</label>
                <input name="openings" type="number" value={form.openings} onChange={handleChange} min={1} className={inputCls} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Last Date</label>
                <input name="last_date" type="date" value={form.last_date} onChange={handleChange} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Max Applicants <span className="text-gray-400 font-normal">(blank = unlimited)</span></label>
                <input name="max_applicants" type="number" value={form.max_applicants} onChange={handleChange} placeholder="Unlimited" className={inputCls} />
              </div>
            </div>

            <div className="mb-4">
              <label className={labelCls}>Skills Required <span className="text-gray-400 font-normal">(comma separated)</span></label>
              <input name="skills_required" value={form.skills_required} onChange={handleChange} className={inputCls} />
              {form.skills_required && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.skills_required.split(',').map((s, i) => s.trim() && (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">{s.trim()}</span>
                  ))}
                </div>
              )}
            </div>

            <p className={sectionCls}>Descriptions</p>
            <div className="mb-4">
              <label className={labelCls}>Job Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={4} className={inputCls} />
            </div>
            <div className="mb-4">
              <label className={labelCls}>Responsibilities</label>
              <textarea name="responsibilities" value={form.responsibilities} onChange={handleChange} rows={4} className={inputCls} />
            </div>
            <div className="mb-4">
              <label className={labelCls}>Benefits & Perks</label>
              <textarea name="benefits" value={form.benefits} onChange={handleChange} rows={3} className={inputCls} />
            </div>

            <p className={sectionCls}>Company Info</p>
            <div className="mb-6">
              <label className={labelCls}>About Company</label>
              <textarea name="company_about" value={form.company_about} onChange={handleChange} rows={3} className={inputCls} />
            </div>

            {msg && <p className="text-red-500 text-sm mb-4">{msg}</p>}

            <div className="flex gap-3">
              <button type="submit" className="flex-1 py-3 bg-black text-white rounded-lg text-sm font-medium hover:opacity-80 transition">
                Save Changes
              </button>
              <button type="button" onClick={() => navigate('/company')} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditJob