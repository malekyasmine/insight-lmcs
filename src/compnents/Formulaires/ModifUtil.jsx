import React, { useState } from "react";

import "./Modal.css";
export const ModifUtil = ({closeUtil}) => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };
  return(
   <div className="modal-container" onClick={(e) =>{
    if(e.target.className === "modal-container")
    closeUtil();}}>
    <div className="modal">
     <h2>Utilisateur :</h2>
       
 <form >
   <div>
    <div className="align">
    <div className="form-group">
<label htmlFor="page"> User-Id</label>
<input  type="text" placeholder="id-user" required/>
</div>
</div>
<div className="align">

<div className="form-group">
<label htmlFor="page">Email</label>
<input name="page "  type="email" placeholder="l'email" required/>
</div>
</div>
</div>
<div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Mot de passe</label>
<input name="page "  type="password"  placeholder="mot de passe" required/>
</div >
</div>
<div className="align">
<div  className="form-group"> 
<label htmlFor="page">Role</label>
<select name="role" value={selectedOption} onChange={handleOptionChange}>
<option value="Directeur">Directeur</option>
    <option value="Assistant">Assistant</option>
    <option value="Chercheur">Chercheur</option>
    <option value="Admin">Admin</option>
</select>
</div>
</div>
</div>

<div>
<div className="align">
<div  className="form-group"> 
{selectedOption === "Chercheur" && (
      <div>
          <label htmlFor="page">Chercheur-Id</label>
           <input name="page " type="text"  placeholder="id de chercheur"required/>
      </div>
      )}
</div>
</div>
</div>



<div className="align">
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

export default ModifUtil