import mongoose from 'mongoose'

const connectdb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL)
    console.log(`MongoDB connected: ${conn.connection.host}`)
  } catch (error) {
    console.log('MongoDB error:', error)
    process.exit(1)
  }
}
export default connectdb
