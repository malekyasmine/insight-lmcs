import React from "react";
import './Table5.css';
import { MdDeleteOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import Action5 from "../Action/Action5";

const Table5 = (props) => {
  return( 
     <div className={`table5 ${props.showProjet? 'show-table' :'hide-table' }`}>
         <table className="table5">
            <thead>
                <tr>
                    <th>Intitulé</th>
                    <th>Domaine</th>
                    <th>Chef du projet</th>
                    <th>Membres</th>
                    <th>Date debut</th>
                    <th>Date fin</th>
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
                    <td><Action5/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>    
                    <td><Action5/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>
                    <td>////////</td>     
                    <td><Action5/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>   
                    <td><Action5/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>      
                    <td><Action5/></td>  
                </tr>
            </tbody>
         </table>
     </div>
  )
}

export default Table5