import React from "react";
import './Table2.css';
import { MdDeleteOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import Action2 from "../Action/Action2";

const Table2 = (props) => {
  return( 
     <div className={`table2 ${props.showPubli? 'show-table' :'hide-table' }`}>
         <table className="table2">
            <thead>
                <tr>
                    <th>Accronyme</th>
                    <th>Année</th>
                    <th>Titre</th>
                    <th>Page</th>
                    <th>Chercheur</th>
                    <th>Rang-chercheur</th>
                    <th>Volume</th>
                    <th>Lien</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>  
                    <td>////////</td> 
                    <td>/////</td>   
                    <td>/////</td>    
                    <td><Action2/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>/////</td>      
                    <td>/////</td>       
                    <td><Action2/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>
                    <td>////////</td> 
                    <td>/////</td>        
                    <td>/////</td>      
                    <td><Action2/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>/////</td>    
                    <td>/////</td>   
                    <td><Action2/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>/////</td>       
                    <td>/////</td>      
                    <td><Action2/></td>  
                </tr>
            </tbody>
         </table>
     </div>
  )
}

export default Table2