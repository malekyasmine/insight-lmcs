import React, { useRef } from "react";
import { IoIosArrowBack , IoIosArrowForward} from "react-icons/io";
import './Slide.css';

const Slide = () => {

    const slider = useRef();
    let tx = 0;
    const slideForward = () =>{
         if(tx > -50){
            tx -=25;
         }
         slider.current.style.transform = `translateX(${tx}%)`
    }

    const slideBackward = () =>{
        if(tx < 0){
            tx +=25;
         }
         slider.current.style.transform = `translateX(${tx}%)`
    }

    return (
        <div className="slides">
        <div className="titre">
        <h2>Actualités</h2>
        <p className="com">Recherches, Chercheurs, Publications..</p>
        </div>
        <IoIosArrowForward className="next-btn" onClick={slideForward}/>
        <IoIosArrowBack className="back-btn" onClick={slideBackward}/>
        <div className="slider">
            <ul ref={slider}>
                <li>
                  <div className="slide">
                      <div className="heading">
                        <h4>ajouter titre ici 1</h4>   
                       </div>
                    <div>
                        <p>ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici.
                        </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="slide">
                      <div className="heading">
                        <h4>ajouter titre ici 2</h4>   
                      </div>
                    <div>
                        <p>ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici.
                        </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="slide">
                      <div className="heading">
                        <h4>ajouter titre ici 3</h4>   
                       </div>
                    <div>
                        <p>ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici.
                        </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="slide">
                      <div className="heading">
                        <h4>ajouter titre ici 4</h4>   
                       </div>
                    <div>
                        <p>ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici,ajoutez votre texte ici,
                        ajoutez votre texte ici.
                        </p>
                    </div>
                  </div>
                </li>
            </ul>
        </div>
        </div>
    )
}

export default Slide 