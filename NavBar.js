import React, { useContext } from 'react'
import "../styles/Components.css"
// import './App.css';

import studIcon from '../images/stud.png'

import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import DarkMode from '@mui/icons-material/DarkMode'

import { Profile } from './Profile'
import { CourseContext } from '../Context/CourseContext';

export const NavBar = () => {
  const {search, setSearch ,courseNav , setCourseNav,  toggleDark, handleToggleDark }= useContext(CourseContext)
  return (
    <div>
         <div className='topper'>
              <div className='search-box'>
                      <span style={{display:'flex',gap:'5px' }}>
                          <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search course ....' style={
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
                            <SearchIcon style={{fontWeight:'bold' , cursor:'pointer'}}/>
                      </span>
              </div>

              
                  
                  <div style={{display:'flex', alignItems:'center', gap:'20px', justifyContent:'space-around'}}>
                      
                        <NotificationsIcon style={{cursor:'pointer', color:'gray', fontSize:'25px'}}/>
                        <span>
                        <button style={{borderRadius:'10px', height:'5vh',cursor:'default'}} onClick={()=>setCourseNav(!courseNav)} >courses</button>
                        </span>
                        
                        <Profile/>
                        <DarkMode style={{background:'grey',color:'white' ,borderRadius:'20px', border:'1px solid grey', fontSize:'30px'}} onClick={handleToggleDark}/>
                    
                  </div>
                  
          </div>
    </div>
  )
}
