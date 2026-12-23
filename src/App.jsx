import React from 'react';
import { BrowserRouter as Router, Route, Routes, BrowserRouter} from 'react-router-dom';
import Accueil from './pages/Acceuil/Acceuil';
import Recherche from './pages/Recherche/Recherche';
import Profile from './pages/Profile/Profile';
import MesPubli from './pages/MesPubli/MesPubli';
import MesProjet from './pages/MesProjet/MesProjet';
import MesEncadrement from './pages/MesEncadrement/MesEncadrement';
import TableauDeBord from './pages/TableauDeBord/TableauDeBord';
import Statistique from './pages/Statistique/Statistique';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/Recherche" element={<Recherche />} />
        <Route path="/Profile/Compte" element={<Profile />} />
        <Route path="/Profile/TableauDeBord" element={<TableauDeBord/>}/>
        <Route path="/Profile/MesPublications" element={<MesPubli/>}/>
        <Route path="/Profile/MesProjets" element={<MesProjet/>}/>
        <Route path="/Profile/MesEncadrements" element={<MesEncadrement/>}/>
        <Route path="/Recherche/Statistique" element={<Statistique/>}/>
      </Routes>
    </Router>
  );
};

export default App;