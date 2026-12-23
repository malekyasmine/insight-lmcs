import React, { useState } from "react";
import Navbar1 from "../../compnents/Navbar1/Navbar1";
import ProfileEncad from "../../compnents/ProfileEncad/ProfileEncad";

const MesEncadrement = () => {
  const[mobileMenu,setMobileMenu] = useState(false);
  return( 
    <div>
        <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/>
        <ProfileEncad mobileMenu={mobileMenu}/>
    </div>
  )
}
export default MesEncadrement