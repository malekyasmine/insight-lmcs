import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

const SearchNav1 = (props) => {
  return( 
    <div className="ProfileNavbar">
         <div className={`ProfileNav ${props.mobileMenu?'mobile-profilenavbar':''}`}>
              <ul>
                <Link to="/Recherche">
                <li className="souligner">Recherche</li></Link>
                <Link to="/Recherche/Statistique">
                <li className=""> Statistique</li></Link>
              </ul>
         </div>
    </div>
  )
}
export default SearchNav1