import React, { useContext } from 'react'
import "../styles/Components.css"
import { NavLink } from 'react-router-dom'

import { CourseContext } from '../Context/CourseContext'


export const CourseCard = () => {

  const {selCourse, setSelCourse} = useContext(CourseContext)

 

 

  return (
    <div>
        <section className='courseEnrol'>
            <span style={{margin:'0 auto', padding:'20px'}}>
                    <h2>Enrolled courses</h2>
            </span>
            <span className='courses' style={{display:'flex',gap:'10px', flexDirection:'column'}}>
              {selCourse.length === 0 ? (<p className='noCourseText'>No course slected yet</p>) : (
                selCourse.slice(0,5).map((course)=>(
                  <div className='course' key = {course.id}>{course.title} {course.code}</div>
                ))
              )}
             
                
              
            </span>
        
            <p style={{color:'rgb(117, 48, 245)',fontWeight:'900', padding:'30px' , margin:'0 auto'}}>
              <NavLink to = '/courses' style={{textDecoration:'none', color:'inherit'}}>more</NavLink></p>

        </section>
    </div>
  )
}
