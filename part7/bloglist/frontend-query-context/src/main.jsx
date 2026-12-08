import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from './App'
import AppQuery from './AppQuery'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BlogQueryProvider } from './state/BlogQueryContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={new QueryClient()}><BlogQueryProvider><BrowserRouter><AppQuery /></BrowserRouter></BlogQueryProvider></QueryClientProvider>,
)
