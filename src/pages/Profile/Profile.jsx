import React, { useState } from "react";
import {motion} from "framer-motion";
import Navbar1 from "../../compnents/Navbar1/Navbar1";
import ProfileNavbar from "../../compnents/ProfileNavbar/ProfileNavbar";
import Activite from "../../compnents/Activite/Activite";
import User from "../../compnents/User/User";
import PageTitle from "../../compnents/PageTitle/PageTitle";
import UserNav from "../../compnents/UserNav/UserNav";

const Profile = () => {
  const[mobileMenu, setMobileMenu] = useState(false);
  return( 
    <div>

        <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/>
        <ProfileNavbar  mobileMenu={mobileMenu}/>
        <div className="back">
        <Activite mobileMenu={mobileMenu}/>
        <div style={{ display: 'flex', alignItems: 'center'}}> 
        <div className="align">
        <User mobileMenu={mobileMenu}/>
        </div>
        <div className="align" style={{ marginLeft: ''}}>
        <UserNav mobileMenu={mobileMenu}/>
        </div>
        </div>
        </div>
    </div>
  )
}
export default Profile