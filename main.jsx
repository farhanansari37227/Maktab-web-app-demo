import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import AppLayout from './ui/AppLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Students from './pages/Students.jsx'
import Settings from './pages/Settings.jsx'

const router = createBrowserRouter([
  { path: '/', element: <AppLayout/>,
    children: [
      { index: true, element: <Dashboard/> },
      { path: 'students', element: <Students/> },
      { path: 'settings', element: <Settings/> },
    ]
  }
])

createRoot(document.getElementById('root')).render(<RouterProvider router={router}/>)
