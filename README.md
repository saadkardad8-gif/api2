# API Gestion des Étudiants

Une API RESTful complète pour gérer une liste d'étudiants, construite avec Node.js et Express.

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur en mode développement
npm run dev

# Démarrer le serveur en production
npm start
```

Le serveur démarre sur `http://localhost:3000`

## 📋 Endpoints API

### 1. Afficher tous les étudiants

```
GET /api/etudiants
```

**Réponse (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nom": "Jean Dupont",
      "email": "jean@email.com",
      "specialite": "Informatique"
    }
  ],
  "total": 1
}
```

### 2. Afficher un étudiant par ID

```
GET /api/etudiants/:id
```

**Exemple:** `GET /api/etudiants/1`

**Réponse (200):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "nom": "Jean Dupont",
    "email": "jean@email.com",
    "specialite": "Informatique"
  }
}
```

**Erreur (404):**

```json
{
  "success": false,
  "message": "Étudiant avec l'ID 999 non trouvé"
}
```

### 3. Ajouter un étudiant

```
POST /api/etudiants
Content-Type: application/json

{
  "nom": "Sophie Martin",
  "email": "sophie@email.com",
  "specialite": "Physique"
}
```

**Réponse (201):**

```json
{
  "success": true,
  "message": "Étudiant ajouté avec succès",
  "data": {
    "id": 4,
    "nom": "Sophie Martin",
    "email": "sophie@email.com",
    "specialite": "Physique"
  }
}
```

### 4. Modifier un étudiant

```
PUT /api/etudiants/:id
Content-Type: application/json

{
  "nom": "Jean Dupont Updated",
  "email": "jean.updated@email.com",
  "specialite": "Informatique"
}
```

**Réponse (200):**

```json
{
  "success": true,
  "message": "Étudiant modifié avec succès",
  "data": {
    "id": 1,
    "nom": "Jean Dupont Updated",
    "email": "jean.updated@email.com",
    "specialite": "Informatique"
  }
}
```

### 5. Supprimer un étudiant

```
DELETE /api/etudiants/:id
```

**Exemple:** `DELETE /api/etudiants/1`

**Réponse (200):**

```json
{
  "success": true,
  "message": "Étudiant supprimé avec succès",
  "data": {
    "id": 1,
    "nom": "Jean Dupont",
    "email": "jean@email.com",
    "specialite": "Informatique"
  }
}
```

## 🔧 Déploiement sur Vercel

### Prérequis:

- Compte Vercel créé
- Git configuré

### Étapes:

1. Initialiser un dépôt Git:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Pousser vers GitHub:

   ```bash
   git remote add origin https://github.com/username/api-etudiants.git
   git push -u origin main
   ```

3. Connecter à Vercel:
   - Aller sur [Vercel](https://vercel.com)
   - Importer le projet depuis GitHub
   - Vercel détectera automatiquement qu'il s'agit d'un projet Node.js
   - Cliquer sur "Deploy"

L'API sera accessible via l'URL fournie par Vercel.

## 📝 Structure du Projet

```
api2/
├── server.js          # Serveur Express principal
├── package.json       # Dépendances et scripts
├── vercel.json        # Configuration Vercel
├── .gitignore         # Fichiers à ignorer
└── README.md          # Cette documentation
```

## 🛠️ Technologies Utilisées

- **Node.js** - Environnement d'exécution JavaScript
- **Express.js** - Framework web minimaliste
- **CORS** - Partage des ressources entre origines
- **Vercel** - Plateforme de déploiement

## 📖 Données d'Exemple

L'API démarre avec 3 étudiants d'exemple:

1. Jean Dupont (ID: 1) - Informatique
2. Marie Martin (ID: 2) - Mathématiques
3. Pierre Bernard (ID: 3) - Informatique

## ⚙️ Validation

- **Nom, Email, Spécialité** sont obligatoires
- **Email dupliqué** est rejeté
- **ID invalide** retourne une erreur 404

## 📞 Support

Pour toute question ou bug, veuillez créer une issue sur le dépôt GitHub.
