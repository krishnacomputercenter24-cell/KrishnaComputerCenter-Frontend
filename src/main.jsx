import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Homepage from './Pages/Homepage.jsx'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'
import AdminLogin from './Component/AdminComponent/AdminLogin.jsx'
import AdminDashboard from './Component/AdminComponent/AdminDashboard.jsx'
import BlogPage from './Component/Blog.jsx'
import StudyMaterial from './Pages/StudyMaterial.jsx'
import Registration from './Component/Registration.jsx'
import Terms from './Pages/Terms.jsx'
import Privacy from './Pages/Privacy.jsx'
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path='/' element={<App />} >
        <Route path='/' element={<Homepage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/admin-login' element={<AdminLogin />} />
        <Route path='/admin-dashboard' element={<AdminDashboard />} />
        <Route path='/study' element={<StudyMaterial />} />
        <Route path='/register' element={<Registration/>} />
        <Route path='/term' element={<Terms/>} />
        <Route path='/privacy' element={<Privacy/>} />
        <Route path='*' element={<Homepage />} />
      </Route>
    </>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastContainer />
    <RouterProvider router={router} />
  </StrictMode>,
)
