import React from "react";
import { useState } from "react";
import './TDBnav.css';
import { IoMdAdd } from "react-icons/io";
import {Modal} from "../Formulaires/Modal";
import {Publ} from "../Formulaires/Publ";
import {Conf} from "../Formulaires/Conf";
import {Encad} from "../Formulaires/Encad";
import {Projet} from "../Formulaires/Projet";
import {Util} from "../Formulaires/Util";
import { TbTableImport } from "react-icons/tb";
import { MdUpdate } from "react-icons/md";

const TDBnav = (props) => {
    const[modalOpen,setModalOpen]=useState(false);
  const[publOpen,setPublOpen]=useState(false);
  const[confOpen,setConfOpen]=useState(false);
  const[encadOpen,setEncadOpen]=useState(false);
  const[projetOpen,setProjetOpen]=useState(false);
  const[utilOpen,setUtilOpen]=useState(false);
  return( 
    <div className="UserNav2"  style={{float:'right', backgroundColor:'#f4f4f4'}}>
        <div className="UserNav-container"> 
         <div className={`usernavbar ${props.mobileMenu?'mobile-Usernav':''}`} style={{height:120,width:250 ,marginRight:10}} >
          <h3 className="bold">Ajouter</h3>
              <ul>
               <li onClick={() =>  setUtilOpen(true)}>Utilisateur<IoMdAdd className="add-icon"/></li>
                {utilOpen && <Util closeUtil={() => { setUtilOpen(false) ;     }              }/>}

                {/* <li onClick={() =>  setModalOpen(true)}> Chercheur <IoMdAdd className="add-icon"/></li>
                {modalOpen &&<Modal closeModal={() => { setModalOpen(false) ;     }              }/>} */}

                <li onClick={() =>  setPublOpen(true)}>Publication <IoMdAdd className="add-icon"/></li>
                {publOpen && <Publ closePubl={() => { setPublOpen(false) ;     }              }/>}

                <li onClick={() =>  setConfOpen(true)}>Conf/Journal<IoMdAdd className="add-icon"/></li>
                {confOpen && <Conf closeConf={() => { setConfOpen(false) ;     }              }/>}

                <li onClick={() =>  setEncadOpen(true)}>Encadrement <IoMdAdd className="add-icon"/></li>
                {encadOpen && <Encad closeEncad={() => { setEncadOpen(false) ;     }              }/>}
                
                <li onClick={() =>  setProjetOpen(true)}>Projet <IoMdAdd className="add-icon"/></li>
                {projetOpen && <Projet closeProjet={() => { setProjetOpen(false) ;     }              }/>}

              </ul>
         </div>
         <div className={`usernavbar ${props.mobileMenu?'mobile-Usernav':''}`} style={{marginTop:5,marginRight:10,width:250 }}>
             <h3 className="bold">Importer</h3>
              <ul>
                <li>Chercheur<TbTableImport className="add-icon"/></li>
                <li>Encadrements<TbTableImport className="add-icon"/></li>
                <li>Projets<TbTableImport className="add-icon"/></li>
              </ul>
          </div>
          <div className="mise-a-jour">
            <button className="btn-mise-a-jour" style={{ display: 'flex', alignItems: 'center' }}>
                Lancer Une Mise à Jour<MdUpdate className="add-icon2"/>
                </button>
          </div>
         </div>
    </div>
  )
}
export default  TDBnav;