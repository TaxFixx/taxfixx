import { createBrowserRouter, Navigate } from 'react-router-dom'
import DeclarationsPage from '@/app/pages/DeclarationsPage'

export const router = createBrowserRouter([
  { path: '/declarations', element: <DeclarationsPage /> },
  { path: '/', element: <Navigate to="/declarations" replace /> },
])
