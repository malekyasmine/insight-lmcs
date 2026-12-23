import React, { useState } from "react";
import Searchbar from "../../compnents/Searchbar/Searchbar";
import DeleteMsg from "../../compnents/DeleteMsg/DeleteMsg";
import PageTitle from "../../compnents/PageTitle/PageTitle";
import Navbar1 from "../../compnents/Navbar1/Navbar1";
import SearchNav1 from "../../compnents/SearchNav/SearchNav1";

const Recherche = () => {

  const[mobileMenu, setMobileMenu] = useState(false);
  return( 
    <>
        <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/> 
        <SearchNav1 mobileMenu={mobileMenu}/>
        <Searchbar mobileMenu={mobileMenu}/>
    </>
  )
}

export default Recherche