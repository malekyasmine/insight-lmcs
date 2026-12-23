import React, { useState, useRef } from "react";
import './FilterScroler.css';

const FilterScroler = ({ label,taille}) => {
  const [showScrole, setShowScrole] = useState(false);
  const [valeurInput, setValeurInput] = useState('');
  const inputRef = useRef(null); // Référence à l'input

  const handleClick = (texte) => {
    setValeurInput(texte);
    // Focus sur l'input après avoir sélectionné un élément de la liste
    inputRef.current.focus();
  };

  const handleInputFocus = () => {
    setShowScrole(true);
  };

  const handleInputBlur = () => {
    // Vérifier si le focus est toujours sur l'input ou non
    setTimeout(() => {
      if (!inputRef.current.contains(document.activeElement)) {
        setShowScrole(false);
      }
    }, 0);
  };

  return (
    <div className="filterscroler">
      <label className="filter-label"> {label} </label>
      <input
        type="text"
        className={`${taille} filter-box`}
        placeholder="All"
        value={valeurInput}
        ref={inputRef}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        onChange={(e) => setValeurInput(e.target.value)}
      />
      {showScrole && (
        <div className="scroler" onMouseDown={(e) => e.preventDefault()}>
          <ul>
            <li onClick={() => handleClick('Texte 1')}>Texte 1</li>
            <li onClick={() => handleClick('Texte 2')}>Texte 2</li>
            <li onClick={() => handleClick('Texte 3')}>Texte 3</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default FilterScroler;