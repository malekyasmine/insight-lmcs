import React from "react";
import './Graphe.css';

const Graphe = (props) => {
  
  return( 
    <div className={`graphe ${props.mobileMenu? 'mobile-graphe' :'' }`}>
        <h1></h1>
    </div>
  )
}

export default Graphe