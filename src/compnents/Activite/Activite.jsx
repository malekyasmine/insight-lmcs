import React from "react";
import './Activite.css';
import { HiMiniDocumentText } from "react-icons/hi2";
import { LuBrainCircuit } from "react-icons/lu";  
import { FaUserGraduate } from "react-icons/fa";
import statistique from "../../assets/Statistique.jpg";
import { FaLightbulb } from "react-icons/fa";
import { Link } from "react-router-dom";

const Activite = (props) => {
  return( 
    <div className={`Activites ${props.mobileMenu?'mobile-Activites':''}`}>
      <Link to="/Profile/MesPublications">
         <div className={`Activite a1 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="icone-padding1 align">
             <HiMiniDocumentText className="pub profile-icone"/>
             </div>
             <div className="align">
             <h2>3094</h2>
             <p>Mes Publications</p>
             </div>
            </div>
         </div>
         </Link>
         <Link to="/Profile/MesProjets">
         <div className={`Activite a2 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
         <div className="icone-padding2 align">
             <FaLightbulb className="proj profile-icon"/>
             </div>
             <div className="align">
             <h2>2112</h2>
             <p>Mes Projets</p>
             </div>
             </div>
          </div>
          </Link>
          <Link to="/Profile/MesEncadrements">
          <div className={`Activite a3 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
             <div className="icone-padding3 align">
             <FaUserGraduate className="enc profile-icone"/>
             </div>
             <div className="align">
             <h2>2112</h2>
             <p>Mes Encadrements</p>
             </div>
             </div>
         </div>
         </Link>
    </div>
  )
}
export default Activite