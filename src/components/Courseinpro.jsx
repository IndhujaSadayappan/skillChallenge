import React from 'react'
import './watching.css'
import { CiShare1 } from "react-icons/ci";
const Courseinpro = (props) => {
  return (
    <>
    <div className="continuing">
        <div className="continuename"><div className="continuecimage"><img src={props.courseimage} alt="courseimg"/></div><h1>{`course name: ${props.name}`}</h1></div>
        <div className="continuebar"><span className="continueprogressbar"><p>{props.completed}</p></span></div>
        <button className="continueresume"><CiShare1 className="resume-icon"/><span className="btn-resume">Resume Course</span></button>
    </div>
    </>
  )
}

export default Courseinpro
