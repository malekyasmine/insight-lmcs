import React from "react";

import "./Modal.css";
export const ModifEncad = ({closeEncad}) => {
  return(
   <div className="modal-container" onClick={(e) =>{
    if(e.target.className === "modal-container")
    closeEncad();}}>
    <div className="modal">
     <h2>Encadrement :</h2>  
<form >
    <div>
    <div class="align">
<div className="form-group">
<label htmlFor="page"> id-Encadrement</label>
<input name="page "   placeholder="id-Encadrement" required/>
</div>
</div>

<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Type</label>
<input name="page "  placeholder="le type" required/>
</div>
</div>
</div>
<div>
<div class="align">
<div className="form-group">
<label htmlFor="page">Titre </label>
<input name="page "  placeholder="le titre" required/>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Encadreur</label>
<input name="page "   placeholder="l'Encadreur" required/>
</div >
</div>
</div>
<div>
<div class="align">
<div className="form-group">
<label htmlFor="page">Role</label>
<select name="role">
<option value="">Encadreurs</option>
    <option value="">co-Encadrerur</option>
    <option value="">Encadrerur-externe</option>
</select>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Noms des etudiants</label>
<input name="page "   placeholder="Nom des etudiants" required/>
</div>
</div>
</div>
<div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Date debut</label>
<input name="page " type="date"  placeholder="date-debut"required/>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Date fin </label>
<input name="page " type="date"  placeholder="date-fin" required/>
</div>
</div>
</div>
<div>
<div class="align">
<div className="form-group">
<label htmlFor="page">Encadreurs externes</label>
<input name="page "   placeholder="les encadreurs externes " required/>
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

export default ModifEncad