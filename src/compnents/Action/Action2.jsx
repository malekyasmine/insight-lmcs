import React, { useState, useRef, useEffect } from 'react';
import "./Action1.css";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import DeleteMsg from '../DeleteMsg/DeleteMsg';
import ModifPubli from '../Formulaires/ModifPubli';

const Action2 = () => {

  const [showAction, setShowAction] = useState(false);
  const [showDelete,setShowDelete] = useState(false);
  const[publOpen,setPublOpen]=useState(false);
  const actionRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (actionRef.current && !actionRef.current.contains(event.target)) {
        setShowAction(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [actionRef]);

  return (
    <>
      <div className="Action" ref={actionRef}>
        <div className="Action-container">
          <p onClick={() => setShowAction(!showAction)}>...</p>
          {showAction &&
            <div className="Actions">
              <ul>
                <li onClick={() => setPublOpen(true)}><MdEdit className='Action-icon'/>Modifier</li>
                <li onClick={() => setShowDelete(true)}><MdDelete className='Action-icon'/>Supprimer</li>
              </ul>
            </div>
          }
        </div>
      </div>
      {publOpen && <ModifPubli closePubl={() => setPublOpen(false)} />}
      {showDelete && <DeleteMsg closeDelete={() => setShowDelete(false)}/>}
    </>
  );
};

export default Action2;