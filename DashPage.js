import React, { useContext } from 'react'
import { SideBar } from '../Components/SideBar'
import { Welcome } from '../Components/Welcome'
import { Finance } from '../Components/Finance'
import { NavBar } from '../Components/NavBar'
import { CourseCard } from '../Components/CourseCard'
import { Instructors } from '../Components/Instructors'
import { DailyNews } from '../Components/DailyNews'
import { DropDown } from '../Components/DropDown'
import { CourseContext } from '../Context/CourseContext'


export const DashPage = () => {
  const {toggleDark} = useContext(CourseContext)
  return (
    <div className={toggleDark ? '': 'darkmode'}>
       <SideBar/>
         <NavBar/>
       <DropDown/>
       <Welcome/>

       <main style={{display: 'flex',alignItems:"center", justifyContent:'center'}}>
           <span style={{flex:'5', borderRadius:'10px', border:'1px solid rgb(117, 48, 245)', boxShadow:'2px 10px 10px  black'}}>
                <div className='sub-main'>
                    {/* student finance tracking for fee and support */}
                    <Finance/>
                    <CourseCard/>   
                    
                </div>
                     

            </span> 
           
           <span style={{flex:'2', borderRadius:'10px',backgroundColor:'whitesmoke',border:'1px solid rgb(117, 48, 245)', boxShadow:'2px 10px 10px  black'}}>
                <aside className='rgtSide'>
                   <Instructors/>
                   <DailyNews/>
                </aside>
           </span>
        
        </main>
       
    </div>
  )
}
