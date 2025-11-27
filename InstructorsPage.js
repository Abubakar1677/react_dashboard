import React, { useContext } from 'react'

import femaleIcon from "../images/femal.png"

import { NavBar } from '../Components/NavBar'
import { DropDown } from '../Components/DropDown'
import { SideBar } from '../Components/SideBar'


import { AllCourse } from '../Context/AllCourse'
import { CourseContext } from '../Context/CourseContext'



export const InstructorsPage = () => {

      const  {courseNav, setCourseNav, courseNavRef, search , setSearch}= useContext(CourseContext)
    

     

      const filteredCourses = AllCourse.filter((course) =>
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor.toLowerCase().includes(search.toLowerCase())
      );
  
      const toggleCourse = () =>{
        
          setCourseNav(!courseNav)
          
        
        
      }
     
  
     
  return (
    <div>
          <SideBar/>
          <NavBar/>
          <DropDown/>


             

                  {/* instructors list  */}

            <div style={{display:"flex",flexDirection:'column', alignItems:'center', justifyContent:'space-around', margin:'50px', gap:'10px'}}>
                <h2 style={{color:'grey', fontFamily:'monospace'}}>Meet your Instructors</h2>
                <p>Below are the qualified and certified instructor of the academy, from varrious departments </p>
            </div>

            <div style={{height:'fitContent',display:"flex",  marginLeft:'20%', justifyContent:'space-between'}}>
                
                <div className='inst-cont'>
                    <div style={{display:'flex',
                          flexWrap:'wrap',
                          fontFamily:'monospace',
                          justifyContent:'center', 
                          alignItems:'center',
                          justifySelf:'center',
                          // backgroundColor:'blue',
                          gap:'20px',
                          padding:'10px',
                          height:'80vh',
                          overflowY:'auto ',
                          minwidth:'60%'
                          }}>


                            

                            {filteredCourses.map((course)=>(
                                   <div style={{display:'flex', 
                                    flexDirection:'column',
                                    alignItems:'center',
                                    maxWidth:'250px',
                                    maxHeight:'300px',
                                    padding:'10px',
                                    borderRadius:'10px',
                                    borderRadius: '20px',
                                    height: 'fit-content',
                                    boxShadow: '2px 0 10px  whitesmoke',
                                   color: 'rgb(169, 129, 243)',
                                   border:' 1px solid white',
                                    backgroundColor:'white'}}>
                                <span style={{width:'100px', height:'80vh'}} className='reg-img'>
                                    <img src={femaleIcon}  alt='img' className='pro-img' />
                                </span>
                                <p><b>{course.instructor}</b></p>
                                <p>Dept: {course.Dept}</p>
                                <p> {course.instDetails}</p>
                                <button style={{backgroundColor:'white',color:'rgb(157, 106, 250)', width:'100%',marginTop:'10%'}} className='my-cous-btn'>Contact</button>
                              </div>
                            ))}
                      </div>
                  </div>
                
                <div style={{display:'flex',
                            flexDirection:'column',
                            minWidth:'30%',
                            // background:'yellow',
                            border:'1px solid purple',
                            borderRadius:'20px',
                            alignItems:'center',
                            justifyContent:'space-arround',
                            padding:'10px 10px '
                            
                            }}>
                      <span>
                        <h3><u>Student -  Instructors Regulations</u></h3>
                        <ol style={{fontFamily:'italic',padding:'10px', gap:'10px', display:'flex', flexDirection:'column'}}>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                        </ol>
                      </span>
                      <span>
                        <h3>Student - Instructors Relationship</h3>
                        <ol style={{fontFamily:'italic',padding:'10px', gap:'10px', display:'flex', flexDirection:'column'}}>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                        </ol>

                      </span>
                      <span >
                        <h3>Student - Instructors Relationship</h3>
                        <ol style={{padding:'10px', gap:'10px', display:'flex', flexDirection:'column'}}>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                          <li>lorem ipsum , student lorem </li>
                        </ol>
                      </span>
                </div>
            </div>

          
    </div>
  )
}











