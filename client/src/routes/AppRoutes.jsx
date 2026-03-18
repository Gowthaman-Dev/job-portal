import { Routes, Route, Navigate } from 'react-router-dom'
import Register from '../pages/Register'
import Login from '../pages/Login'
import JobList from '../pages/JobSeeker/JobList'
import JobDetail from '../pages/JobSeeker/JobDetail'
import MyApplications from '../pages/JobSeeker/MyApplications'
import Profile from '../pages/JobSeeker/Profile'
import CompanyDashboard from '../pages/Company/CompanyDashboard'
import PostJob from '../pages/Company/PostJob'
import EditJob from '../pages/Company/EditJob'
import ViewApplicants from '../pages/Company/ViewApplicants'

const PrivateRoute = ({ children }) => {
  return localStorage.getItem('token') ? children : <Navigate to="/login" />
}

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" />} />
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login />} />

    <Route path="/jobs" element={<PrivateRoute><JobList /></PrivateRoute>} />
    <Route path="/jobs/:id" element={<PrivateRoute><JobDetail /></PrivateRoute>} />
    <Route path="/my-applications" element={<PrivateRoute><MyApplications /></PrivateRoute>} />
    <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

    <Route path="/company" element={<PrivateRoute><CompanyDashboard /></PrivateRoute>} />
    <Route path="/company/post" element={<PrivateRoute><PostJob /></PrivateRoute>} />
    <Route path="/company/edit/:id" element={<PrivateRoute><EditJob /></PrivateRoute>} />
    <Route path="/company/applicants/:job_id" element={<PrivateRoute><ViewApplicants /></PrivateRoute>} />
  </Routes>
)

export default AppRoutes