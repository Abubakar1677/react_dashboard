import React from 'react'
import "../styles/Components.css"
import profImg from '../images/profile.png'
import { NavLink } from 'react-router-dom'
import DashboardIcon from '@mui/icons-material/Dashboard';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import MessageIcon from '@mui/icons-material/Message';
import AssignmentIcon from '@mui/icons-material/Assignment';
import QuizIcon from '@mui/icons-material/Quiz';
import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded';
import SettingsIcon from '@mui/icons-material/Settings';
import LoginIcon from '@mui/icons-material/Login';

export const SideBar = () => {



  return (
    <div>
         <nav className='lftSide'>
              <div style={{height:'20vh'}}>
                    <div className='prof-img-cont'>
                        <img  src={profImg}  alt='profile' className='pro-img'/>
                    </div>
              </div>
            
              <div>
                  <ul className='navlist'>
                    <li className='navItem'>
                        <NavLink to ='/dashPage' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'} >
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                        <DashboardIcon/>  
                        <p>Dashboard</p> 
                        </span>
                        </NavLink>
                    </li>
                    <li className='navItem'>
                        <NavLink to ='/analyticsPage'className={({isActive }) => isActive ? "activeNav" : 'nmlNav'} >
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <SignalCellularAltIcon/>  
                            <p>Analytics</p> 
                        </span>
                        </NavLink>
                    </li>
                    <li className='navItem'>
                        <NavLink to ='/courses' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'} >
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <AutoStoriesIcon/>  
                            <p>Courses</p> 
                        </span>
                        </NavLink>
                    </li>
                    <li className='navItem'>
                        <NavLink to ='/message' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'}>
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <MessageIcon/>  
                            <p>Message</p> 
                        </span>
                        </NavLink>
                    </li>
                    <li className='navItem'>
                        <NavLink to ='/assignPage' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'} >
                            <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                                <AssignmentIcon/>  
                                <p>Assignments</p> 
                            </span>
                        </NavLink>
                        </li>
                    <li className='navItem'>
                        <NavLink to ='/examsPage' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'} >
                            <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <QuizIcon/>  
                            <p>Exams</p> 
                            </span>
                        </NavLink>
                        </li>
                        <li className='navItem'>
                        <NavLink to ='/results' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'}>
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <BookmarkAddedIcon/>  
                            <p>Results</p> 
                            </span>
                        </NavLink>
                        </li>
                    <li className='navItem'>
                        <NavLink to ='/settings' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'}>
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <SettingsIcon/>  
                            <p>Settings</p> 
                        </span>
                        </NavLink>
                    </li>
                    <li className='navItem'>
                        <NavLink to ='/logOut' className={({isActive }) => isActive ? "activeNav" : 'nmlNav'}>
                        <span style={{display:'flex', alignItems:'center',gap:'10px' }} >
                            <LoginIcon/>  
                            <p>LogOut</p> 
                            </span>
                        </NavLink>
                        </li>
                  </ul>
              </div>
        </nav>
    </div>
  )
}
