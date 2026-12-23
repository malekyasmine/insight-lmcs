import React, { useState, useRef, useEffect } from 'react';
import './ExcelBtn.css';
import { IoMdDownload } from "react-icons/io";

const ExcelBtn = () => {
    const[showListExcel,setShowListExcel]=useState(false);
    const actionRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (actionRef.current && !actionRef.current.contains(event.target)) {
        setShowListExcel(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [actionRef]);

  return (
    <div className='ExcelBtn' ref={actionRef}>
        <button className='btn-download' onClick={()=> setShowListExcel(!showListExcel)}>
            Télécharger<IoMdDownload className='download-icon'/>
            </button>
        {/* {showListExcel &&  */}
         <div className={`listexcel ${showListExcel ? 'show' : ''}`}>
            <ul>
                <li> Chercheurs</li>
                <li>Publications</li>
                <li>Conf/Journaux</li>
                <li>Encadrements</li>
                <li>Projets</li>
            </ul>
         </div>
        {/* } */}
    </div>
  );
};

export default ExcelBtn;