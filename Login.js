import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../styles/Login.css"
// import { LogContext } from '../context/LogContext'

export const Login = () => {
  const navigate = useNavigate()
  
  

//   const {SetLoggedName} = useContext(LogContext)
  const [inputUser, setInputUser] = useState('')
  const [inputPassword, setPassWord] = useState('')



const handleLogin = () =>{
     
    if (inputUser  &&  inputPassword ){
      navigate('/dashPage')
      // SetLoggedName(inputUser)
      console.log('navigated')
      } else{
        alert("incorrect Username or password.Click SignUp if you don't have accout")
      }
     
}



const navToSignUp = () =>{
    navigate("/signUp")
  
}

  return (
    <div className='log' >
        <form className='log-page' onSubmit={handleLogin} >
              <div className='log-info'>
                  <h1 style={{color:'rgb(167, 127, 247)',fontWeight:'800'}}>Login</h1>
                  <p style={{color:'rgb(167, 127, 247)', fontWeight:'800'}}>Enter Your account details</p>
                  <input className='user-input'
                    placeholder='username'
                    value={inputUser}
                    onChange={(e)=>setInputUser(e.target.value)}
                   />
                  <input className='user-input' 
                      placeholder='password' 
                      value={inputPassword}
                      onChange={(e)=>setPassWord(e.target.value)}
                      />
                  <p className='fog-password'>Forget Password ?</p>
                  <button className='log-btn' type='submit'  >Login</button>
                  <span style={{
                    display:'flex',
                    justifyContent:'space-around',
                    width:'70%'
                  }}>
                    <p style={{color:'rgb(167, 127, 247)',fontWeight:'bold'}}>I don't an account? </p>
                  <button className='sign-btn' onClick={navToSignUp} >SignUp</button>
                  </span>
                  
              </div>
              <div className='log-img'>
                <h1>Welcome to</h1>
                <h2>Student portal</h2>
                <p><i style={{color:'rgb(167, 127, 247)',fontWeight:'800'}}>Login to access your account</i></p>
                
                
              </div>
        </form>
    </div>
    
  )
}
