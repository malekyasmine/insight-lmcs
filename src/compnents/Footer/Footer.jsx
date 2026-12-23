import React from "react";
import './Footer.css';
import logo_ESI from "../../assets/esi_white.png";
import logo_LMCS from "../../assets/logo_LMCS-removebg-preview.png";

const Footer = () => {
    return (
        <div className="footer">
          <div>
           <h2>Explorez Le Monde De La Recherche</h2>
           </div>
           <div className="logos">
            <img src={logo_ESI} width={150} className="logo_ESI"></img>
            <img src={logo_LMCS}></img>
           </div>
           <div className="lien">
            <a href="https://www.esi.dz/">(ESI)-Ecole nationale Supperieure d'informatique.</a>
            <a href="https://lmcs.esi.dz/">(LMCS)-Laboratoire de Méthodes de Conception Des Systèmes.</a>
           </div>
        </div>
    )
}

export default Footer 