const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Base de données simulée (en mémoire)
let etudiants = [
  { id: 1, nom: 'Jean Dupont', email: 'jean@email.com', specialite: 'Informatique' },
  { id: 2, nom: 'Marie Martin', email: 'marie@email.com', specialite: 'Mathématiques' },
  { id: 3, nom: 'Pierre Bernard', email: 'pierre@email.com', specialite: 'Informatique' }
];

let nextId = 4;

// Route de base
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue dans l\'API de gestion des étudiants' });
});

// 1. GET - Afficher tous les étudiants
app.get('/api/etudiants', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: etudiants,
      total: etudiants.length
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 2. GET - Afficher un étudiant par ID
app.get('/api/etudiants/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const etudiant = etudiants.find(e => e.id === id);

    if (!etudiant) {
      return res.status(404).json({
        success: false,
        message: `Étudiant avec l'ID ${id} non trouvé`
      });
    }

    res.status(200).json({
      success: true,
      data: etudiant
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 3. POST - Ajouter un nouvel étudiant
app.post('/api/etudiants', (req, res) => {
  try {
    const { nom, email, specialite } = req.body;

    // Validation
    if (!nom || !email || !specialite) {
      return res.status(400).json({
        success: false,
        message: 'Les champs nom, email et specialite sont obligatoires'
      });
    }

    // Vérifier si l'email existe déjà
    const emailExiste = etudiants.some(e => e.email === email);
    if (emailExiste) {
      return res.status(400).json({
        success: false,
        message: 'Un étudiant avec cet email existe déjà'
      });
    }

    const nouvelEtudiant = {
      id: nextId++,
      nom,
      email,
      specialite
    };

    etudiants.push(nouvelEtudiant);

    res.status(201).json({
      success: true,
      message: 'Étudiant ajouté avec succès',
      data: nouvelEtudiant
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. PUT - Modifier un étudiant
app.put('/api/etudiants/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nom, email, specialite } = req.body;

    const etudiant = etudiants.find(e => e.id === id);

    if (!etudiant) {
      return res.status(404).json({
        success: false,
        message: `Étudiant avec l'ID ${id} non trouvé`
      });
    }

    // Vérifier si le nouvel email existe déjà (et n'est pas celui de l'étudiant actuel)
    if (email && email !== etudiant.email) {
      const emailExiste = etudiants.some(e => e.email === email);
      if (emailExiste) {
        return res.status(400).json({
          success: false,
          message: 'Un étudiant avec cet email existe déjà'
        });
      }
    }

    // Mettre à jour les champs fournis
    if (nom) etudiant.nom = nom;
    if (email) etudiant.email = email;
    if (specialite) etudiant.specialite = specialite;

    res.status(200).json({
      success: true,
      message: 'Étudiant modifié avec succès',
      data: etudiant
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 5. DELETE - Supprimer un étudiant
app.delete('/api/etudiants/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = etudiants.findIndex(e => e.id === id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Étudiant avec l'ID ${id} non trouvé`
      });
    }

    const etudiantSupprime = etudiants.splice(index, 1);

    res.status(200).json({
      success: true,
      message: 'Étudiant supprimé avec succès',
      data: etudiantSupprime[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Gestion des routes non trouvées
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route non trouvée'
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});

module.exports = app;
