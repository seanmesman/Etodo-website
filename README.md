# E-todo — Application full-stack de gestion de tâches

Application web complète de gestion de tâches : inscription, connexion sécurisée et gestion de ses to-do (création, lecture, modification, suppression). Le tout est conteneurisé et se lance en une commande avec Docker.

## Stack technique

| Partie | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express 5, API REST |
| Base de données | MySQL (schéma initialisé automatiquement) |
| Sécurité | Authentification JWT, mots de passe hachés avec bcrypt |
| Infrastructure | Docker, Docker Compose (3 services : db, backend, frontend) |

## Fonctionnalités

- Inscription et connexion avec jeton JWT
- Routes protégées par un middleware d'authentification
- CRUD complet sur les tâches de l'utilisateur connecté
- Pages React : connexion, inscription, espace utilisateur
- Base MySQL initialisée au démarrage à partir de `e-todo.sql`, avec healthcheck avant le lancement de l'API

## Architecture

```
etodo/
├── docker-compose.yml      # Orchestration db + backend + frontend
├── e-todo.sql              # Schéma de la base
├── backend/                # API Express
│   └── src/
│       ├── config/         # Connexion MySQL
│       ├── middleware/     # Authentification JWT, 404
│       └── routes/         # auth, user, todos
└── frontend/               # Application React + TypeScript (Vite)
```

## Lancer le projet

1. Créer un fichier `etodo/.env` :

```env
MYSQL_DATABASE=etodo
MYSQL_HOST=db
MYSQL_USER=root
MYSQL_ROOT_PASSWORD=
PORT=8888
SECRET=une_cle_secrete
```

2. Construire et démarrer :

```bash
cd etodo
docker compose build
docker compose up
```

- Frontend : http://localhost:5173
- API : http://localhost:8888

## Auteur

Sean Mesman — étudiant en 2e année à Epitech Toulouse (développement web, data et IA).
Projet réalisé dans le cadre du Bachelor Epitech.
