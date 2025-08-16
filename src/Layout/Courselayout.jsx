import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import '../pages/Ind.css'

const Courselayout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main className="content-container">
        <Outlet />
      </main>
    </div>
  )
}

export default Courselayout
