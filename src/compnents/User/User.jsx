import React from "react";
import { useState } from "react";
import './User.css'; 
import userpic from "../../assets/user-pic.png";
import { RiEdit2Fill } from "react-icons/ri";
import {ModifModal} from "../Formulaires/ModifModal";

const User = (props) => {
  const[modalOpen,setModalOpen]=useState(false);
  return( 
    <div className={`User ${props.mobileMenu?'mobile-User':''}`}>
        <div className="info-container" style={{ display: 'flex', alignItems: 'center' }}>
        <RiEdit2Fill className="edit" onClick={() =>  setModalOpen(true)}/>
               {modalOpen &&<ModifModal closeModal={() => { setModalOpen(false) ;     }              }/>}
         <div className="User-info align">
              <img src={userpic} className="user-pic"></img>
              <ul>
                <div className="info-user-marg"> 
                <li className="bold"> Email :</li>
                <li>l'email</li>
                </div>
                <div className="info-user-marg">
                <li className="bold"> ID-Utilisateur</li>
                <li>id</li>
                </div>
                <button className="btn-edit-pass-word">Se déconnecter</button>
              </ul>
         </div>
         <div className="chercheur-info align">
               
               <ul>
                  <div className="align">
                    <div className="info-marg">
                          <li className="bold">Matricule :</li>
                          <li>le matricule</li></div>
                    <div className="info-marg">
                          <li className="bold">Nom :</li>
                          <li>le nom</li></div>
                  <div className="info-marg">
                  <li className="bold">Email :</li>
                  <li>l'email</li></div>
                  <div className="info-marg">
                  <li className="bold">Tel :</li>
                  <li>le telephone</li></div>
                  </div>
                  <div className="align">
                  <div className="info-marg">
                       <li className="bold">Diplome :</li>
                       <li>le diplome</li></div>
                  <div className="info-marg">
                        <li className="bold">Grade-chercheur :</li>
                        <li>le grade</li></div>
                     <div className="info-marg">
                        <li className="bold">Etablissement d'origine :</li>
                       <li>l'etablissement</li></div>
                     <div className="info-marg">
                         <li className="bold">URL-dblb :</li>
                         <li>l'url</li></div>
                         </div>
                  <div className="align">
                  <div className="info-marg">
                    <li className="bold">URL-personnel :</li>
                  <li>l'url</li></div>
                  <div className="info-marg">
                      <li className="bold">URL-google :</li>
                      <li>l'url</li></div>
                  <div className="info-marg">
                       <li className="bold">URL-research :</li>
                       <li>l'url</li></div>
                  <div className="info-marg">
                       <li className="bold">H-index :</li>
                       <li>h-index</li></div>
                  </div>
               </ul>
         </div>
         </div>
    </div>
  )
}
export default User