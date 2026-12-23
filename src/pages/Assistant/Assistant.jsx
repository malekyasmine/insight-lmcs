import React, {useState} from "react";
import './Assistant.css';
import userpic from "../../assets/user-pic.png";
import { IoIosLock } from "react-icons/io";
import ModifMotDePasse from "../Formulaires/ModifMotDePasse";

const Assistant = (props) => {
    const[mdpOpen,setMdpOpen]=useState(false);

  return( 
    <div className={`assistants ${props.mobileMenu?'mobile-assistant':''}`}>
    <div  className="assistant">
           <div className="assistant-info">
              <img src={userpic} className="user-pic"></img>
              <div style={{display:"flex",alignItems:"center", marginTop:30}}>
                <div className="info">
              <ul>
                <div className="info-user-marg"> 
                <li className="bold"> Email :</li>
                <li>l'email</li>
                </div>
                <div className="info-user-marg">
                <li className="bold"> ID-Utilisateur</li>
                <li>id</li>
                </div>
                <button className="deconnexion">Se déconnecter</button>
              </ul>
              </div>
              <div className="assistant-modif" >

                  <ul>
                      <li className="li1" onClick={() => setMdpOpen(true)}>mot de passe <IoIosLock className="add-icon"/></li>
                      {mdpOpen &&<ModifMotDePasse closeMDP={() => { setMdpOpen(false) ;     }              }/>}

                     <div className="Ajouter-photo">
                    <div class="upload-btn-wrapper">
                        <button class="btn-pic">Nouvelle Photo de Profile</button>
                       <form>
                         <input type="file" name="file" accept="image/*"/> 
                       </form>
                    </div>
                    </div>
                  </ul>
            </div>
        </div>
         </div> 
    </div>
    </div>
  )
}
export default Assistant