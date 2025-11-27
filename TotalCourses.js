import React, { useContext, useState , useRef, useEffect} from 'react'
import "../styles/Courses.css"
import { NavLink } from 'react-router-dom'

import { Profile } from '../Components/Profile'


import { CourseContext } from '../Context/CourseContext'
import { AllCourse } from '../Context/AllCourse'

export const TotalCourses = () => {

    const {addCourse} = useContext(CourseContext)




  const [courseNav , setCourseNav ] = useState(false)
      const courseNavRef = useRef(null)
    
  
      const toggleCourse = () =>{
          setCourseNav(!courseNav)
      }
     
  
      const outClickCourse =(event)=>{
        if (courseNavRef.current && !courseNavRef.current.contains(event.target)){
          setCourseNav(false)
        }
      }
      
      useEffect(() => {
        document.addEventListener('mousedown', outClickCourse)
      
        return () => {
          document.removeEventListener('click', outClickCourse)
        }
      }, [])
      



  

  return (
    <div>
      
      <div className='topper'>
                  <div className='search-box'>
                           <span style={{display:'flex',gap:'5px' }}>
                               <input style={
                                   {textAlign:'center',
                                    width:'300px', 
                                    outline:'none',
                                    border:'none',
                                    height:'4vh',
                                    borderRadius:'20px',
                                    outline:'none',
                                    
                                    
                                    }} />
                              
                           </span>
                           <span style={{textAlign:'center'}}>
                                <h3 style={{cursor:'pointer',fontWeight:'600',color:'gray'}}>search</h3>
                           </span>
                  </div>

                  
                      
                      {/* stdutent profile */}
                      <div style={{display:'flex', alignItems:'center'}}>
                          <span>
                          <button style={{borderRadius:'10px', height:'5vh',cursor:'default'}} onClick={toggleCourse} >courses</button>
                          </span>
                            <Profile/>
                      </div>
              </div>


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

      <div style={{display:'flex', alignItems:'center',flexDirection:'column', justifyContent:'center'}}>

      <div >
           <h2 style={{color:'rgb(123, 123, 124)', fontWeight:'800'}}>Overall student Courses 2024/2025 academic fallOut</h2>   
           <p style={{color:'rgb(89, 89, 90)', fontWeight:'800'}}>Student are highly urge to seek consultation from their varroius level coordinators</p>

        </div>

        <section style={{width:'65%'}}>
            <table className='exam-table' style={{marginLeft:'10px'}}>
              <thead>
                <tr style={{fontWeight:'bolder', fontSize:'20px'}}>
                  <th>NO. </th>
                  <th>Course Code</th>
                  <th>Course</th>
                  <th>Instructors</th>
                  <th>Status</th>
              </tr>
              </thead>
              
              <tbody>
                {AllCourse.map((course)=>(
                   
                    <tr key={course.id}>
                      <td>{course.id}</td>
                      <td> {course.code}</td>
                      <td>{course.title}</td>
                      <td>{course.instructor}</td>
                      <td onClick={()=> addCourse(course)} style={{backgroundColor:"#9762f3"}}><button>Add</button></td>
                  </tr>
                
                ))}
              
              </tbody>
              
             
             
              
            </table>
          </section>
      </div>
    </div>
  )
}
