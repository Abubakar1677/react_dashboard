import React from 'react'
import "../styles/Components.css"
import studIcon from '../images/stud.png'


export const Profile = () => {
  return (
    <div>
          <div style={{
                    marginLeft:'10%',
                    height:'7vh', 
                    display:'flex',
                    borderRadius:'20px',
                    // marginRight:'50px',
                    width:'200px',}}>

                    <span className='reg-num'>
                        <span style={{
                             width: '30%',
                             height: "7vh",
                             borderRadius:' 50%',
                             border: '2px solid whitesmoke',
                             backgroundColor: 'white',
                             display: 'flex',
                             alignItems: 'center',
                             justifyContent: 'center',
                             justifySelf: 'center',
                             overflow: 'hidden',
                             position: 'relative',
                        }}>
                            <img src={studIcon} alt='img' className='pro-img'/>
                        </span>
                        
                        <span style={{
                             width: '180px',
                             height: "7vh",
                            //  backgroundColor: 'white',
                             display: 'flex',
                             alignItems: 'center',
                             justifyContent: 'center',
                             justifySelf: 'center',
                             borderRadius:'20px'
                             
                        }}>
                            <div  style={
                                {display:'flex',
                                flexDirection:'column',
                                minHeight:'4vh',
                                // backgroundColor:'yellowgreen',
                                borderRadius:'50%',
                                minWidth:'150px',
                                maxWidth:'150px'}}>
                               <h4 style={{margin:'2px'}}>Ahmad Abbas</h4>
                                 <p style={{margin:'2px'}}>UG23456789</p>
                            </div>
                          
                           
                           
                            
                        </span>
                    </span>
            </div>
    </div>
  )
}
