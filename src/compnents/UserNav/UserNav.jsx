import React from "react";
import { useState } from "react";
import './UserNav.css';
import { IoMdAdd } from "react-icons/io";
import {Publ} from "../Formulaires/Publ";
import {Conf} from "../Formulaires/Conf";
import {Encad} from "../Formulaires/Encad";
import {Projet} from "../Formulaires/Projet";
import {Util} from "../Formulaires/Util";
import { IoIosLock } from "react-icons/io";
import { RiEdit2Fill } from "react-icons/ri";
import ModifModal from "../Formulaires/ModifModal";
import ModifMotDePasse from "../Formulaires/ModifMotDePasse";

const UserNav = (props) => {
    const[modalOpen,setModalOpen]=useState(false);
  const[publOpen,setPublOpen]=useState(false);
  const[encadOpen,setEncadOpen]=useState(false);
  const[projetOpen,setProjetOpen]=useState(false);
  const[mdpOpen,setMdpOpen]=useState(false);
  return( 
    <div className="UserNav">
        <div className="UserNav-container" > 
         <div className="usernavbar">
          <h3 className="bold">Ajouter</h3>
              <ul>

                <li onClick={() =>  setPublOpen(true)}>Publication <IoMdAdd className="add-icon"/></li>
                {publOpen && <Publ closePubl={() => { setPublOpen(false) ;     }              }/>}


                <li onClick={() =>  setEncadOpen(true)}>Encadrement <IoMdAdd className="add-icon"/></li>
                {encadOpen && <Encad closeEncad={() => { setEncadOpen(false) ;     }              }/>}
                
                <li onClick={() =>  setProjetOpen(true)}>Projet <IoMdAdd className="add-icon"/></li>
                {projetOpen && <Projet closeProjet={() => { setProjetOpen(false) ;     }              }/>}

              </ul>
         </div>
         <div className="usernavbar" style={{marginTop:5}}>
             <h3 className="bold">Modifier</h3>
              <ul>
                <li onClick={() => setMdpOpen(true)}>mot de passe <IoIosLock className="add-icon"/></li>
                {mdpOpen &&<ModifMotDePasse closeMDP={() => { setMdpOpen(false) ;     }              }/>}
                <li onClick={() =>  setModalOpen(true)}>information Chercheur<RiEdit2Fill className="add-icon"/></li>
                {modalOpen &&<ModifModal closeModal={() => { setModalOpen(false) ;     }              }/>}
              </ul>
          </div>
         <div className="Ajouter-photo">
         <div class="upload-btn-wrapper">
                   <button class="btn-pic">Nouvelle Photo de Profile</button>
                   <form>
                   <input type="file" name="file" accept="image/*"/> 
                   </form>
         </div>
         </div>
         </div>
    </div>
  )
}
export default UserNav