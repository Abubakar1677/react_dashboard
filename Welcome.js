import React from 'react'
import "../styles/Components.css"
import dashProf from '../images/dashProf.png'

export const Welcome = () => {
  return (
    <div>
      <header style={{height: "20%"}}>
          <div style={{display:'flex', flexDirection:'column', alignContent:'space-between', alignItems:'center',gap:'9px'}}>
        <span>
             <h3 style={{marginLeft:'-50px'}}>saturday, 21st, 2024</h3>
        </span>
       <span>
                <h2>Welcome back Ahmad !</h2>
                <h3 style={{marginLeft:'79px'}}>Learn today , to secure productive tomorrow</h3>
       </span>
       
    </div>
    <div className='vector-img'>
         <img  src={dashProf}  alt='profile' className='pro-img'/>
    </div>
    
</header>
</div>
  )
}