import React, { useState } from 'react'
import "../styles/Login.css"
import { NavLink, useNavigate } from 'react-router-dom'

export const SignUp = () => {

  const navigate = useNavigate()

  const [surname, setSurname] = useState('')
  const [name, setName] = useState('')
  const [state, setState] = useState('')
  const [country, setCountry] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  let particulars = surname && name && surname && name && state && country &&address&& phone && password&&confirm  

  const handleSignUp = ()=> {
    if (particulars){
      navigate('/dashBoard')
    }else{
      alert('all fields are required')
    }
  }
  

  return (
    <div className='log' >
        <div className='sign-page' >
            
              <div className='sign-info'>
              <div style={{textAlign:'center',color:'rgb(167, 127, 247)',fontWeight:'800'}}>
              <h2><b style={{color:'rgb(167, 127, 247)',fontWeight:'800',fontSize:'40px'}}>Whales Academy</b></h2>

                <h2>Student portal</h2>
                <p><i><u>SignIn To Create Your Accout</u></i></p>
             
                
              </div>
                  <span className='user-name-input'>
                    <input className='user-input'
                          placeholder='surname' 
                          value={surname}
                          onChange={(e)=> setSurname(e.target.value)}
                          />
                    <input className='user-input'
                          placeholder='Other Names'
                          value={name}
                          onChange={(e)=>setName(e.target.value)}
                      />
                  </span>
                  <span className='user-name-input'>
                    <input className='user-input'
                          placeholder='state of origin'
                          value={state}
                          onChange={(e)=>setState(e.target.value)}
                           />
                    <input className='user-input'
                            placeholder='country' 
                            value={country}
                            onChange={(e)=>setCountry(e.target.value)}
                            />
                  </span>
                  <span className='user-name-input'>
                    <input className='user-input' 
                    placeholder='Address' 
                    value={address}
                    onChange={(e)=>setAddress(e.target.value)}
                    />
                    <input className='user-input' 
                    placeholder='Phone No.' 
                    value={phone}
                    onChange={(e)=>setPhone(e.target.value)}
                    />
                  </span>
                  <input className='user-input'
                   placeholder='password'
                   value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                    />
                  <input className='user-input'
                   placeholder='confirm password' 
                   value={confirm}
                   onChange={(e)=>setConfirm(e.target.value)}
                   />

                  <button className='sign-btn' onClick={handleSignUp} >SignUp</button>
                  <span style={{
                    display:'flex',
                    justifyContent:'space-around',
                    width:'70%'
                  }}>
                    <p><b style={{color:'rgb(167, 127, 247)',fontWeight:'800'}}>Already have an account</b> </p>
                  <button className='sign-btn' >
                    <NavLink to='/' style={{textDecoration:'none', color:'inherit'}}>LogIn</NavLink></button>
                  </span>

                  
                  
              </div>
              

            </div>
    </div>
    
  )
}
