import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import './Ind.css'
import Course from '../components/Course'
import bookImg from '../assets/book-removebg-preview.png';
import Nav from '../components/Nav';
const Index = () => {
  const [username,setusername]=useState("KOWSHIK");
  return (
    <>
        <section className="bgsetup">
          <div className="hero">
            {/* <div className="hero-nav"></div> */}
            <Nav/>
            <div className="hero-banner">
              <div className="background-cir"><div className="circle"></div><div className="circle"></div>
            <div className="circle"></div></div>
              <img className="imageing" src={bookImg}/>
              <span className="setname"><h1>welcome, {username?username:"Guest"}</h1>
              <h2>Not all heroes wear capes — some write code</h2></span>
            </div>
          </div>
          <div className="rightsidebar">
            <span className="crs"><h1>COURSE</h1></span>
            <div className="course">
              <Course/>
            </div>
          </div>
        </section>
    </>
  )
}

export default Index
