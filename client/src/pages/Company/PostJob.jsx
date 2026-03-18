import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const PostJob = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '', description: '', location: '',
    job_type: 'full-time', experience_level: 'fresher',
    salary: '', skills_required: '', openings: 1,
    last_date: '', max_applicants: '',
    responsibilities: '', benefits: '',
    work_mode: 'onsite', company_about: ''
  })
  const [companyImage, setCompanyImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [msg, setMsg] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) { setCompanyImage(file); setImagePreview(URL.createObjectURL(file)) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const formData = new FormData()
      Object.keys(form).forEach(key => formData.append(key, form[key]))
      if (companyImage) formData.append('company_image', companyImage)
      const res = await axios.post('http://localhost:5000/api/jobs/post', formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } }
      )
      alert(res.data.msg)
      navigate('/company')
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error posting job')
    }
  }

  const inputCls = "w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black bg-white"
  const labelCls = "block text-sm font-medium text-gray-700 mb-1.5"
  const sectionCls = "text-sm font-semibold text-blue-800 border-b-2 border-gray-100 pb-2 mb-4 mt-6"

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button onClick={() => navigate('/company')} className="text-sm text-gray-500 hover:text-black mb-6 flex items-center gap-1 transition">
          ← Back
        </button>
        <h1 className="text-2xl font-semibold text-gray-900">Post New Job</h1>
        <p className="text-sm text-gray-500 mb-6 mt-1">Job auto-expires in 15 days</p>

        <form onSubmit={handleSubmit}>

          {/* Company Info */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
            <p className={sectionCls}>🏢 Company Info</p>
            <div className="flex items-center gap-4 mb-4">
              {imagePreview ? (
                <img src={imagePreview} alt="preview" className="w-16 h-16 rounded-xl object-cover border border-gray-200" />
              ) : (
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl">🏢</div>
              )}
              <label className="cursor-pointer text-sm bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-lg hover:bg-blue-100 transition">
                📷 Upload Logo
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
            <label className={labelCls}>About Company</label>
            <textarea name="company_about" value={form.company_about} onChange={handleChange} rows={3}
              placeholder="Tell candidates about your company, culture, mission..."
              className={inputCls} />
          </div>

          {/* Job Details */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
            <p className={sectionCls}>📋 Job Details</p>

            <div className="mb-4">
              <label className={labelCls}>Job Title *</label>
              <input name="title" onChange={handleChange} required placeholder="e.g. Frontend Developer" className={inputCls} />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Location *</label>
                <input name="location" onChange={handleChange} required placeholder="Chennai / Remote" className={inputCls} />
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
                <label className={labelCls}>Job Type *</label>
                <select name="job_type" value={form.job_type} onChange={handleChange} className={inputCls}>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="internship">Internship</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Experience Level *</label>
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
                <label className={labelCls}>Salary / Package</label>
                <input name="salary" onChange={handleChange} placeholder="e.g. 3-5 LPA" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Openings</label>
                <input name="openings" type="number" value={form.openings} onChange={handleChange} min={1} className={inputCls} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Last Date to Apply</label>
                <input name="last_date" type="date" onChange={handleChange} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Max Applicants <span className="text-gray-400 font-normal">(blank = unlimited)</span></label>
                <input name="max_applicants" type="number" value={form.max_applicants} onChange={handleChange} min={1} placeholder="Unlimited" className={inputCls} />
              </div>
            </div>

            <div>
              <label className={labelCls}>Skills Required <span className="text-gray-400 font-normal">(comma separated)</span></label>
              <input name="skills_required" onChange={handleChange} placeholder="React, Node.js, MongoDB" className={inputCls} />
              {form.skills_required && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.skills_required.split(',').map((s, i) => s.trim() && (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">{s.trim()}</span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Descriptions */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
            <p className={sectionCls}>📝 Job Description</p>

            <div className="mb-4">
              <label className={labelCls}>Job Description * <span className="text-gray-400 font-normal">(role overview)</span></label>
              <textarea name="description" onChange={handleChange} required rows={5}
                placeholder="Describe the role, what the candidate will work on..."
                className={inputCls} />
            </div>

            <div className="mb-4">
              <label className={labelCls}>Responsibilities <span className="text-gray-400 font-normal">(day to day tasks)</span></label>
              <textarea name="responsibilities" onChange={handleChange} rows={5}
                placeholder="• Build and maintain React components&#10;• Work with REST APIs&#10;• Collaborate with design team..."
                className={inputCls} />
            </div>

            <div>
              <label className={labelCls}>Benefits & Perks <span className="text-gray-400 font-normal">(what you offer)</span></label>
              <textarea name="benefits" onChange={handleChange} rows={4}
                placeholder="• Health insurance&#10;• Flexible work hours&#10;• 5 days work week..."
                className={inputCls} />
            </div>
          </div>

          {msg && <p className="text-red-500 text-sm mb-4">{msg}</p>}

          <div className="flex gap-3">
            <button type="submit" className="flex-1 py-3 bg-black text-white rounded-lg text-sm font-medium hover:opacity-80 transition">
              🚀 Post Job
            </button>
            <button type="button" onClick={() => navigate('/company')} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition">
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default PostJob