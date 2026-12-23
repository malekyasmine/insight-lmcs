import React from "react";

import "./Modal.css";
export const ModifConf = ({closeConf}) => {
  return(
   <div className="modal-container" onClick={(e) =>{ if(e.target.className === "modal-container") closeConf();}}>
    <div className="modal">
      <h2>Conférence/Journal :</h2> 
<form >
    <div>
   <div className="align">
<div className="form-group">
<label htmlFor="page">Acronyme</label>
<input name="page "   placeholder="Acronyme" required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Nom</label>
<input name="page "  placeholder="Nom" required/>
</div>
</div>
</div>
<div>
<div className="align">
<div className="form-group">
<label htmlFor="page">Maison-d'edition </label>
<input name="page "  placeholder="Maison-d'edition " required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Rang-chercheur</label>
<input name="page "   placeholder="le rang de chercheur" required/>
</div >
</div>
</div>
<div>
<div className="align">
<div className="form-group">
<label htmlFor="page">Type</label>
<input name="page "   placeholder="le type" required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Periodicite</label>
<input name="page "   placeholder="periodicite" required/>
</div>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Lien</label>
<input name="page "   placeholder="le lien"required/>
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

export default ModifConf