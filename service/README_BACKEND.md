# Concert & Events Platform - Backend

## 📋 Description

Architecture microservices pour la plateforme de gestion de concerts et d'événements. Ensemble de services indépendants gérant les événements, les réservations, les paiements et l'authentification utilisateur.

## 🏗️ Architecture Microservices

### Services

- **events-service** (Port 3002) - Gestion des événements et concerts
  - API REST pour consulter et créer des événements
  - Base de données MySQL intégrée
  - Routes: GET/POST `/events`

- **users-service** (Port 3001) - Gestion des utilisateurs et authentification
  - Authentification (login/register)
  - Gestion des profils utilisateur
  - Routes: `/auth/login`, `/auth/register`

- **reservations-service** (Port 3003) - Gestion des réservations de places
  - Création et gestion des réservations
  - Annulation de réservations
  - Base de données MySQL intégrée
  - Routes: POST/GET `/reservations`

- **payments-service** (Port 3004) - Traitement des paiements
  - Paiements fictifs pour démonstration
  - Routes: POST `/payments`

## 🎯 Fonctionnalités

✅ Quatre microservices indépendants
✅ Conteneurisation Docker de tous les services
✅ Orchestration avec Docker Compose
✅ Base de données MySQL pour les services appropriés
✅ API REST standardisée
✅ Communication inter-services

## 📋 Prérequis

**⚠️ Important: Docker doit être lancé localement avant de démarrer les services**

### Installation de Docker

1. Télécharger et installer [Docker Desktop](https://www.docker.com/products/docker-desktop)
2. Lancer Docker Desktop
3. Vérifier que Docker fonctionne:
   ```bash
   docker --version
   docker ps
   ```

## 🚀 Démarrage

### Étape 1: Lancer Docker Desktop

Assurez-vous que Docker est en cours d'exécution sur votre machine locale.

### Étape 2: Démarrer tous les services

Se placer dans le dossier `service/` et lancer:

```bash
docker compose up --build
```

Cette commande va:
- Construire les images Docker de tous les services
- Installer automatiquement les packages npm (via `npm install` dans les Dockerfiles)
- Créer les containers
- Initialiser les bases de données
- Démarrer tous les services simultanément

**Note**: Les dossiers `node_modules` de chaque service ne sont pas inclus dans le repository. L'installation se fait automatiquement lors du build Docker.

Les services seront accessibles sur:
- **Events Service**: `http://localhost:3002`
- **Users Service**: `http://localhost:3001`
- **Reservations Service**: `http://localhost:3003`
- **Payments Service**: `http://localhost:3004`

## 🛑 Arrêter les services

```bash
docker compose down
```

## 🔧 Reconstruire les services

```bash
docker compose up --build
```

## 📊 Vérifier le statut des containers

```bash
docker ps
```

## 📝 Notes

- Les bases de données sont initialisées automatiquement lors du premier démarrage
- Les données dans les containers sont perdues à l'arrêt (à moins que des volumes n'y persistent)
- Chaque service dispose de son propre Dockerfile
- Les services communiquent via le réseau Docker Compose

## 🔐 Sécurité (Développement)

⚠️ **Attention**: Cette configuration est à usage développement/démonstration uniquement. Pour la production:
- Utiliser des variables d'environnement sécurisées
- Configurer https
- Mettre en place l'authentification JWT complète
- Ajouter des validations et des rates limiters

---
