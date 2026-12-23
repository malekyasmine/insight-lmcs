import React from "react";
import './Hero.css';
import logo from '../../assets/logo.png';
import { FaArrowRightLong } from "react-icons/fa6";

const Hero = () => {
  return(
    <div className="hero container">
        <div className="hero-text">
            <img src={logo}></img>  
            <h1>Suivi Des Productions Scientifiques Et Encadrement Des Chercheurs Du Laboratoire LMCS</h1>
             {/* <button className="btn btn-explore">Explorer plus  <FaArrowRightLong className="icon"/></button> */}
        </div>
    </div>
  )
}

export default Hero