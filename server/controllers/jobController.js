import Job from '../models/jobModel.js'

export const postJob = async (req, res) => {
  try {
    const {
      title, description, location,
      job_type, experience_level, salary,
      skills_required, openings, last_date,
      max_applicants, responsibilities,
      benefits, work_mode, company_about
    } = req.body

    const skillsArray = typeof skills_required === 'string'
      ? skills_required.split(',').map(s => s.trim()).filter(Boolean)
      : skills_required || []

    const job = await Job.create({
      title, description, location,
      job_type, experience_level, salary,
      skills_required: skillsArray,
      openings: openings || 1,
      last_date,
      responsibilities,
      benefits,
      work_mode,
      company_about,
      company: req.user.name,
      company_image: req.file ? req.file.path : '',
      posted_by: req.user.id,
      max_applicants: max_applicants ? Number(max_applicants) : 0
    })

    res.status(201).json({ msg: 'Job posted successfully', job })
  } catch (err) {
    console.log(err)
    res.status(500).json({ msg: 'Post job error' })
  }
}

export const getAllJobs = async (req, res) => {
  try {
    const { search, job_type, experience_level, location } = req.query
    const now = new Date()

    // Only expire by date — NOT by applicant count (company sets their own limit)
    await Job.updateMany({ expires_at: { $lt: now } }, { is_active: false })

    let filter = { is_active: true }
    if (search) filter.title = { $regex: search, $options: 'i' }
    if (job_type) filter.job_type = job_type
    if (experience_level) filter.experience_level = experience_level
    if (location) filter.location = { $regex: location, $options: 'i' }

    const jobs = await Job.find(filter).sort({ createdAt: -1 })
    res.status(200).json({ jobs })
  } catch (err) {
    res.status(500).json({ msg: 'Fetch jobs error' })
  }
}

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ msg: 'Job not found' })
    res.status(200).json({ job })
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching job' })
  }
}

export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ posted_by: req.user.id }).sort({ createdAt: -1 })
    res.status(200).json({ jobs })
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching your jobs' })
  }
}

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, posted_by: req.user.id })
    if (!job) return res.status(404).json({ msg: 'Job not found or not yours' })
    await Job.findByIdAndDelete(req.params.id)
    res.status(200).json({ msg: 'Job deleted successfully' })
  } catch (err) {
    res.status(500).json({ msg: 'Delete error' })
  }
}

export const closeJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, posted_by: req.user.id })
    if (!job) return res.status(404).json({ msg: 'Job not found' })
    job.is_active = false
    await job.save()
    res.status(200).json({ msg: 'Job closed successfully' })
  } catch (err) {
    res.status(500).json({ msg: 'Close error' })
  }
}

export const updateJob = async (req, res) => {
  try {
    const {
      title, description, location,
      job_type, experience_level, salary,
      skills_required, openings, last_date,
      max_applicants, responsibilities,
      benefits, work_mode, company_about
    } = req.body

    const skillsArray = typeof skills_required === 'string'
      ? skills_required.split(',').map(s => s.trim()).filter(Boolean)
      : skills_required || []

    const job = await Job.findOne({ _id: req.params.id, posted_by: req.user.id })
    if (!job) return res.status(404).json({ msg: 'Job not found' })

    const updated = await Job.findByIdAndUpdate(
      req.params.id,
      {
        title, description, location,
        job_type, experience_level, salary,
        skills_required: skillsArray,
        openings, last_date, max_applicants: max_applicants ? Number(max_applicants) : 0,
        responsibilities, benefits, work_mode, company_about
      },
      { new: true }
    )
    res.status(200).json({ msg: 'Job updated successfully', job: updated })
  } catch (err) {
    res.status(500).json({ msg: 'Update error' })
  }
}