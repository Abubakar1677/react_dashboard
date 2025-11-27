import React, { useContext, useState } from 'react'
import { SideBar } from '../Components/SideBar'
import '../styles/Analytics.css'
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import LaptopChromebookIcon from '@mui/icons-material/LaptopChromebook';
import AssignmentIcon from '@mui/icons-material/Assignment';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { CourseContext } from '../Context/CourseContext';
import { NavBar } from '../Components/NavBar';
import { DropDown } from '../Components/DropDown';



const AnalyticsPage = () => {
  const {toggleDark} = useContext(CourseContext)

  const [calderVal, setCalderVal] = useState(new Date())
  return (
    <div className={toggleDark ? '' : 'darkmode' }>
      <NavBar/>
      <DropDown/>

      <SideBar/>
        <div className='containerAnalytics'>
              <div className='leftCol'>
                <div className='CourseSumry'>
                        <div className='courseCarditem'  >
                            <span style={{backgroundColor:' #ccbcfc',color:' #9762f3',width:'60px',height:'60px', borderRadius:'30px', display:'flex',justifyContent:'center', alignItems:'center'}}>
                            <AutoStoriesIcon />
                            </span>
                            <p>Enrolled Course </p>
                            <span> 3 </span>
                        </div> 

                        <div className='courseCarditem'  >
                            <span style={{backgroundColor:'pink',color:'rgb(240, 130, 148)',width:'60px',height:'60px', borderRadius:'30px', display:'flex',justifyContent:'center', alignItems:'center'}}>
                              <LaptopChromebookIcon/>
                              </span>
                              <p>Total Course </p>
                              <span> 3 </span>
                        </div>

                        <div className='courseCarditem'  >
                          <span style={{backgroundColor:'rgb(231, 231, 171)',color:'yellow',width:'60px',height:'60px', borderRadius:'30px', display:'flex',justifyContent:'center', alignItems:'center'}}>
                            <AssignmentIcon/>
                          </span>
                          <p>Assignments </p>
                          <span> 3 </span>
                        </div>

                        <div className='courseCarditem'  >
                            <span style={{backgroundColor:' rgb(187, 202, 163)',color:'green',width:'60px',height:'60px', borderRadius:'30px', display:'flex',justifyContent:'center', alignItems:'center'}}>
                            <HelpOutlineIcon/>
                            </span>
                            <p>Tests </p>
                            <span> 3 </span>
                        </div>
                </div>

                <div className='NewCourse'>
                  <div className='courseCarditem'  >
                            <span style={{backgroundColor:'rgb(231, 231, 171)',color:'yellow',width:'60px',height:'60px', borderRadius:'30px', display:'flex',justifyContent:'center', alignItems:'center'}}>
                              <AssignmentIcon/>
                            </span>
                            <p>Assignments </p>
                            <span> 3 </span>
                          </div>

                          <div className='courseCarditem'  >
                              <span style={{backgroundColor:' rgb(187, 202, 163)',color:'green',width:'60px',height:'60px', borderRadius:'30px', display:'flex',justifyContent:'center', alignItems:'center'}}>
                              <HelpOutlineIcon/>
                              </span>
                              <p>Tests </p>
                              <span> 3 </span>
                          </div>
                </div>
                <div className='CourseChart'>CourseChart</div>
              </div>

              <div className='rgtCol'>
                <div className="calendar">
                    <div style={{backgroundColor:'white', borderRadius:'15px', border:'1px solid white' }}>
                    <h3> Class schedule</h3>
                    <Calendar
                    onChange={setCalderVal}
                    value={calderVal}
                    calendarType="gregory"
                    />
                    </div>
               </div>
               
                <div className='CourseChart'>
                  <p>Graph</p>
                  
                </div>
              </div>

          </div>

        
    </div>
  )
}

export default AnalyticsPage

