import React from "react";

import "./Modal.css";
export const ModifModal = ({closeModal}) => {
  return(
   <div className="modal-container" onClick={(e) =>{
    if(e.target.className === "modal-container")
    closeModal();}}>
    <div className="modal">
        
<form >
    <h2 >Chercheur :</h2>
<div>
<div className="align">
<div className="form-group">
<label htmlFor="page">Chercheur-ID</label>
<input name="page "   placeholder="chercheur id" required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Nom</label>
<input name="page "  placeholder="Nom" required/>
</div>
</div>
<div className="align">
<div className="form-group">
<label htmlFor="page">Orcid</label>
<input name="page "  placeholder="orcid" required/>
</div>
</div>
</div>
<div>
    <div className="align">
<div  className="form-group"> 
<label htmlFor="page">Email</label>
<input type="email"    placeholder="Email" required/>
</div >
</div>
<div className="align">
<div className="form-group">
<label htmlFor="page">Téléphone</label>
<input type="tel"    placeholder="Numero de telephone" required/>
</div>
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Diplome</label>
<input name="page "   placeholder="Diplome" required/>
</div>
</div>
</div>
<div>
<div className="align">
<div  className="form-group "> 
<label htmlFor="page">Etablissement d'origine</label>
<input name="page "   placeholder="etablissement" required/>
</div>
</div>
<div className="align">
<div  className="form-group "> 
<label htmlFor="page">Qualitè</label>
<select name="qualite">
    <option value="">Chercheur</option>
    <option value="">Enseignant-Chercheur</option>
    <option value="">Doctorant</option>
</select>
</div>
</div>
<div className="align">
<div className="form-group ">
<label htmlFor="page">Grade-enseignement</label>
<input name="page "   placeholder="grade d'enseignement" required/>
</div>
</div>
</div>
<div>
<div className="align">
<div  className="form-group "> 
<label htmlFor="page">Grade-recherche</label>
<input name="page "   placeholder="grade de recherche" required/>
</div>
</div>
<div className="align">
<div  className="form-group "> 
<label htmlFor="page">Hindex</label>
<input name="page "   placeholder="H-index" required/>
</div>
</div>
<div className="align">
<div  className="form-group "> 
<label htmlFor="page">Equipe</label>
<input name="page "   placeholder="equipe" required/>
</div>
</div>
</div>
<div >
<div className="align">
<div className="form-group ">
<label htmlFor="page">Statut</label>
<select name="statut" >
<option value="All">Actif</option>
<option value="ALL">non-Actif</option>
</select>
</div>
</div>
<div className="align">
<div  className="form-group "> 
<label htmlFor="page">URL-DBLP</label>
<input type="url"   placeholder="URL-DBLP" required/>
</div>
</div>
<div className="align">
<div className="form-group ">
<label htmlFor="page">URL-Google-Scholar</label>
<input type="url"    placeholder="URL-google" required/>
</div>
</div>
</div>
<div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">URL-ReasearcGateh</label>
<input  type="url"   placeholder="URL-recherche" required/>
</div>
</div>
<div className="align">
<div className="form-group ">
<label htmlFor="page">URL-Personelles</label>
<input type="url"  placeholder="URL-personelle" required/>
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

export default ModifModal
