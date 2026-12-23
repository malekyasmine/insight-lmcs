import React, { useState } from "react";
import Navbar1 from "../../compnents/Navbar1/Navbar1";
import Filter6 from "../../compnents/Filters/Filter6";
import Graphe from "../../compnents/Graphe/Graphe";

const Statistique = () => {
  const[mobileMenu,setMobileMenu] = useState(false);
  return( 
    <>
       <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/>
       <Filter6 mobileMenu={mobileMenu}/>
       <Graphe mobileMenu={mobileMenu}/>
    </>
  )
}

export default Statistique