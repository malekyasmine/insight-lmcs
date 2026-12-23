import React from "react";
import './PageTitle.css';

const PageTitle = ({Title}) => {
  return( 
    <div className="pagetitle">
         <h2>{Title}</h2>
    </div>
  )
}
export default PageTitle