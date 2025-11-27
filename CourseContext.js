import React, { createContext, useEffect, useRef, useState } from 'react'
import { AllCourse } from './AllCourse';
import maleIcon from '../images/male.png'
import femaleIcon from "../images/femal.png"

export const CourseContext = createContext();

export const CourseProvider = ({children}) =>{

  // 
  const [selCourse , setSelCourse] = useState(AllCourse)


  const [courseNav , setCourseNav ] = useState(false)
  const courseNavRef  = useRef(null)
  const [search, setSearch ] = useState('')

  const [toggleDark, setToggleDark] = useState(false)

 
 

  const addCourse = (course)=>{
    setSelCourse((prev) =>
    prev.find((c)=> c.id === course.id ) ? prev :[...prev, course]
  )

  }

  const removeCourse = (id) => {
    const update = selCourse.filter((course)=>course.id !==id)
    setSelCourse(update)
   
   }

  // const removeCourse = (courseId) => {
  //   setSelCourse((prev)=>
  //   prev.filter((course) => course.courseId !== courseId)
  // )
  // }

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

      const handleToggleDark =() =>{
        setToggleDark(!toggleDark)
       console.log('cliked')
      }
      
      

  const value ={
    selCourse, addCourse, 
    removeCourse,setSelCourse,
    search, setSearch,
    courseNavRef,courseNav ,
    setCourseNav, outClickCourse,
    toggleDark , handleToggleDark
    

  }
 
    return (
        <CourseContext.Provider value={value}>
            {children}
        </CourseContext.Provider>
    )
}





