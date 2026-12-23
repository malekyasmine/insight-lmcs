import React, { useState } from "react";
import FilterScroler from "../FilterScroler/FilterScroler";
import './Filter6.css';

const Filter6 = (props) => {
  return( 
    <div className={`filter6 ${props.mobileMenu? 'mobile-filter6' :'' }`}>
        <div className="filters6">
        <h2>Représentation Graphique des Résultats :</h2>
        <div className="align">
            <FilterScroler label="Label :" taille="large" />
        </div>
        <div className="align">
         <button className="btn-result">Voir les résultats</button>
         </div>
    </div>
    </div>
  )
}

export default Filter6