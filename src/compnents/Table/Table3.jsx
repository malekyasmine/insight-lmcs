import React from "react";
import './Table3.css';
import { MdDeleteOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import Action3 from "../Action/Action3";

const Table3 = (props) => {
  return( 
     <div className={`table3 ${props.showConf? 'show-table' :'hide-table' }`}>
         <table className="table3">
            <thead>
                <tr>
                    <th>Accronyme</th> 
                    <th>Nom</th>
                    <th>Type</th>
                    <th>Periodicité</th>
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
                    <td><Action3/></td>  
                </tr>
                <tr>
                <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>    
                    <td><Action3/></td>  
                </tr>
                <tr>
                <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>    
                    <td><Action3/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>    
                    <td><Action3/></td>  
                </tr>
                <tr>
                    <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td>    
                    <td><Action3/></td>   
                </tr>
            </tbody>
         </table>
     </div>
  )
}

export default Table3