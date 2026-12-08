import mongoose from 'mongoose'

import { MONGODB_URI } from './config.js'

export const connectToDatabase = async () => {
  mongoose.set('strictQuery', false)
  await mongoose.connect(MONGODB_URI)
  console.log('connected to MongoDB')
}

export const disconnectFromDatabase = async () => {
  await mongoose.disconnect()
}
