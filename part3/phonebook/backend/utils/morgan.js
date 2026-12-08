import morgan from 'morgan'

morgan.token('body', (request) => JSON.stringify(request.body))

export const requestLogger = morgan(':method :url :status :res[content-length] - :response-time ms :body')
