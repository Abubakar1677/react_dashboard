import React from 'react'
import "../styles/Settings.css"

import profImg from '../images/profile.png'
import { Add } from '@mui/icons-material'

import { SideBar } from '../Components/SideBar'
import { Profile } from '../Components/Profile'
import { NavBar } from '../Components/NavBar'
import { DropDown } from '../Components/DropDown'
import { NavLink } from 'react-router-dom'

export const Settings = () => {

 
  return (
    <div>

        <NavBar/>
        <DropDown/>
        <SideBar/>


        <div className='settings-cont'>
            <div>
                <h1 style={{color:'rgb(208, 160, 253',fontSize:'30px', fontWeight:'900'}}>Settings</h1>
            </div>

            <div className='acc-setngs'>
                <div className='prof-img-cont-setngs' >
                    <span>
                        <img  src={profImg}  alt='profile' className='pro-img'/>
                    </span>
                </div>
                <span><NavLink to='dashPage'>Change student profile Picture(PNG) </NavLink></span>


                <div style={{display:'flex', flexDirection:'column', gap:'20px'}}>
                    <span style={{display:'flex',  gap:'20px', alignItems:'center'}}>
                        <span style={{display:'flex', flexDirection:'column'}}>
                            <label>User Name</label>
                            <input value={"Ahmad Abbas"} className='acc-sett-user'/>
                        </span>
                        <span style={{display:'flex', flexDirection:'column'}}>
                            <label>Email</label>
                            <input value={"ahmad@gmail.com"}  className='acc-sett-user' />
                        </span>
                    </span>


                    <span style={{display:'flex',  gap:'20px', justifyContent:'space-between', alignItems:'center'}} >
                        <span style={{display:'flex', flexDirection:'column'}}>
                            <label>Password</label>
                            <input value={"1677"}  className='acc-sett-user'/>
                        </span>
                        <span style={{display:'flex', alignSelf:'center'}}>
                            <button className='user-password'>change Password</button>
                        </span>
                    </span>

                   
                </div>
            </div>
            

            <div>
                <div>
                    <h2>Apperance and Notificatiion</h2>
                </div>
                
            <div style={{display:'flex',flexDirection:'column', alignItems:'center', gap:'20px', margin:'20px'}}>
                <div style={{display:'flex', justifyContent:'space-between', gap:'90px'}} >
                    <span>
                        <input type={'checkbox'}/>
                        <label>Light</label>
                    </span>
                    <span>
                        <input type={'checkbox'} />
                        <label>Email Alert</label>
                    </span>

                </div>
                <div style={{display:'flex', justifyContent:'space-between', gap:'100px'}} >
                    <span>
                        <input type={'checkbox'}/>
                        <label>Dark</label>
                    </span>
                    <span>
                        <input type={'checkbox'} />
                        <label>SMS  Alert</label>
                    </span>

                </div>
               </div>
               </div>
                


            <div>
                <div>
                    <h2>Paymnent History</h2>
                </div>

                <ul style={{listStyle:'none', padding:"20px", display:'flex', gap:'10px', flexDirection:'column'}}>
                    <li className='pay-settings'>View Payement History</li>
                    <li className='pay-settings'>Add / Update Payment Method</li>
                    <li className='pay-settings'>Report payment and financial Issues</li>
                </ul>
                
            </div>

            <div>
                <div>
                    <h2>Stystem Info</h2>
                </div>

                <ul style={{listStyle:'none', padding:"20px", display:'flex', gap:'10px', flexDirection:'column'}}>
                    <li className='pay-settings'>App Version</li>
                    <li className='pay-settings'>Feedback or report issue link</li>
                    <li className='pay-settings'>FAQs / Help Center</li>
                </ul>
                
            </div>
        </div>


                {/* <div style={{background:'red',width:'80%',marginLeft:'19%',borderRadius:'30px', alignItems:'start', minHeight:"100vh"}}>
            
            

                <div style={{background:'green',width:'80%', marginLeft:'19%',borderRadius:'30px',display:'flex' , alignItems:'start', minHeight:"100vh"}}>

                            <div style={{margin:'0 auto', padding:'20px'}}>
                                <h1 style={{color:'rgb(27, 27, 27)',fontSize:'30px', fontWeight:'800'}}>Settings</h1>
                            </div>
                        <div className='acc-settings'>
                            <span>
                                <p>UserName</p>
                            <input value={"Ahmad Abbas"} className='acc-sett-user'/>
                            </span>
                            
                            <span>
                                <p>Email</p>
                            <input value={"ahmad@gmail.com"} className='acc-sett-mail'/>
                            </span>
                        </div>

                        <div className='notice-settings'>
                        <h2>Notification</h2>
                        <span>
                            <input type={'checkbox'} size={'30'}/>
                        <label>Enale Notifications</label><br/>
                        </span>

                        <span>

                        <input type={'checkbox'} />
                        <label>Receive Assignment</label>
                        </span>
                        

                        </div>

                        <div style={{display:'flex', width:'70%', marginLeft:'25%' , marginTop:'5%', justifyContent:'space-between', padding:'10px'}}>
                        <div>
                            <h2>Appearance</h2>
                        <input type={'checkbox'}/>
                        <label>Light</label>
                        <input type={'checkbox'} />
                        <label>Dark</label>
                        </div>

                        <div>
                            <h2>security</h2>
                            <button style={{padding:'15px', backgroundColor: ' #9762f3',borderRadius:'10px',color:'white'}}><b>Change Password</b></button>
                        </div>
                        
                        </div>

                        </div>


                
            

                </div> */}



       

    </div>
  )
}
