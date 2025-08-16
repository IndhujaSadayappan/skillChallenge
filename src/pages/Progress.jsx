import React, { useState } from 'react'
import { BsFire } from "react-icons/bs";
import { GiDiamondTrophy } from "react-icons/gi";
import Nav from '../components/Nav'
import '../styles/Progress.css'
import css from '../assets/css.png';
import html from '../assets/html.png';
import Courseinpro from '../components/Courseinpro'
const Progress = () => {
  const [Progress,setProgress]=useState([{
    name:"html",
    completed:"75%",
    courseimage:html
  },{
    name:"css",
    completed:"25%",
    courseimage:css
  }]);
  const courseinprogress=Progress.map((pro,index)=><Courseinpro key={index} name={pro.name} completed={pro.completed} courseimage={pro.courseimage}/>)
  return (
    <section className="pro-page">
      <div className="progress-div">
        <Nav/>
      </div>
      <div className="progress-container">
        <div className="continue-cour">
          <div className="recently">
            <span class="continue-learn"><h1>Continue learning</h1></span>
          <div className="continue-course">
            {courseinprogress}
          </div>
          </div>
          <div className="recommended-cour">
          </div>
        </div>
        <div className="user-cont">
          <div className="user-detail">
            <span className="name-profileimg"><span className="imgofuser"></span><span className="nameofuser"><h5>KOWSHIK P</h5></span></span>
            <span className="streak"><span className="streak-main"><BsFire className="streak-icon"/><span className="count">2</span></span><span className="marks">
              <span className="marks-displayed">
                <h3 className="highest">highest score <GiDiamondTrophy /></h3>
                <p className="score">25</p>
              </span>
            </span>
            </span>
          </div>
          <div className="total-course">
            <span className="tcourse"><h1 className="no-of-course">3+</h1><span className="total-course">total courses</span></span>
            <span className="tmodule"><h1 className="no-of-course">12+ </h1><span className="total-module">total modules</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Progress
