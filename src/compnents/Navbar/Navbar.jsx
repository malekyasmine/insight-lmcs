import React, { useEffect, useState } from "react";
import './Navbar.css';
import { FaCircleUser } from "react-icons/fa6";
import Login from '../Login/Login'
import { HiMenuAlt2 } from "react-icons/hi";
import { Link } from "react-router-dom";

const Navbar = () => {

  const [sticky,setSticky] = useState(false);

  useEffect(()=>{
         window.addEventListener('scroll', ()=>{
           window.scrollY > 80 ? setSticky(true) : setSticky(false);
         })
  },[]);
  
  const[showComponent,setShowComponent]= useState(false);

  const[mobileMenu, setMobileMenu] = useState(false);

  return(
 
    <nav className={`container ${sticky? 'dark-nav' :'' }`}>
       <ul className={mobileMenu?'':'hide-menu'}>
        <li> <Link to="/">Acceuil</Link></li>
        <li> <Link to="/Recherche">Recherche</Link></li>
        <li> <Link to="/Profile/Compte">Profile</Link></li>
        <li> Information </li>
        <li> Aide</li>
       </ul>
       <div className="item">
       <HiMenuAlt2 className="menu-icon" onClick={() => {setMobileMenu(!mobileMenu);}}/>
        </div>
       <FaCircleUser className="user-icon" onClick={() => {setShowComponent(true);}}/>
        {showComponent && <Login closeComponent={setShowComponent}/>}
    </nav>
  )
}

export default Navbar