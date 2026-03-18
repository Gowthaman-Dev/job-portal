import { Navigate } from 'react-router-dom'

const Dashboard = () => {
  const role = localStorage.getItem('role')
  if (role === 'company') return <Navigate to="/company" />
  return <Navigate to="/jobs" />
}

export default Dashboard