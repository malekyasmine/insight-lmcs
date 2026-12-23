import React from "react"; 
import './Table6.css';
import userpic from "../../assets/user-pic.png";
import Action6 from "../Action/Action6";

const Table6 = (props) => {
  return( 
    <div className={`Table6 ${props.mobileMenu?'mobile-Table6':''}`}>
        <div className="Table6-container">
         {/* <h2>Utilisateurs :</h2> */}
         <table className="table6">
            <thead>
                <tr>
                    <th>Photo</th>
                    <th>User-Id</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><img src={userpic} className="user-pic2"></img></td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td><Action6/></td>  
                    
                </tr>
                <tr>
                <td><img src={userpic} className="user-pic2"></img></td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td><Action6/></td>   
                </tr>
                <tr>
                <td><img src={userpic} className="user-pic2"></img></td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td><Action6/></td>  
                </tr>
                <tr>
                <td><img src={userpic} className="user-pic2"></img></td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td><Action6/></td>  
                </tr>
                <tr>
                <td><img src={userpic} className="user-pic2"></img></td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td><Action6/></td>  
                </tr>
                <tr>
                <td><img src={userpic} className="user-pic2"></img></td>
                    <td>/////////////</td>
                    <td>//////////</td>
                    <td>////////</td> 
                    <td><Action6/></td>  
                </tr>
            </tbody>
         </table>
         </div>
     </div>
  )
}

export default Table6