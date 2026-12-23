import React, { useState, useRef } from "react";
import { FaSearch } from "react-icons/fa"; 

const SearchScroler = (props) => {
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
      <input
        type="text"
        id="recherche"
        className="search-box"
        placeholder="Rechercher"
        value={valeurInput}
        ref={inputRef}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        onChange={(e) => setValeurInput(e.target.value)}
      />
            <FaSearch className="search-icon"/>
      {showScrole && (
        <div className={`scroler searchscroler ${props.mobileMenu? 'mobilepos' : ''}`} onMouseDown={(e) => e.preventDefault()}>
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

export default SearchScroler