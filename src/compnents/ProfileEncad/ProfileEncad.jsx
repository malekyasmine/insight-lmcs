import React, { useState } from "react";
import './ProfileEncad.css';
import { IoMdArrowDropright } from "react-icons/io";
import Table4 from "../Table/Table4";

const ProfileEncad = (props) => {
  
  return( 
    <div className={`ProfileEncadrement ${props.mobileMenu? '' :'marg' }`}>
        <div className="Encad-container">
         <h2 style={{ display: 'flex', alignItems: 'center' }}><IoMdArrowDropright className="fleche"/>Encadrements</h2>
         <Table4 showEncadrement='true'/>
         </div>
    </div>
  )
}
export default ProfileEncad