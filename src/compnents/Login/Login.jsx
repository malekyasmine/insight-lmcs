import React from "react";
import './Login.css';
import { IoClose } from "react-icons/io5";
import { FaGoogle } from "react-icons/fa";
import google from "../../assets/logo_google.png";

const Login = ({closeComponent}) =>{

  return(
    <div className="login-form">
      <div className="formulaire">
        <form method="post">
        <h3>Connectez Vous à Votre Compte :</h3>
           <input type="email" className="box" placeholder="Email" required />
           <input type="password" className="box" placeholder="Mot de passe"  required />
           <p> mot de passe oublier? <a href=""></a></p>
           <div className="center">
           <input type="submit" className="btn-se-connecter" value="Se connecter"/></div>
           
           <IoClose className="close-icon" onClick={() => closeComponent(false)}/>
       </form>
       <div className="center">
       <button className="btn-google"><img className="logo_google" src={google} width={20} margin-right={10}></img>Continuer avec Google</button>
       </div>
    </div>
    </div>
  )
}

export default Login