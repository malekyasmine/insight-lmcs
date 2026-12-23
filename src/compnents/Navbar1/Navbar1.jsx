import React, { useEffect, useState } from "react";
import './Navbar1.css';
import { FaCircleUser } from "react-icons/fa6";
import Login from '../Login/Login'
import { HiMenuAlt2 } from "react-icons/hi";
import { Link } from "react-router-dom";
import nom_logo from "../../assets/nom_logo.png";
import { HiMiniHome } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import signe_logo from "../../assets/signe_logo.png";
import { IoInformationCircleOutline } from "react-icons/io5";
import logo_whitebg from "../../assets/logo-whitebg.png";
import { FaUserGear } from "react-icons/fa6";
import { IoMdHelp } from "react-icons/io";

const Navbar1 = (props) => {

  const [sticky,setSticky] = useState(false);

  useEffect(()=>{
         window.addEventListener('scroll', ()=>{
           window.scrollY > 80 ? setSticky(true) : setSticky(false);
         })
  },[]);
  
  const[showComponent,setShowComponent]= useState(false);


  return(
   <>
    <nav className={`container2 ${sticky && !(props.mobileMenu)? 'light-nav' :'' }`}>
       <ul className={props.mobileMenu?'':'hide-menu'}>
        <li> <Link to="/">Acceuil</Link></li>
        <li> <Link to="/Recherche">Recherche</Link></li>
        <li> <Link to="/Profile/Compte">Profile</Link></li>
        <li>Information</li>
        <li>Aide</li>
        {/* <img src={signe_logo} className="signe-logo" width={75}></img> */}
        <img src={nom_logo} className="nom-logo" width={130}></img>
       </ul>
       <div className={`item ${props.mobileMenu?'':'menu-vertical'}`}>
       <HiMenuAlt2 className={`menu-icon2 ${props.mobileMenu?'menu-normal':''}`} onClick={() => {props.setMobileMenu(!props.mobileMenu);}}/>
       <Link to="/"><HiMiniHome className={`home-icon ${props.mobileMenu?'hide':''}`}/></Link>
       <Link to="/Recherche"><FaSearch className={`data-icon ${props.mobileMenu?'hide':''}`}/></Link>
      <Link to="/Profile/compte"><FaUserGear className={`settings-icon ${props.mobileMenu?'hide':''}`}/></Link>
       <IoInformationCircleOutline className={`info-icon ${props.mobileMenu?'hide':''}`}/> 
       <IoMdHelp className={`help-icon ${props.mobileMenu?'hide':''}`}/>
       </div>
       <FaCircleUser className={`user-icon2 ${props.mobileMenu? '' :'user-icon-right' }`} onClick={() => {setShowComponent(true);}}/>
        {showComponent && <Login closeComponent={setShowComponent}/>}
       {/* <img src={logo_whitebg} width={50} className="logo-whitebg"></img> */}
    </nav>
    </>
  )
}

export default Navbar1