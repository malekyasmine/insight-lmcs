import React, { useState } from "react";
import './ProfileProjet.css';
import { IoMdArrowDropright } from "react-icons/io";
import Table5 from "../Table/Table5";

const ProfileProjet = (props) => {
  
  return( 
    <div className={`ProfileProjet ${props.mobileMenu? '' :'marg' }`}>
        <div className="Projet-container">
         <h2 style={{ display: 'flex', alignItems: 'center' }}><IoMdArrowDropright className="fleche"/>Projets</h2>
         <Table5 showProjet='true'/>
         </div>
    </div>
  )
}
export default ProfileProjet