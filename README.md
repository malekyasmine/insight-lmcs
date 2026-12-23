<div align="center">

# Insight LMCS

**Suivi des productions scientifiques et de l'encadrement des chercheurs du laboratoire LMCS**

![React](https://img.shields.io/badge/React-16-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

<img src="docs/screenshots/accueil.jpg" alt="Page d'accueil d'Insight LMCS" width="850">

</div>

## Sommaire

- [À propos](#à-propos)
- [Fonctionnalités par rôle](#fonctionnalités-par-rôle)
- [Démonstration](#démonstration)
- [Technologies](#technologies)
- [Installation](#installation)
- [Routes](#routes)
- [Structure du projet](#structure-du-projet)
- [Périmètre du dépôt](#périmètre-du-dépôt)

## À propos

**Insight LMCS** est une application web conçue pour le [Laboratoire de Méthodes de Conception de Systèmes (LMCS)](https://lmcs.esi.dz/) de l'[École nationale Supérieure d'Informatique (ESI)](https://www.esi.dz/) d'Alger.

Elle centralise les informations du laboratoire (chercheurs, publications, conférences et journaux, encadrements, projets) afin d'en faciliter la collecte, la consultation, la mise à jour et l'analyse.

Ce dépôt contient le **frontend** de l'application.

## Fonctionnalités par rôle

Chaque rôle connecté dispose des accès du visiteur, complétés par les siens.

| Rôle | Accès |
| --- | --- |
| **Visiteur** | Recherche par mot-clé et par filtres, export des résultats en Excel, statistiques du laboratoire |
| **Chercheur** | Profil et statistiques personnelles, ajout, modification et suppression de ses publications, projets et encadrements |
| **Assistant** | Tableau de bord, gestion des utilisateurs, des chercheurs et des conférences/journaux, import Excel, lancement d'une mise à jour des données |
| **Directeur / Admin** | Accès de l'assistant, plus la modification des rôles et des mots de passe des utilisateurs |

## Démonstration

> Les captures proviennent du guide d'utilisation de l'application complète, connectée à ses données. Les photos et coordonnées personnelles ont été masquées.

### Recherche et consultation

Cinq catégories sont accessibles depuis une même page : chercheurs, publications, conférences/journaux, encadrements et projets. Chacune a ses propres filtres, et les résultats se téléchargent au format Excel.

<img src="docs/screenshots/recherche.png" alt="Page de recherche avec la liste des chercheurs" width="850">

### Authentification

La connexion se fait par e-mail et mot de passe. À la première connexion, le compte s'active avec Google et le mot de passe est ensuite envoyé par e-mail.

<img src="docs/screenshots/connexion.jpg" alt="Fenêtre de connexion" width="850">

### Espace chercheur

Le profil réunit les informations du chercheur, ses compteurs d'activité et les raccourcis d'ajout.

<img src="docs/screenshots/profil.png" alt="Profil d'un chercheur" width="850">

| Statistiques personnelles | Suppression avec confirmation |
| :---: | :---: |
| <img src="docs/screenshots/statistiques-chercheur.png" alt="Graphiques d'activité du chercheur"> | <img src="docs/screenshots/suppression.png" alt="Confirmation de suppression d'une publication"> |

### Tableau de bord

L'assistant, le directeur et l'admin y gèrent les utilisateurs et les données du laboratoire.

<img src="docs/screenshots/tableau-de-bord.png" alt="Tableau de bord d'administration" width="850">

| Statistiques du laboratoire | Ajout d'un utilisateur |
| :---: | :---: |
| <img src="docs/screenshots/statistiques-labo.png" alt="Graphiques du laboratoire"> | <img src="docs/screenshots/ajout-utilisateur.png" alt="Formulaire d'ajout d'un utilisateur"> |
| **Import depuis Excel** | **Mise à jour des données** |
| <img src="docs/screenshots/import-excel.png" alt="Import d'un fichier Excel"> | <img src="docs/screenshots/mise-a-jour.png" alt="Lancement d'une mise à jour"> |

## Technologies

| Outil | Usage |
| --- | --- |
| [React 16](https://react.dev/) | Interface en composants fonctionnels et hooks |
| [Vite 5](https://vitejs.dev/) | Serveur de développement et build |
| [React Router 6](https://reactrouter.com/) | Navigation entre les pages |
| [React Icons](https://react-icons.github.io/react-icons/) | Icônes |
| CSS | Styles écrits à la main, un fichier par composant |
| ESLint | Analyse statique du code |

## Installation

**Prérequis :** Node.js 18 ou plus récent, et npm.

```bash
git clone https://github.com/malekyasmine/insight-lmcs.git
cd insight-lmcs
npm install react-router-dom@6 --legacy-peer-deps
npm run dev
```

L'application est ensuite disponible sur <http://localhost:5173>.

> La commande d'installation récupère toutes les dépendances du projet. Elle nomme `react-router-dom` car ce paquet n'est pas encore déclaré dans `package.json`, et `--legacy-peer-deps` est nécessaire car `framer-motion` 11 attend React 18.

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Sert localement la version de production |
| `npm run lint` | Analyse le code avec ESLint |

## Routes

| Route | Page |
| --- | --- |
| `/` | Accueil |
| `/Recherche` | Recherche et consultation |
| `/Recherche/Statistique` | Statistiques |
| `/Profile/Compte` | Profil du chercheur |
| `/Profile/MesPublications` | Publications du chercheur |
| `/Profile/MesProjets` | Projets du chercheur |
| `/Profile/MesEncadrements` | Encadrements du chercheur |
| `/Profile/TableauDeBord` | Tableau de bord d'administration |

## Structure du projet

```text
insight-lmcs/
├── docs/screenshots/     # Captures utilisées dans ce README
├── public/               # Fichiers statiques
├── src/
│   ├── assets/           # Images et logos
│   ├── compnents/        # Composants réutilisables
│   │   ├── Filters/      # Filtres de chaque catégorie
│   │   ├── Formulaires/  # Formulaires d'ajout et de modification
│   │   ├── Table/        # Tableaux de données
│   │   └── ...
│   ├── pages/            # Une page par route
│   ├── App.jsx           # Déclaration des routes
│   └── main.jsx          # Point d'entrée
├── index.html
└── vite.config.js
```

## Périmètre du dépôt

Cette version correspond à l'**interface seule** : les pages, la navigation, les filtres et les formulaires sont en place avec des données d'exemple. Le backend, l'authentification réelle, les graphiques et la page d'aide visibles dans le guide n'en font pas partie.

## Autrice / Auteur

Frontend développé par [@malekyasmine](https://github.com/malekyasmine) dans le cadre d'un projet pour le laboratoire LMCS de l'ESI.
