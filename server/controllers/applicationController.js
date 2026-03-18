import Application from '../models/applicationModel.js'
import Job from '../models/jobModel.js'

export const applyJob = async (req, res) => {
  try {
    const { job_id } = req.body
    const job = await Job.findById(job_id)

    if (!job || !job.is_active)
      return res.status(400).json({ msg: 'Job is not active or has expired' })

    // Only check limit if company set one (max_applicants > 0)
    if (job.max_applicants > 0 && job.applicant_count >= job.max_applicants)
      return res.status(400).json({ msg: 'Application limit reached for this job' })

    const alreadyApplied = await Application.findOne({ job_id, user_id: req.user.id })
    if (alreadyApplied)
      return res.status(400).json({ msg: 'You already applied for this job' })

    await Application.create({ job_id, user_id: req.user.id })
    await Job.findByIdAndUpdate(job_id, { $inc: { applicant_count: 1 } })

    res.status(201).json({ msg: 'Applied successfully!' })
  } catch (err) {
    res.status(500).json({ msg: 'Apply error' })
  }
}

export const getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ user_id: req.user.id })
      .populate('job_id', 'title company location is_active expires_at applicant_count max_applicants job_type experience_level company_image')
      .sort({ createdAt: -1 })
    res.status(200).json({ apps })
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching applications' })
  }
}

export const getJobApplicants = async (req, res) => {
  try {
    const { job_id } = req.params

    const job = await Job.findOne({ _id: job_id, posted_by: req.user.id })
    if (!job) return res.status(404).json({ msg: 'Job not found or not yours' })

    const applicants = await Application.find({ job_id })
      .populate('user_id', 'name email resume profile_pic phone skills experience education linkedin github')
      .sort({ createdAt: -1 })

    res.status(200).json({ applicants, job })
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching applicants' })
  }
}