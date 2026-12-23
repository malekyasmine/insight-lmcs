import React from "react";

import "./Modal.css";
export const ModifProjet = ({closeProjet}) => {
  return(
   <div className="modal-container" onClick={(e) =>{
    if(e.target.className === "modal-container")
    closeProjet();}}>
    <div className="modal">
       <h2>Projet :</h2>
<form >
    <div>
    <div class="align">
<div className="form-group">
<label htmlFor="page"> id-Projet</label>
<input name="page "   type="text" placeholder="id-projet" required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Intitulè</label>
<input name="page "  type="text" placeholder="intitule" required/>
</div>
</div>
</div>
<div>
<div className="align">
<div className="form-group">
<label htmlFor="page">Domaine</label>
<input name="page "  type="text" placeholder="le domaine" required/>
</div>
</div>

<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Chef de Projet</label>
<input name="page "  type="text"  placeholder="Cherf de projet" required/>
</div >
</div>
</div>
<div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Membres</label>
<input name="page "   type="text"placeholder=" les membres" required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Date debut</label>
<input name="page " type="date"  placeholder="date-debut"required/>
</div>
</div>
</div>
<div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Date fin </label>
<input name="page "  type="date" placeholder="date-fin" required/>
</div>
</div>




<div className=" btn-pos">
<button type="submit"   className="btn">Enregistrer</button>
<button type="reset"  className="btn btn-annuler" >Annuler</button>
</div>

</div>
</form>
   </div>
   </div>
   
   
  );
};

export default ModifProjet