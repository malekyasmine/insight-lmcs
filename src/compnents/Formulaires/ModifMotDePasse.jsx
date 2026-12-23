import React from "react";

import "./Modal.css";
export const ModifMotDePasse = ({closeMDP}) => {
  return(
   <div className="modal-container" onClick={(e) =>{ if(e.target.className === "modal-container") closeMDP();}}>
    <div className="modal">
      <h2>Mot De Passe :</h2> 
<form >
       <div className="form-group">
           <label htmlFor="page">Ancien mot de passe </label>
           <input placeholder="Ancien" required/>
      </div>
      <div className="form-group">
           <label htmlFor="page">Nouveau mot de passe </label>
           <input placeholder="Nouveau" required/>
      </div>
      <div className="form-group">
           <label htmlFor="page">Confirmez votre mot de passe </label>
           <input placeholder="Confirmer" required/>
      </div>

<div className=" btn-pos">
<button type="submit"   className="btn">Enregistrer</button>
<button type="reset"  className="btn btn-annuler" >Annuler</button>
</div>



</form>
   </div>
   </div>
   
   
  );
};

export default ModifMotDePasse