import React from "react";
import './DeleteMsg.css';
import { IoClose } from "react-icons/io5";

const DeleteMsg = ({closeDelete}) => {
  return(
    <div className="DeleteMsg" onClick={(e) =>{
      if(e.target.className === "DeleteMsg")
      closeDelete();}}>
        <div className="Delete-box">
        <p>Voulez Vous Supprimer Cet élement ?</p>
        <div className="DeleteMsg-btn">
            <button className="Delete-btn oui">Supprimer</button>
            <button className="Annuler-btn non">Annuler</button>
        </div>
        </div>
    </div>
  )
}

export default DeleteMsg