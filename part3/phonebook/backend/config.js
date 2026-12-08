import 'dotenv/config'

export const PORT = Number(process.env.PORT ?? 3001)
export const MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/fullstackopen_phonebook'
