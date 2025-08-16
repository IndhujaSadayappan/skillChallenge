import React from 'react'
import mystyle from './sidebar.module.css'
import { FaHome } from "react-icons/fa";
import { MdOutlineTask } from "react-icons/md";
import { FaBookReader } from "react-icons/fa";
import { GiProgression } from "react-icons/gi";
import { IoMoon } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
const Sidebar = () => {
  const navigate=useNavigate();
  const handlelogout=()=>{
    navigate("/login");
  }
  return (
    <aside className={mystyle.side}>
      <header className={mystyle.headerlogo}>
        <span>logo</span>
      </header>
      <nav>
        <Link to="/" className={mystyle.link}>
          <span className={mystyle.list}>
            <FaHome className={mystyle.icons}/>
            <span className={mystyle.tag}>Home</span>
          </span>
        </Link>
        <Link to="/Courses" className={mystyle.link}>
          <span className={mystyle.list}>
            <FaBookReader className={mystyle.icons}/>
            <span className={mystyle.tag}>courses</span>
          </span>
        </Link>
        <Link to="/Challenges" className={mystyle.link}>
          <span className={mystyle.list}>
            <MdOutlineTask className={mystyle.icons}/>
            <span className={mystyle.tag}>challenges</span>
          </span>
        </Link>
        <Link to="/Progress" className={mystyle.link}>
          <span className={mystyle.list}>
            <GiProgression className={mystyle.icons}/>
            <span className={mystyle.tag}>progress</span>
          </span>
        </Link>
        <Link to="/Profile" className={mystyle.link}>
          <span className={mystyle.list}>
            <IoMoon className={mystyle.icons}/>
            <span className={mystyle.tag}>profile</span>
          </span>
        </Link>
        <button className={mystyle.link} onClick={handlelogout}>
          <span className={mystyle.list}>
            <CiLogout className={mystyle.icons}/>
            <span className={mystyle.tag}>logout</span>
          </span>
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
