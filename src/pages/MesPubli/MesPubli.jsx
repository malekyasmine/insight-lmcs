import React, { useState } from "react";
import Navbar1 from "../../compnents/Navbar1/Navbar1";
import ProfilePubli from "../../compnents/ProfilePubli/ProfilePubli";

const MesPubli = () => {
  const[mobileMenu,setMobileMenu] = useState(false);
  return( 
    <div>
        <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/>
        <ProfilePubli mobileMenu={mobileMenu}/>
    </div>
  )
}
export default MesPubli