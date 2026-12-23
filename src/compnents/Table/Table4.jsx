import React from "react";
import './Table4.css';
import { MdDeleteOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import Action4 from "../Action/Action4";

const Table4 = (props) => {
  return( 
     <div className={`table4 ${props.showEncadrement? 'show-table' :'hide-table' }`}>
         <table className="table4">
            <thead>
                <tr>
                    <th>Titre</th>
                    <th>Type</th>
                    <th>Encadreurs</th>
                    <th>Encadreur-externe</th>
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
                    <td><Action4/></td>  
                </tr>
                <tr>
                <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>   
                    <td><Action4/></td>  
                </tr>
                <tr>
                <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>   
                    <td><Action4/></td>   
                </tr>
                <tr>
                <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>   
                    <td><Action4/></td>  
                </tr>
                <tr>
                <td>////// </td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td>////////</td> 
                    <td>////////</td>   
                    <td><Action4/></td>   
                </tr>
            </tbody>
         </table>
     </div>
  )
}

export default Table4