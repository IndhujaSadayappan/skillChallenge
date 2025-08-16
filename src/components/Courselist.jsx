import React from 'react'
import './CourseList.css'
const Courselist = (props) => {
  return (
    <>
      <div className="back-cont">
        <div className="cont">
          <div className="image"><img src={props.image} alt="html" /></div>
          <span className="title"><h1>{props.course}</h1></span>
          <div className="footer">
            <span className='rating'><h4>rating</h4><h4>{props.rating}</h4></span>
            <span className='category'> <h4>{props.category}</h4></span>
          </div>
        </div>
      </div>
    </>
  )
}

export default Courselist
