import React from "react";
import './Filter1.css';
import { FaCheck } from "react-icons/fa6";
import FilterScroler from "../FilterScroler/FilterScroler";

const Filter4 = () => { 
  return( 
    <div className="filter">
        <div className="filters">
        <div className="align">
            <FilterScroler label="Id-Encadreur" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Nom-Encadreur" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Encadreur Externe" taille="mid"/>
        </div>
        <label className="filter-label">Type</label>
        <select className="filter-box mid">
            <option value="" disabled selected hidden>All</option>
            <option>PFE</option>
            <option>DOCTORAT</option>
            <option>PROJET 3CS</option>
        </select>
        <div className="align">
            <FilterScroler label="Date-Début" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Date-Fin" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Période-Date-Début" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Période-Date-Fin" taille="mid"/>
        </div>
        <button className="btn-filtrer"><FaCheck className="check-icon"/> Filtrer</button>
        </div>
    </div>
  )
}

export default Filter4