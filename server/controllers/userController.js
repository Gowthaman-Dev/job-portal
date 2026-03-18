import User from '../models/userModel.js'

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    res.status(200).json({ user })
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching profile' })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const {
      name, phone, location, bio,
      skills, experience, education,
      linkedin, github, portfolio, company_name
    } = req.body

    const skillsArray = typeof skills === 'string'
      ? skills.split(',').map(s => s.trim()).filter(Boolean)
      : skills || []

    const updated = await User.findByIdAndUpdate(
      req.user.id,
      {
        name, phone, location, bio,
        skills: skillsArray, experience, education,
        linkedin, github, portfolio, company_name
      },
      { new: true }
    ).select('-password')

    res.status(200).json({ msg: 'Profile updated successfully', user: updated })
  } catch (err) {
    res.status(500).json({ msg: 'Update error' })
  }
}

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' })
    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { resume: req.file.path },
      { new: true }
    ).select('-password')
    res.status(200).json({ msg: 'Resume uploaded successfully', resume: req.file.path })
  } catch (err) {
    res.status(500).json({ msg: 'Upload error' })
  }
}

export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' })
    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { profile_pic: req.file.path },
      { new: true }
    ).select('-password')
    res.status(200).json({ msg: 'Profile picture updated', profile_pic: req.file.path })
  } catch (err) {
    res.status(500).json({ msg: 'Upload error' })
  }
}