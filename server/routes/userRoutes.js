import express from 'express'
import { getProfile, updateProfile, uploadResume, uploadProfilePic } from '../controllers/userController.js'
import { verifyToken } from '../middleware/authMiddleware.js'
import upload from '../middleware/uploadMiddleware.js'

const router = express.Router()

router.get('/profile', verifyToken, getProfile)
router.put('/update', verifyToken, updateProfile)
router.post('/resume', verifyToken, upload.single('resume'), uploadResume)
router.post('/profile-pic', verifyToken, upload.single('profile_pic'), uploadProfilePic)

export default router