import React, { useContext } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import "../styles/Exams.css"

import { SideBar } from '../Components/SideBar'
import { NavBar } from '../Components/NavBar'

import profImg from '../images/profile.png'
import { CourseContext } from '../Context/CourseContext'
import { DropDown } from '../Components/DropDown'




export const Exams = () => {

  const {toggleDark,search, setSearch,  courseNavRef ,courseNav , setCourseNav} = useContext(CourseContext)
  return (
   <div className={toggleDark ? '': 'darkmode'}>


      <SideBar/>

      <NavBar/>
      <DropDown/>

      <div  style={{width:'100%',textAlign:'center' , padding:'20px'}}>
            <h1 style={{color:'rgb(167, 127, 247)',fontSize:'50px', fontWeight:'800', padding:'10px'}}>Exams</h1>
            <p style={{color:'rgb(80, 71, 71)', padding:'10px'}}>Check Your Upcoming and pass exams here </p>
            <h3 style={{color:'rgb(80, 71, 71)'}}>2025 FallOut Academic Session</h3>
        </div>
        
        <div>
          <section style={{width:'65%'}}>
            <h2 style={{color:'rgb(80, 71, 71)'}}>Upcoming Exams</h2>
            <table className='exam-table'>
              <tr>
                  <th>Suject</th>
                  <th>Date</th>
                  <th>Status</th>
              </tr>
              <tr>
                  <td>Introduction to Computer Science (CSC101)</td>
                  <td>may 12, 2025</td>
                  <td> 5 Days</td>
              </tr>
              <tr>
                  <td>Principles of Microeconomics (ECO102)</td>
                  <td>may 12, 2025</td>
                  <td> 5 Days</td>
              </tr>
              <tr>
                  <td>Human Anatomy and Physiology (BIO201)</td>
                  <td>may 12, 2025</td>
                  <td> 5 Days</td>
              </tr>
              <tr>
                  <td>Linear Algebra and Calculus (MTH202)</td>
                  <td>may 12, 2025</td>
                  <td> 5 Days</td>
              </tr>
              <tr>
                  <td>Organic Chemistry (CHM203)</td>
                  <td>may 12, 2025</td>
                  <td> 5 Days</td>
              </tr>
              
            </table>
          </section>

          <section style={{width:'65%'}}>
          <h2 style={{color:'rgb(80, 71, 71)'}}>Previous Exams</h2>

            <div className='prev-exam-cont'>
              <h3>2024 Fallout Academic Session</h3>
            </div>
            <div className='prev-exam-cont'>
              <h3>2023 Fallout Academic Session</h3>
            </div>
          </section>
        </div>
    </div>
  )
}
