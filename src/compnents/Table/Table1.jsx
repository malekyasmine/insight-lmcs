import React from "react";
import './Table1.css';
import Action1 from "../Action/Action1";

const Table1 = (props) => {
  return( 
     <div className={`table1 ${props.showChercheur? 'show-table' :'hide-table' }`}>
         <table className="table1">
            <thead>
                <tr> 
                    <th>Matricule</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Tel</th>
                    <th>Diplome</th>
                    <th>Grade-chercheur</th>
                    <th>Etablissement-d'origine</th>
                    <th>URL-dblb</th>
                    <th>URL-perso</th>
                    <th>URL-google</th>
                    <th>URL-Research</th>
                    <th>h-index</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>////// </td>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>  
                    <td>////////</td> 
                    <td>/////</td>   
                    <td>/////</td>     
                    <td>/////</td>  
                    <td>/////</td> 
                    <td>/////</td> 
                    <td><Action1/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>/////</td>      
                    <td>/////</td>     
                    <td>/////</td>  
                    <td>/////</td> 
                    <td>/////</td> 
                    <td><Action1/></td> 
                </tr>
                <tr>
                    <td>////// </td>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>
                    <td>////////</td> 
                    <td>/////</td>        
                    <td>/////</td>     
                    <td>/////</td>  
                    <td>/////</td> 
                    <td>/////</td> 
                    <td><Action1/></td> 
                </tr>
                <tr>
                    <td>////// </td>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>/////</td>       
                    <td>/////</td>     
                    <td>/////</td>  
                    <td>/////</td> 
                    <td>/////</td> 
                    <td><Action1/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>/////</td>       
                    <td>/////</td>     
                    <td>/////</td>  
                    <td>/////</td> 
                    <td>/////</td> 
                    <td><Action1/></td> 
                </tr>
            </tbody>
         </table>
        
     </div>
  )
}

export default Table1