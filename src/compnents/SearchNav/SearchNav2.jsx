import React from "react";
import { Link } from "react-router-dom";

const SearchNav2 = (props) => {
  return( 
    <div className="ProfileNavbar">
         <div className={`ProfileNav ${props.mobileMenu?'mobile-profilenavbar':''}`}>
              <ul>
                <Link to="/Recherche">
                <li>Recherche</li></Link>
                <Link to="/Recherche/Statistique">
                <li className="souligner"> Statistique</li></Link>
              </ul>
         </div>
    </div>
  )
}
export default SearchNav2