import React from 'react'
import { NavLink } from 'react-router-dom'

import "../styles/Components.css"

import maleIcon from '../images/male.png'
import femaleIcon from "../images/femal.png"

import { AllCourse } from '../Context/AllCourse'

export const Instructors = () => {
  return (
    <div>
    <section className='course-inst' >
            <span>
                <h2 style={{color:'rgb(117, 48, 245)'}}>Course Instructors</h2>
            </span>
        
            <span style={{display:'flex', 
                        justifyContent:'space-between',
                        flexDirection:'column',
                        gap:"15px",
                        alignItems:'center'
                        }}>
                {AllCourse.slice(0,3).map((course)=>(
                        <span className='reg-num'>
                            <span className='reg-img'>
                            <img src={maleIcon} alt='img' className='pro-img' />
                        </span>
                    
                        <span className='inst-details'>
                            <div className='inst-name'>
                                <h4 style={{margin:'2px'}}>{course.instructor}</h4>
                                <p style={{margin:'2px'}}>{course.Dept}</p>
                            </div>
                        </span>
                </span>

                    ))} 
            </span>
               
                    
            <span>
                <p style={{color:'rgb(117, 48, 245)',fontWeight:'900'}}>
                <NavLink to='/instructorsPage' style={{textDecoration:'none', color:'inherit'}}>See all</NavLink></p>
            </span>
           
                 

    </section>
        
    </div>
  )
}
