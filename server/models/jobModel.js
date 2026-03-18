import mongoose from 'mongoose'

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  company_image: { type: String, default: '' },
  description: { type: String, required: true },
  location: { type: String, required: true },
  job_type: { type: String, enum: ['full-time', 'part-time', 'internship', 'remote'], default: 'full-time' },
  experience_level: { type: String, enum: ['fresher', '1-2 years', '2-5 years', '5+ years'], default: 'fresher' },
  salary: { type: String, default: 'Not disclosed' },
  skills_required: { type: [String], default: [] },
  openings: { type: Number, default: 1 },
  last_date: { type: String, default: '' },

  // Responsibilities & more info
  responsibilities: { type: String, default: '' },
  benefits: { type: String, default: '' },
  work_mode: { type: String, enum: ['onsite', 'remote', 'hybrid'], default: 'onsite' },
  company_about: { type: String, default: '' },

  posted_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  expires_at: {
    type: Date,
    default: () => new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
  },

  // NO hard limit — company sets their own limit, 0 = unlimited
  max_applicants: { type: Number, default: 0 },
  applicant_count: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true }
}, { timestamps: true })

export default mongoose.model('Job', jobSchema)