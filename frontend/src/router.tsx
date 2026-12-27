import { createBrowserRouter, Navigate } from 'react-router-dom'
import ErklaerungenPage from '@/pages/ErklaerungenPage'

export const router = createBrowserRouter([
  { path: '/erklaerungen', element: <ErklaerungenPage /> },
  { path: '/', element: <Navigate to="/erklaerungen" replace /> },
])
