import React from "react";
import { FaArrowDown } from "react-icons/fa";
import './Help.css'
import Q from "../../assets/question.png";

const Help = () => {
    return (
        <div className="Help">
        {/* <img className="q-mark" src={Q} width={150}></img> */}
            <div className="btn-section">
            <h1>Besoin d'aide ?</h1>
            <p>Activez le guide juste ici </p>
            <FaArrowDown className="down"/><br></br>
            <button className="btn-guide">Guide</button>
            </div>
        </div>
    )
}

export default Help 