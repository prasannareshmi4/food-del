import React, { useState } from 'react'
import './LoginPopup.css'

const LoginPopup = ({setShowLogin}) => {

    const [action,setAction]=useState('SignUp');

  return (
    <div className='login-popup'>
        <div className="login-popup-container">
            <div className="login-popup-title">
                <p>{action}</p>
                <button onClick={()=>setShowLogin(false)}>X</button>
            </div>
            <div className="login-popup-inputs">
                {
                    action==='SignUp'?
                    <input type="name" placeholder='Enter your name'/>
                    :<></>
                }
                <input type="e-mail" placeholder='Enter your e-mail' required/>
                <input type="password" placeholder='Enter your password' required/>
            </div>

            <button>{action}</button>

            {
                action==='SignUp'?
                <p>Already have an account?<span onClick={()=>setAction('LogIn')}>log in</span></p>
                :<p>New to the website?<span onClick={()=>setAction('SignUp')}>sign up</span></p>
            }
            
            <div className="login-popup-condition">
                <input type="checkbox" required /><p>i agree everything</p>
            </div>
        </div>
    </div>
  )
}

export default LoginPopup
