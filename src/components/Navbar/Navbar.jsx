import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import {Link} from 'react-router-dom'

const Navbar = ({setShowLogin}) => {
    const [menu,setmenu]=useState("Home");


  return (
    <div className='navbar'>
        <img src={assets.logo} alt="logo" className="logo" />
        <ul className='navbar-manu'>
            <Link to='/' onClick={()=> setmenu("Home")} className={menu==='Home'?"active":""}>Home</Link>
            <a href='#explore-menu' onClick={()=> setmenu("Menu")} className={menu==='Menu'?"active":""}>Menu</a>
            <a href='#appdownload' onClick={()=> setmenu("Mobile App")} className={menu==='Mobile App'?"active":""}>Mobile App</a>
            <a href='#footer' onClick={()=> setmenu("Contact Us")} className={menu==='Contact Us'?"active":""}>Contact Us</a>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="" height="50px"/>
            <div className="navbar-search-icon">
                <Link to='/cart'><img src={assets.basket_icon} alt="" height="50px"/></Link>
                <div className="dot"></div>
            </div>
            <button onClick={()=>setShowLogin(true)} >Sign Up</button>
        </div>
      
    </div>
  )
}

export default Navbar
