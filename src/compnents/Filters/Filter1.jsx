import React from "react";
import './Filter1.css';
import { FaCheck } from "react-icons/fa6";
import FilterScroler from "../FilterScroler/FilterScroler";

const Filter1 = () => { 
  return( 
    <div className="filter">
        <div className="filters">
     
          <div className="align">
        <FilterScroler label="Matricule" taille=""/>
        </div>
        <div className="align">
        <FilterScroler label="Orcid" taille=""/>
        </div>
        <div className="align">
        <FilterScroler label="Nom" taille=""/>
        </div>
        <div className="align">
        <FilterScroler label="Diplome" taille="large"/>
        </div>
       
        <div></div>
        <div className="align">
            <FilterScroler label="Etablissement d'origine" taille="large"/>
        </div>
        <label className="filter-label">Qualite</label>
        <select type="text" className="filter-box mid">
          <option value="" disabled selected hidden>All</option>
          <option>Chercheur</option>
          <option>Enseignant-Chercheur</option>
          <option>Doctorant</option>
        </select>
        <div className="align">
            <FilterScroler label="Grade-enseignement" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Grade-recherche" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="H-index" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Equipe" taille=""/>
        </div>
        <label className="filter-label">Status</label>
        <select type="text" className="filter-box" placeholder="All">
            <option value="" disabled selected hidden>All</option>
             <option>Actif</option>
              <option>Non Actif</option>
        </select>
        <button className="btn-filtrer"><FaCheck className="check-icon"/> Filtrer</button>
        </div>
    </div>
  )
}

export default Filter1