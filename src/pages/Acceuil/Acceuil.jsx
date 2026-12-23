import React from "react";
import Navbar from "../../compnents/Navbar/Navbar";
import Hero from "../../compnents/Hero/Hero";
import Slide from "../../compnents/Slide/Slide";
import Footer from "../../compnents/Footer/Footer";
import Help from "../../compnents/Help/Help";

const Acceuil = () => {
  return(
    <div>
      <Navbar/>
      <Hero/>
      <Slide/>
      <Help/>
      <Footer/>
    </div>
  )
}

export default Acceuil