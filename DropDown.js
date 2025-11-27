import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'

import "../styles/Courses.css"
import { CourseContext } from '../Context/CourseContext'


export const DropDown = () => {
        const { courseNavRef ,courseNav } = useContext(CourseContext)
        
    

  return (
    <div>
         <div ref={courseNavRef}  className={ courseNav ? 'courseNav' : 'courseNav-hide'}>
                    <ul style={{listStyle:'none'}}>
                      <li><NavLink to='/totalCourse' style={{textDecoration:'none', color:'inherit'}}>Total Course</NavLink></li>
                      <li><NavLink to='/courses' style={{textDecoration:'none', color:'inherit'}} >Registerd Course</NavLink></li>
                      <li><NavLink to='/instructorsPage' style={{textDecoration:'none', color:'inherit'}} >Courses instructors</NavLink></li>
                      <li><NavLink to='/addDrop' style={{textDecoration:'none', color:'inherit'}} >Add & Drop</NavLink></li>
                      <li>hello world</li>
                      <li>hello world</li>
                    </ul>

                  </div>
    </div>
  )
}
