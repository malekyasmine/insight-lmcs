import React from "react";
import './Filter1.css';
import { FaCheck } from "react-icons/fa6";
import FilterScroler from "../FilterScroler/FilterScroler";

const Filter2 = () => { 
  return( 
    <div className="filter">
        <div className="filters">
        <div className="align">
            <FilterScroler label="Acronyme" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Année" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Id-Chercheur" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Nom-Chercheur" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Période-année" taille="large"/>
        </div>
        <button className="btn-filtrer"><FaCheck className="check-icon"/> Filtrer</button>
        </div>
    </div>
  )
}

export default Filter2