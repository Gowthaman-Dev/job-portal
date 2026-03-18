import { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from '../../components/Navbar'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [msg, setMsg] = useState('')
  const [msgType, setMsgType] = useState('success')
  const [form, setForm] = useState({
    name: '', phone: '', location: '', bio: '',
    skills: '', experience: '', education: '',
    linkedin: '', github: '', portfolio: ''
  })
  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/user/profile',
          { headers: { Authorization: `Bearer ${token}` } }
        )
        const u = res.data.user
        setUser(u)
        setForm({
          name: u.name || '', phone: u.phone || '',
          location: u.location || '', bio: u.bio || '',
          skills: u.skills?.join(', ') || '',
          experience: u.experience || '', education: u.education || '',
          linkedin: u.linkedin || '', github: u.github || '',
          portfolio: u.portfolio || ''
        })
      } catch (err) {
        console.log(err)
      }
    }
    fetchProfile()
  }, [])

  const showMsg = (text, type = 'success') => {
    setMsg(text)
    setMsgType(type)
    setTimeout(() => setMsg(''), 3000)
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.put('http://localhost:5000/api/user/update', form,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setUser(res.data.user)
      showMsg(res.data.msg)
    } catch (err) {
      showMsg(err.response?.data?.msg || 'Error', 'error')
    }
  }

  const handleProfilePic = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('profile_pic', file)
    try {
      const res = await axios.post('http://localhost:5000/api/user/profile-pic', formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } }
      )
      setUser(prev => ({ ...prev, profile_pic: res.data.profile_pic }))
      showMsg(res.data.msg)
    } catch (err) {
      showMsg('Upload failed', 'error')
    }
  }

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('resume', file)
    try {
      const res = await axios.post('http://localhost:5000/api/user/resume', formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } }
      )
      setUser(prev => ({ ...prev, resume: res.data.resume }))
      showMsg(res.data.msg)
    } catch (err) {
      showMsg('Resume upload failed', 'error')
    }
  }

  if (!user) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center h-64 text-gray-400">Loading...</div>
    </div>
  )

  const inputCls = "w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black bg-white"
  const labelCls = "block text-sm font-medium text-gray-700 mb-1.5"
  const sectionCls = "text-sm font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 mt-6"

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">My Profile</h1>

        {/* Profile Pic Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4 flex items-center gap-5">
          {user.profile_pic ? (
            <img
              src={`http://localhost:5000/${user.profile_pic}`}
              alt="profile"
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center text-3xl font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="font-semibold text-gray-900 text-lg">{user.name}</h2>
            <p className="text-gray-500 text-sm mb-3">{user.email}</p>
            <label className="cursor-pointer text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition">
              📷 Change Photo
              <input type="file" accept="image/*" onChange={handleProfilePic} className="hidden" />
            </label>
          </div>
        </div>

        {msg && (
          <div className={`p-3 rounded-lg text-sm mb-4 ${msgType === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
            {msg}
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
          <form onSubmit={handleUpdate}>
            <p className={sectionCls}>Basic Information</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9876543210" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Location</label>
                <input name="location" value={form.location} onChange={handleChange} placeholder="Chennai, Tamil Nadu" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Experience</label>
                <select name="experience" value={form.experience} onChange={handleChange} className={inputCls}>
                  <option value="">Select</option>
                  <option value="fresher">Fresher</option>
                  <option value="1-2 years">1-2 Years</option>
                  <option value="2-5 years">2-5 Years</option>
                  <option value="5+ years">5+ Years</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className={labelCls}>Bio</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} placeholder="Tell companies about yourself..." className={inputCls} />
            </div>

            <p className={sectionCls}>Education & Skills</p>
            <div className="mb-4">
              <label className={labelCls}>Education</label>
              <input name="education" value={form.education} onChange={handleChange} placeholder="B.E Computer Science - Anna University 2024" className={inputCls} />
            </div>
            <div className="mb-4">
              <label className={labelCls}>Skills <span className="text-gray-400 font-normal">(comma separated)</span></label>
              <input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, MongoDB" className={inputCls} />
              {form.skills && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.skills.split(',').map((s, i) => s.trim() && (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">{s.trim()}</span>
                  ))}
                </div>
              )}
            </div>

            <p className={sectionCls}>Social Links</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>LinkedIn</label>
                <input name="linkedin" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>GitHub</label>
                <input name="github" value={form.github} onChange={handleChange} placeholder="https://github.com/..." className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Portfolio</label>
                <input name="portfolio" value={form.portfolio} onChange={handleChange} placeholder="https://yoursite.com" className={inputCls} />
              </div>
            </div>

            <button type="submit" className="w-full py-3 bg-black text-white rounded-lg text-sm font-medium hover:opacity-80 transition">
              Save Profile
            </button>
          </form>
        </div>

        {/* Resume Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="font-semibold text-gray-900 mb-4">📎 Resume</h3>
          {user.resume ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="text-sm font-medium text-gray-800">Resume uploaded</p>
                  <p className="text-xs text-gray-400">PDF / DOC</p>
                </div>
              </div>
              <div className="flex gap-2">
                <a
                  href={`http://localhost:5000/${user.resume}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs px-3 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition"
                >
                  View
                </a>
                <label className="text-xs px-3 py-2 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200 transition">
                  Update
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="hidden" />
                </label>
              </div>
            </div>
          ) : (
            <label className="block border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-gray-400 transition">
              <p className="text-2xl mb-2">📤</p>
              <p className="text-sm text-gray-500">Click to upload Resume</p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX supported</p>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="hidden" />
            </label>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile