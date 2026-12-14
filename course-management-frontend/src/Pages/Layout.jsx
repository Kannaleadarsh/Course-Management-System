import React from 'react'
import Footer from '../Components/Footer'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="flex min-[100vh] flex-col">
        <Navbar/>
        <div className="grow">
            <Outlet/>
        </div>

        <Footer/>
      
    </div>
  )
}

export default Layout
