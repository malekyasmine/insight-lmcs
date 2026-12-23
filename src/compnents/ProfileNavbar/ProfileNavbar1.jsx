import React from "react";
import './ProfileNavbar.css';
import { Link } from "react-router-dom";

const ProfileNavbar1 = (props) => {
  return( 
    <div className="ProfileNavbar">
         <div className={`ProfileNav ${props.mobileMenu?'mobile-profilenavbar':''}`}>
              <ul>
                <Link to="/Profile/Compte">
                <li className="">Compte</li></Link>
                <Link to="/Profile/TableauDeBord">
                <li className="souligner"> Tableau de bord</li></Link>
              </ul>
         </div>
    </div>
  )
}
export default ProfileNavbar1