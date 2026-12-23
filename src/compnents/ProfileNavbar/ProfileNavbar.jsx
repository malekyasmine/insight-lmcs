import React from "react";
import './ProfileNavbar.css';
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

const ProfileNavbar = (props) => {
  return( 
    <div className="ProfileNavbar">
         <div className={`ProfileNav ${props.mobileMenu?'mobile-profilenavbar':''}`}>
              <ul>
                <Link to="/Profile/Compte">
                <li className="souligner">Compte</li></Link>
                <Link to="/Profile/TableauDeBord">
                <li className=""> Tableau de bord</li></Link>
              </ul>
         </div>
    </div>
  )
}
export default ProfileNavbar