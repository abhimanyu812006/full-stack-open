import 'dotenv/config'

export const PORT = Number(process.env.PORT ?? 3003)
export const MONGODB_URI = process.env.MONGODB_URI ?? (
  process.env.NODE_ENV === 'test'
    ? 'mongodb://127.0.0.1:27017/fullstackopen_bloglist_test'
    : 'mongodb://127.0.0.1:27017/fullstackopen_bloglist'
)
export const SECRET = process.env.SECRET ?? 'local-development-secret-change-me'
