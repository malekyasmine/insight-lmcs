import React from "react";
import './Activite.css';
import './ActiviteTDB.css';
import { HiMiniDocumentText } from "react-icons/hi2";
import { FaUserGraduate } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";

const ActiviteTDB = (props) => {
  return( 
    
    <div className={`Activites ${props.mobileMenu?'mobile-Activites':''}`}>
         <div className={`Activite2 a1 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="icone-padding1 align">
             <HiMiniDocumentText className="pub profile-icone"/>
             </div>
             <div className="align">
             <h2>3094</h2>
             <p>Publications</p>
             </div>
            </div>
         </div>
         <div className={`Activite2 a2 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
         <div className="icone-padding2 align">
             <FaLightbulb className="proj profile-icon"/>
             </div>
             <div className="align">
             <h2>2112</h2>
             <p>Projets</p>
             </div>
             </div>
            </div>
          <div className={`Activite2 a3 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
             <div className="icone-padding3 align">
             <FaUserGraduate className="enc profile-icone"/>
             </div>
             <div className="align">
             <h2>2112</h2>
             <p>Encadrements</p>
             </div>
             </div>
         </div>
         <div className={`Activite2 a4 ${props.mobileMenu?'mobile-Activite':''}`}>
         <div style={{ display: 'flex', alignItems: 'center' }}>
             <div className="icone-padding4 align">
             <FaUserTie className="cher profile-icone"/>
             </div>
             <div className="align">
             <h2>2112</h2>
             <p>Chercheurs</p>
             </div>
             </div>
         </div>
         </div>
  )
}
export default ActiviteTDB;