import React ,{useState } from "react"
import './Searchbar.css';
import { FaSearch } from "react-icons/fa"; 
import { IoIosArrowDown,IoIosArrowUp } from "react-icons/io";
import Filter1 from "../Filters/Filter1";
import Table1 from "../Table/Table1";
import Table2 from "../Table/Table2";
import Table3 from "../Table/Table3";
import Table4 from "../Table/Table4";
import Table5 from "../Table/Table5";
import Filter2 from "../Filters/Filter2";
import Filter3 from "../Filters/Filter3";
import Filter4 from "../Filters/Filter4";
import Filter5 from "../Filters/Filter5";
import SearchScroler from "../SearchScroler/SearchScroler";
import ExcelBtn from "../ExcelBtn/ExcelBtn";


const Searchbar = (props) => {
  const[showFilters,setShowFilters]= useState(false);
  const[showChercheur,setShowChercheur]= useState(true);
  const[showPubli,setShowPubli]= useState(false);
  const[showConf,setShowConf]= useState(false);
  const[showEncadrement,setShowEncadrement]= useState(false);
  const[showProjet,setShowProjet]= useState(false);

  return(
    <div className={`${props.mobileMenu? '' :'marg' }`}>
        <div className="Searchbar">
            <div className="search">
            <SearchScroler mobileMenu={props.mobileMenu}/>
            </div>
            <ul>
                <li className={`cat ${showChercheur? 'souligner' :'' }`} onClick={() => {setShowChercheur(true); setShowConf(false);
                setShowPubli(false);setShowEncadrement(false); setShowProjet(false)}}>Chercheurs</li>

                <li className={`cat ${showPubli? 'souligner' :'' }`} onClick={() => {setShowChercheur(false); setShowConf(false);
                setShowPubli(true);setShowEncadrement(false); setShowProjet(false)}}>Publications</li>

                <li className={`cat ${showConf? 'souligner' :'' }`} onClick={() => {setShowChercheur(false); setShowConf(true);
                setShowPubli(false);setShowEncadrement(false); setShowProjet(false)}}>Conférences/Journaux</li>

                <li className={`cat ${showEncadrement? 'souligner' :'' }`} onClick={() => {setShowChercheur(false); setShowConf(false);
                setShowPubli(false);setShowEncadrement(true); setShowProjet(false)}}>Encadrements</li>

                <li className={`cat ${showProjet? 'souligner' :'' }`} onClick={() => {setShowChercheur(false); setShowConf(false);
                setShowPubli(false);setShowEncadrement(false); setShowProjet(true)}}>Projets</li>
            </ul>
           
            <button className="btn-filter" onClick={() => {setShowFilters(!showFilters);}}>
                  Filtre <IoIosArrowDown className={`down-icon ${showFilters?'hide-icon':''}`}/>
                          <IoIosArrowUp className={`down-icon ${showFilters?'':'hide-icon'}`}/>
                  </button>
             <div className="btn-excel">
                  <ExcelBtn/>
            </div>
        </div> 
        <div className={` ${showFilters?'':'hide-filters'}`}>
           <div className={` ${showChercheur?'':'hide-filters'}`}>  <Filter1/>  </div>
           <div className={` ${showPubli?'':'hide-filters'}`}>  <Filter2/>  </div>
           <div className={` ${showConf?'':'hide-filters'}`}>  <Filter3/>  </div>
           <div className={` ${showEncadrement?'':'hide-filters'}`}>  <Filter4/> </div>
           <div className={` ${showProjet?'':'hide-filters'}`}>  <Filter5/> </div>
        </div>
        <Table1 showChercheur={showChercheur}/>
        <Table2 showPubli={showPubli}/>
        <Table3 showConf={showConf}/>
        <Table4 showEncadrement={showEncadrement}/> 
        <Table5 showProjet={showProjet}/>
        </div>
  )
}

export default Searchbar