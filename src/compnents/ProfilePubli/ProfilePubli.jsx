import React, { useState } from "react";
import './ProfilePubli.css';
import { IoMdArrowDropright } from "react-icons/io";
import Table2 from "../Table/Table2";

const ProfilePubli = (props) => {
  
  return( 
    <div className={`ProfilePubli ${props.mobileMenu? '' :'marg' }`}>
        <div className="Publi-container">
         <h2 style={{ display: 'flex', alignItems: 'center' }}><IoMdArrowDropright className="fleche"/>Publication</h2>
         <Table2 showPubli='true'/>
         </div>
    </div>
  )
}
export default ProfilePubli