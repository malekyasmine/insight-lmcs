<div align="center">

# Insight LMCS

**English** | [Français](README.fr.md)

**Tracking the scientific output and student supervision of the LMCS research laboratory**

![React](https://img.shields.io/badge/React-16-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

<img src="docs/screenshots/accueil.jpg" alt="Insight LMCS home page" width="850">

</div>

## Table of contents

- [About](#about)
- [Features by role](#features-by-role)
- [Demo](#demo)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Scope of this repository](#scope-of-this-repository)

## About

**Insight LMCS** is a web application designed for the [LMCS laboratory](https://lmcs.esi.dz/) (Laboratoire de Méthodes de Conception de Systèmes) at [ESI](https://www.esi.dz/), the national higher school of computer science in Algiers, Algeria.

It brings the laboratory's information together in one place (researchers, publications, conferences and journals, supervisions, projects) to make it easier to collect, browse, update and analyse.

This repository contains the **frontend** of the application. The user interface is in French, the working language of the laboratory.

## Features by role

Each signed-in role has the visitor's access, plus its own.

| Role | Access |
| --- | --- |
| **Visitor** | Keyword search and filters, Excel export of the results, laboratory statistics |
| **Researcher** | Profile and personal statistics; add, edit and delete their own publications, projects and supervisions |
| **Assistant** | Dashboard, management of users, researchers and conferences/journals, Excel import, data update |
| **Director / Admin** | Same access as the assistant, plus editing user roles and passwords |

## Demo

> The screenshots come from the user guide of the full application, connected to its data. Photos and personal contact details have been masked.

### Search and browse

Five categories are available from a single page: researchers, publications, conferences/journals, supervisions and projects. Each one has its own filters, and results can be downloaded as an Excel file.

<img src="docs/screenshots/recherche.png" alt="Search page listing the researchers" width="850">

### Authentication

Users sign in with their email and password. On first login, the account is activated with Google and the password is then sent by email.

<img src="docs/screenshots/connexion.jpg" alt="Login window" width="850">

### Researcher space

The profile page gathers the researcher's information, activity counters and shortcuts to add new entries.

<img src="docs/screenshots/profil.png" alt="Researcher profile" width="850">

| Personal statistics | Delete confirmation |
| :---: | :---: |
| <img src="docs/screenshots/statistiques-chercheur.png" alt="Researcher activity charts"> | <img src="docs/screenshots/suppression.png" alt="Confirmation before deleting a publication"> |

### Dashboard

This is where the assistant, the director and the admin manage users and laboratory data.

<img src="docs/screenshots/tableau-de-bord.png" alt="Administration dashboard" width="850">

| Laboratory statistics | Adding a user |
| :---: | :---: |
| <img src="docs/screenshots/statistiques-labo.png" alt="Laboratory charts"> | <img src="docs/screenshots/ajout-utilisateur.png" alt="Form to add a user"> |
| **Excel import** | **Data update** |
| <img src="docs/screenshots/import-excel.png" alt="Importing an Excel file"> | <img src="docs/screenshots/mise-a-jour.png" alt="Starting a data update"> |

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 16](https://react.dev/) | User interface, with function components and hooks |
| [Vite 5](https://vitejs.dev/) | Development server and build |
| [React Router 6](https://reactrouter.com/) | Navigation between pages |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons |
| CSS | Hand-written styles, organised by component |
| ESLint | Static code analysis |

## Getting started

**Requirements:** Node.js 18 or later, and npm.

```bash
git clone https://github.com/malekyasmine/insight-lmcs.git
cd insight-lmcs
npm install
npm run dev
```

The application is then available at <http://localhost:5173>.

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the production version locally |
| `npm run lint` | Analyses the code with ESLint |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/Recherche` | Search and browse |
| `/Recherche/Statistique` | Statistics |
| `/Profile/Compte` | Researcher profile |
| `/Profile/MesPublications` | Researcher's publications |
| `/Profile/MesProjets` | Researcher's projects |
| `/Profile/MesEncadrements` | Researcher's supervisions |
| `/Profile/TableauDeBord` | Administration dashboard |

## Project structure

```text
insight-lmcs/
├── docs/screenshots/     # Screenshots used in the README files
├── public/               # Static files
├── src/
│   ├── assets/           # Images and logos
│   ├── compnents/        # Reusable components
│   │   ├── Filters/      # Filters for each category
│   │   ├── Formulaires/  # Add and edit forms
│   │   ├── Table/        # Data tables
│   │   └── ...
│   ├── pages/            # One page per route
│   ├── App.jsx           # Route definitions
│   └── main.jsx          # Entry point
├── index.html
└── vite.config.js
```

## Scope of this repository

This version is the **interface only**: pages, navigation, filters and forms are in place with sample data. The backend, real authentication, charts and help page shown in the guide are not included.
