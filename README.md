#  FloraDesk — Gestion de Pépinière & Météo Agricole

##  Description du projet

**FloraDesk** est une application web Front-End développée en JavaScript Vanilla permettant de digitaliser et de simplifier la gestion quotidienne d'une pépinière.

L'application permet de gérer un inventaire de plantes, de suivre les quantités disponibles, de surveiller les stocks critiques et de consulter les conditions météorologiques selon la ville sélectionnée.

Elle propose également un tableau de bord dynamique avec des indicateurs clés (KPIs), ainsi qu'un système de recherche, de filtrage et de tri.

## Objectifs du projet

- Digitaliser la gestion de l'inventaire d'une pépinière.
- Faciliter le suivi des quantités et des prix.
- Identifier rapidement les plantes en stock critique.
- Consulter la météo grâce à une API publique.
- Améliorer l'expérience utilisateur avec une interface responsive et accessible.

##  Fonctionnalités

### Tableau de bord (KPIs)
- Nombre total de références.
- Quantité totale des plantes en stock.
- Valeur financière totale de l'inventaire en DH.
- Mise à jour dynamique des indicateurs après les opérations CRUD.

### Gestion des plantes (CRUD)
- **Create :** ajouter une nouvelle plante.
- **Read :** afficher les plantes sous forme de cartes.
- **Update :** modifier les informations d'une plante.
- **Delete :** supprimer une plante après confirmation.
- Validation des formulaires avec Regex.
- Badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.

### Météo agricole
- Recherche météo par ville.
- Conversion du nom de ville en coordonnées géographiques.
- Affichage de la température actuelle, de la vitesse du vent et des précipitations.
- Conseils d'entretien adaptés aux conditions météorologiques.
- Gestion des états de chargement et des erreurs.

### Recherche, filtrage et tri
- Recherche par nom de plante.
- Filtrage par catégorie.
- Tri par nom (A-Z / Z-A).
- Tri par prix.
- Tri par quantité disponible.
- Affichage d'un message Empty State lorsqu'aucun résultat n'est trouvé.

### Persistance des données (bonus)
- Sauvegarde de l'inventaire dans LocalStorage.
- Conservation des modifications après actualisation.
- Mémorisation de la dernière ville météo sélectionnée.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique |
| CSS3 / Tailwind CSS | Design et responsive |
| JavaScript ES6+ | Logique et interactions |
| DOM Manipulation | Création et modification dynamique des éléments |
| Fetch API | Chargement des données et consommation des APIs |
| Async / Await | Gestion des opérations asynchrones |
| JSON | Données initiales des plantes |
| LocalStorage | Persistance des données |
| Regex | Validation des formulaires |
| Git & GitHub | Versioning |
| Jira | Gestion Agile du projet |

## 📱 Responsive Design

L'interface est pensée pour s'adapter à plusieurs tailles d'écran :
- Mobile : 375px
- Tablette : 768px
- Desktop : 1440px

## Structure du projet

Adaptez cette arborescence à l'organisation réelle de votre dépôt.

```text
FloraDesk/
├── index.html
├── plants.json
├── js/
│   ├── script.js
│   ├── DOM.js
│   ├── tailwind.config.js
│   ├── validation.js
│   └── fetchdata.js
├── images/
└── README.md
```

## Organisation du projet

Le projet est organisé selon une approche Agile avec Jira.

- **Sprint 1 :** intégration UI, structure HTML et responsive design.
- **Sprint 2 :** logique JavaScript, manipulation du DOM, CRUD, Regex et KPIs.
- **Sprint 3 :** Fetch API, météo, recherche, filtrage, tri et gestion des erreurs.

##  Liens du projet

-   **Présentation Canva** : *[https://canva.link/6kkptx5viwyfpfv]*