import React, { useState } from "react";
import Navbar1 from "../../compnents/Navbar1/Navbar1";
import ProfileProjet from "../../compnents/ProfileProjet/ProfileProjet";

const MesProjet = () => {
  const[mobileMenu,setMobileMenu] = useState(false);
  return( 
    <div> 
         <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/>
        <ProfileProjet mobileMenu={mobileMenu}/>
    </div>
  )
}
export default MesProjet