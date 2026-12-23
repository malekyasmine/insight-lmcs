import React from "react";
import './Filter1.css';
import { FaCheck } from "react-icons/fa6";
import FilterScroler from "../FilterScroler/FilterScroler";

const Filter5 = () => { 
  return( 
    <div className="filter">
        <div className="filters">
        <div className="align">
            <FilterScroler label="Id-Projet" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Domaine" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Nom-Chef" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Nom-Membre" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Id-Chef" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Id-Membre" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Date-Début" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Date-Fin" taille="mid"/>
        </div>
        <div className="align">
            <FilterScroler label="Période-Date-Début" taille=""/>
        </div>
        <div className="align">
            <FilterScroler label="Période-Date-Début" taille=""/>
        </div>
        <button className="btn-filtrer"><FaCheck className="check-icon"/> Filtrer</button>
        </div>
    </div>
  )
}

export default Filter5