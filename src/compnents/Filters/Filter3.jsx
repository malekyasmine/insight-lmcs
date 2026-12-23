import React from "react";
import './Filter1.css';
import { FaCheck } from "react-icons/fa6";
import FilterScroler from "../FilterScroler/FilterScroler";

const Filter3 = () => { 
  return( 
    <div className="filter">
        <div className="filters">
        <div className="align">
        <FilterScroler label="Acronyme" taille="large"/>
        </div>
        <label className="filter-label">Type</label>
        <select className="filter-box mid">
            <option value="" disabled selected hidden>All</option>
            <option>Conférence</option>
            <option>Journal</option>
        </select>
        <button className="btn-filtrer"><FaCheck className="check-icon"/> Filtrer</button>
        </div>
        {/* <PiCheckFatFill className="check-icon"/> */}
    </div>
  )
}

export default Filter3