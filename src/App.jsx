import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Courselayout from './Layout/Courselayout'
import Index from './pages/Index'
import Course from './pages/Course'
import Challenges from './pages/Challenges'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Progress from './pages/Progress'

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Courselayout/>}>
        <Route index element={<Index/>}/>
        <Route path="Courses" element={<Course/>}/>
        <Route path="Challenges" element={<Challenges/>}/>
        <Route path="Progress" element={<Progress/>}/>
        <Route path="Profile" element={<Profile/>}/>
        <Route path="Login" element={<Login/>}/>
      </Route>
    )
  )
  
  return (
    <RouterProvider router={router}/>
  )
}

export default App
