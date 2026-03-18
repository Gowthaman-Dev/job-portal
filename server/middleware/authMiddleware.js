import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ msg: 'No token provided' })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ msg: 'Invalid token' })
  }
}

export const isCompany = (req, res, next) => {
  if (req.user.role !== 'company')
    return res.status(403).json({ msg: 'Only companies can do this' })
  next()
}