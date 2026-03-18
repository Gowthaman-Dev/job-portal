import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema({
  job_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['applied', 'reviewed', 'rejected'], default: 'applied' }
}, { timestamps: true })

export default mongoose.model('Application', applicationSchema)