import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['seeker', 'company'], default: 'seeker' },
  company_name: { type: String, default: '' },

  // Profile fields
  phone: { type: String, default: '' },
  location: { type: String, default: '' },
  bio: { type: String, default: '' },
  skills: { type: [String], default: [] },
  experience: { type: String, default: '' },   // fresher / 1yr / 2yr etc
  education: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  github: { type: String, default: '' },
  portfolio: { type: String, default: '' },
  profile_pic: { type: String, default: '' },
  resume: { type: String, default: '' }
}, { timestamps: true })

export default mongoose.model('User', userSchema)