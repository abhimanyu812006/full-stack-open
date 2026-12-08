import app from './app.js'
import { connectToDatabase } from './database.js'
import { PORT } from './config.js'

try {
  await connectToDatabase()
  app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
  })
} catch (error) {
  console.error('unable to start server', error.message)
  process.exit(1)
}
