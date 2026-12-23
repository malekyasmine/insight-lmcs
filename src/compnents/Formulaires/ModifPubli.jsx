import React from "react";

import "./Modal.css";
export const ModifPubli = ({closePubl}) => {
  return(
   <div className="modal-container" onClick={(e) =>{
    if(e.target.className === "modal-container")
    closePubl();}}>
        <div className="modal">
        <h2>Publication :</h2>
       
<form >
   <div>
    <div class="align">
<div className="form-group">
<label htmlFor="page">Acronyme</label>
<input name="page "   placeholder="Acronyme" required/>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Annèe</label>
<input name="page "  placeholder="annee de publiction" required/>
</div>
</div>
</div>
<div>
<div class="align">
<div className="form-group">
<label htmlFor="page">Chercheur-id </label>
<input name="page "  placeholder="id de chercheur" required/>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Rang-chercheur</label>
<input name="page "   placeholder="le rang de chercheur" required/>
</div >
</div>
</div>
<div>
<div class="align">
<div className="form-group">
<label htmlFor="page">Titre</label>
<input name="page "   placeholder="le titre" required/>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Page</label>
<input name="page "   placeholder="page" required/>
</div>
</div>
</div>
<div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Volume</label>
<input name="page "   placeholder="volume"required/>
</div>
</div>
<div class="align">
<div  className="form-group"> 
<label htmlFor="page">Lien</label>
<input name="page "   placeholder="lien" required/>
</div>
</div>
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

export default ModifPubli