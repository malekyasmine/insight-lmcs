import React, { useState, useRef, useEffect } from 'react';
import "./Action1.css";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import ModifModal from '../Formulaires/ModifModal';
import DeleteMsg from '../DeleteMsg/DeleteMsg';

const Action1 = () => {

  const [showAction, setShowAction] = useState(false);
  const [showDelete,setShowDelete] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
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
                <li onClick={() => setModalOpen(true)}><MdEdit className='Action-icon'/>Modifier</li>
                <li onClick={() => setShowDelete(true)}><MdDelete className='Action-icon'/>Supprimer</li>
              </ul>
            </div>
          }
        </div>
      </div>
      {modalOpen && <ModifModal closeModal={() => setModalOpen(false)} />}
      {showDelete && <DeleteMsg closeDelete={() => setShowDelete(false)}/>}
    </>
  );
};

export default Action1;