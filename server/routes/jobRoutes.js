import express from 'express'
import {
  postJob, getAllJobs, getJobById,
  getMyJobs, deleteJob, closeJob, updateJob
} from '../controllers/jobController.js'
import { verifyToken, isCompany } from '../middleware/authMiddleware.js'
import upload from '../middleware/uploadMiddleware.js'

const router = express.Router()

router.post('/post', verifyToken, isCompany, upload.single('company_image'), postJob)
router.get('/company/myjobs', verifyToken, isCompany, getMyJobs)
router.get('/:id', getJobById)
router.get('/', getAllJobs)
router.delete('/delete/:id', verifyToken, isCompany, deleteJob)
router.put('/close/:id', verifyToken, isCompany, closeJob)
router.put('/update/:id', verifyToken, isCompany, updateJob)

export default router