import React, { useState } from 'react'
import Courselist from './Courselist';
import './CourseList.css'
import js from '../assets/js.png'
import css from '../assets/css.png';
import html from '../assets/html.png';
const Course = () => {
    const [course,setcourse]=useState([{
        name: "html",
        rating:4.5,
        category:"beginner",
        image:html
    },
    {
        name: "css",
        rating:4.5,
        category:"beginner",
        image:css
    },
    {
        name: "javascript",
        rating:4.5,
        category:"beginner",
        image:js
    }
    ]);
    const mycourse=course.map((course)=><Courselist course={course.name} rating={course.rating} category={course.category} image={course.image}/>)
    return (
        <>
        {mycourse}
        </>
    )
}

export default Course
