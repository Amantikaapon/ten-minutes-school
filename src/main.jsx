import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import appRouter from './Router/route.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider  router={appRouter}>

    </RouterProvider>
  </StrictMode>,
)
