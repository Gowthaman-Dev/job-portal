import express from 'express'
import { applyJob, getMyApplications, getJobApplicants } from '../controllers/applicationController.js'
import { verifyToken, isCompany } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/apply', verifyToken, applyJob)
router.get('/myapps', verifyToken, getMyApplications)
router.get('/applicants/:job_id', verifyToken, isCompany, getJobApplicants)

export default router