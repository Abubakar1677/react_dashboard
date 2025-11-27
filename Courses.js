import React, { useContext, useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import "../styles/Courses.css"


import studIcon from '../images/stud.png'
import maleIcon from '../images/male.png'
import femaleIcon from "../images/femal.png"
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import DarkMode from '@mui/icons-material/DarkMode'



import { Profile } from '../Components/Profile';
import { SideBar } from '../Components/SideBar'
import { AllCourse } from '../Context/AllCourse'
import { NavBar } from '../Components/NavBar'

import { CourseContext } from '../Context/CourseContext'
import { DropDown } from '../Components/DropDown'





export const Courses = () => {
    const navigate= useNavigate()
    const {selCourse, removeCourse, search,  toggleDark} = useContext(CourseContext)
    const [XIcon, setXIcon] = useState(null)
   
  
    

     const filteredCourses = selCourse.filter((AllCourse) =>
            AllCourse.title.toLowerCase().includes(search.toLowerCase()) ||
            AllCourse.instructor.toLowerCase().includes(search.toLowerCase())
          );

          

    // const toggleCourse = () =>{
      
    //     setCourseNav(!courseNav)
        
      
      
    // }
    // const handleRemove = (id) => {
    //   setSelCourse((prevCourses) => prevCourses.filter((course) => course.id !== id));
    // };

   
   

    

  return (
    <div className={toggleDark ? '' : 'darkmode' }>
        <SideBar/>

        <NavBar/>

        <DropDown/>



        {/* courses intros */}
        <div style={{width:'70%',marginTop:'3%', marginLeft:'30%',display:'flex',flexDirection:'column', alignItems:'center',gap:'10px', justifyContent:'center'}} >
           <h2 style={{color:'rgb(123, 123, 124)', fontWeight:'800'}}>Registered  courses</h2>   
           <p style={{color:'rgb(89, 89, 90)', fontWeight:'800'}}>Course registered by student , for the 2024/2025 academic fallOut
           </p>
           <p style={{color:'rgb(89, 89, 90)', fontWeight:'800'}}>Student is can remove course befor the officail due date for exam </p>

         
         
           

        </div>

      

        {/* courses list */}
        <main>
          {selCourse. length === 0 ? (<p className='noCourseText'>No course selected yet</p>) : (
            filteredCourses.map ((course, id) => (
              <div className='my-course' key={course.id} 
                  onMouseEnter={() => setXIcon(id)}
                  onMouseLeave={() => setXIcon(null)}
              
                   >
              
               <span style={{display:'flex', flexDirection:'column',textAlign:'center', alignItems:'center'}}>
                        <span
                          style={{
                          color: "white",
                          backgroundColor: "gray",
                          border: "1px solid black",
                          borderRadius: "20px",
                          width: "40px",
                          height: "40px",

                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          marginLeft: "160px",
                          position: "absolute",
                          right: "10px",
                          cursor: "pointer",
                          visibility: XIcon === id ? "visible" : "hidden"
                        }}

                        onClick={()=> removeCourse(course.id)} 
                      >
                       X
                          
                        </span>
              

                    <h2 style={{color:'GrayText'}}>{course.title}</h2>
                    <h3>{course.code}</h3>
                
               </span>
              

             
              <span className='my-course-inst-cont'>  
                 <span className='my-cous-img-cont'>
                  <img src={maleIcon} alt='img' className='my-course-inst-img' />
                 </span>
                 <h4 style={{margin:'2px',color:'grey'}}>{course.instructor}</h4>

              </span>            
              
              <span>
                  <div className="prog-cont">
                      <div className="prog-bar" style={{ width: "85%" }}></div>
                  </div>

                  <p style={{color:'gray'}}>Score: 85%</p>
              </span> 

              <button className='my-cous-btn'>Continue</button>

              <button style={{backgroundColor:'white',color:'rgb(157, 106, 250)'}} className='my-cous-btn'>Details</button>
          </div>

           ))

          )}
            

            


        </main>
      



    </div>
  )
}
