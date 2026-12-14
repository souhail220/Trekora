import { createBrowserRouter } from 'react-router-dom'
import App from './App'

// Add route objects here as screens are introduced.
export const router = createBrowserRouter([
  { path: '/', element: <App /> },
])
