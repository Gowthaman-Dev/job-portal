const JobCard = ({ job, onClick }) => {
  const daysLeft = Math.ceil((new Date(job.expires_at) - new Date()) / (1000 * 60 * 60 * 24))
  const isNew = (new Date() - new Date(job.createdAt)) / (1000 * 60 * 60 * 24) <= 2

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 hover:shadow-sm transition cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {job.company_image ? (
            <img src={`http://localhost:5000/${job.company_image}`} alt="company" className="w-11 h-11 rounded-lg object-cover border border-gray-100" />
          ) : (
            <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center text-lg">🏢</div>
          )}
          <div>
            <h3 className="font-semibold text-gray-900 text-base">{job.title}</h3>
            <p className="text-gray-500 text-sm">{job.company}</p>
          </div>
        </div>
        {isNew && (
          <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-1 rounded-full font-medium">New</span>
        )}
      </div>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{job.description}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md">📍 {job.location}</span>
        <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">💼 {job.job_type}</span>
        <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-md">🎓 {job.experience_level}</span>
        {job.salary && job.salary !== 'Not disclosed' && (
          <span className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-md">💰 {job.salary}</span>
        )}
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex gap-4 text-xs text-gray-500">
          <span className={daysLeft <= 3 ? 'text-red-500 font-medium' : ''}>⏱ {daysLeft}d left</span>
          <span>👥 {job.applicant_count} applied</span>
        </div>
        <span className="text-xs text-blue-600 font-medium">View Job →</span>
      </div>
    </div>
  )
}

export default JobCard