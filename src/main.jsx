import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Pages from "./pages"
import './index.css'
import App from './App.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='' element={<Pages.Home/>}/>
      <Route path='about' element={<Pages.About/>}/>
      <Route path='services' element={<Pages.Services/>}/>
      <Route path='contact' element={<Pages.Contact/>}/>
      <Route path='case-study' element={<Pages.CaseStudies/>}/>
    </Route>
  )
  
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
