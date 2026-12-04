# FloraDesk 🌱

**FloraDesk** est une application web de gestion d’inventaire destinée à une pépinière spécialisée dans les plantes ornementales, aromatiques et fruitières. Elle permet de consulter les plantes disponibles, de gérer les stocks, de suivre les indicateurs clés et de consulter la météo d’une ville afin d’adapter l’entretien des plantes.

- **Application en ligne :** [https://brahim-boukrim.github.io/FloraDesk-/](https://brahim-boukrim.github.io/FloraDesk-/)
- **Type de projet :** Front-End — application Vanilla JavaScript
- **Année :** 2026

## Contexte du projet

Le suivi manuel des stocks sur papier peut entraîner des erreurs de comptage, des ruptures imprévues et des difficultés à adapter l’arrosage aux conditions météorologiques. FloraDesk vise à centraliser ces informations dans une interface web responsive et simple à utiliser, sans framework JavaScript.

## Fonctionnalités

### 1. Tableau de bord et indicateurs (KPIs)

Le tableau de bord calcule et affiche les principaux indicateurs de l’inventaire :

- Nombre de références de plantes en stock.
- Quantité totale d’unités disponibles.
- Valeur financière de l’inventaire en dirhams (DH).
- Valeur moyenne par unité.
- Nombre de plantes en stock critique et leurs noms.

Les indicateurs sont recalculés à partir des données de l’inventaire lorsque celui-ci est mis à jour.

### 2. Gestion de l’inventaire (CRUD)

Les plantes sont affichées sous forme de cartes dans une grille responsive. Chaque fiche peut contenir :

- Nom commun et nom scientifique.
- Catégorie et exposition.
- Quantité disponible.
- Prix unitaire en DH.
- Image de la plante.

Les opérations disponibles sont :

- **Ajouter :** ouvrir le formulaire et enregistrer une nouvelle plante.
- **Modifier :** retrouver une fiche existante et préremplir le formulaire pour la mettre à jour.
- **Supprimer :** demander une confirmation avant de retirer une plante de l’inventaire.

Les champs du formulaire sont contrôlés avant l’enregistrement. Le formulaire accepte une URL d’image facultative et utilise une image par défaut lorsqu’aucune URL n’est fournie.

### 3. Alerte de stock critique

Une plante dont la quantité est inférieure ou égale à **5 unités** reçoit un badge « Stock critique » et un traitement visuel particulier sur sa carte. Le tableau de bord indique également le nombre de plantes concernées.

### 4. Recherche, filtres et tri

L’inventaire peut être exploré à l’aide des outils suivants :

- Recherche dynamique par nom commun ou nom scientifique.
- Filtrage par catégorie :
  - Aromatique ;
  - Plante d’intérieur ;
  - Arbre fruitier ;
  - Succulente ;
  - Plante ornementale.
- Tri par nom (A–Z / Z–A), prix (croissant / décroissant) ou quantité (croissante / décroissante).
- Réinitialisation de la recherche, du filtre et du tri.
- Message adapté lorsqu’aucune plante ne correspond aux critères.

### 5. Météo de la pépinière

Le widget météo permet de rechercher une ville et de consulter ses conditions météorologiques actuelles :

- Température en degrés Celsius.
- Vitesse du vent en km/h.
- Précipitations en mm.
- Conseil d’entretien associé aux conditions météo, par exemple en cas de pluie, de vent fort, de gel ou de forte chaleur.

La recherche de ville et les données météo utilisent les services publics **Open-Meteo**, sans clé API. La dernière ville sélectionnée est conservée dans le navigateur.

## Technologies utilisées

- **HTML5** — structure de la page et formulaires.
- **Tailwind CSS** — styles et mise en page responsive, chargé depuis le CDN navigateur.
- **JavaScript Vanilla (ES6+)** — logique applicative et manipulation du DOM.
- **JSON** — données initiales des plantes.
- **Fetch API, async / await** — chargement des données et appels météo.
- **Open-Meteo Geocoding API** — recherche des coordonnées d’une ville.
- **Open-Meteo Forecast API** — récupération des conditions météo actuelles.
- **localStorage** — conservation des ajouts, modifications, suppressions et de la dernière ville sélectionnée.
- **Font Awesome** — icônes de l’interface.

## Structure du projet

```text
FloraDesk/
├── assets/       # Images et ressources statiques
├── .gitignore
├── index.html    # Structure HTML et interface
├── main.js       # Logique JavaScript, CRUD, KPIs et météo
├── plants.json   # Données initiales des plantes
└── README.md     # Documentation du projet
```

## Installation et lancement en local

FloraDesk ne nécessite ni framework JavaScript, ni installation de dépendances, ni étape de compilation. Un serveur HTTP local est toutefois nécessaire, car l’application charge `plants.json` avec `fetch()`.

### Avec Visual Studio Code et Live Server

1. Cloner ou télécharger le dépôt du projet.
2. Ouvrir le dossier `FloraDesk` dans Visual Studio Code.
3. Installer l’extension **Live Server** si nécessaire.
4. Faire un clic droit sur `index.html`, puis choisir **Open with Live Server**.

### Avec Python

Depuis le dossier du projet, exécuter :

```bash
python -m http.server 8000
```

Puis ouvrir [http://localhost:8000](http://localhost:8000) dans le navigateur.

## Format des données (`plants.json`)

Le fichier `plants.json` contient un objet avec une propriété `plants`, qui est un tableau de plantes. Chaque plante utilise les propriétés suivantes :

| Propriété | Description | Exemple |
|---|---|---|
| `id` | Identifiant unique | `"plant-001"` |
| `name` | Nom commun | `"Lavande"` |
| `scientificName` | Nom scientifique | `"Lavandula angustifolia"` |
| `category` | Catégorie de la plante | `"Aromatique"` |
| `exposition` | Exposition lumineuse | `"Plein soleil"` |
| `quantity` | Quantité en stock | `12` |
| `price` | Prix unitaire en DH | `35` |
| `image` | URL ou chemin de l’image | `"assets/lavande.jpg"` |

Exemple :

```json
{
  "plants": [
    {
      "id": "plant-001",
      "name": "Lavande",
      "scientificName": "Lavandula angustifolia",
      "category": "Aromatique",
      "exposition": "Plein soleil",
      "quantity": 12,
      "price": 35,
      "image": "assets/lavande.jpg"
    }
  ]
}
```

Les catégories utilisées par l’interface sont `Aromatique`, `Plante d'intérieur`, `Arbre fruitier`, `Succulente` et `Plante ornementale`. Les expositions proposées sont `Plein soleil`, `Mi-ombre`, `Ombre` et `Lumière indirecte`.

## Persistance des données

L’application utilise le `localStorage` du navigateur pour conserver les changements d’un utilisateur sur le même navigateur :

| Clé | Contenu |
|---|---|
| `stock` | Plantes ajoutées depuis l’application |
| `modified` | Modifications des plantes existantes |
| `deleted` | Identifiants des plantes supprimées |
| `lastCity` | Coordonnées et nom de la dernière ville météo sélectionnée |

Les plantes initiales sont chargées depuis `plants.json`, puis les ajouts, modifications et suppressions enregistrés localement sont pris en compte à l’ouverture de l’application.

**À savoir :** les données ne sont pas synchronisées entre plusieurs appareils ou utilisateurs. Elles sont conservées dans le stockage local du navigateur. Effacer les données du site ou le `localStorage` peut supprimer les changements enregistrés.

## Organisation du travail — sprints

Le projet est organisé autour de trois axes de développement et d’un axe transversal :

| Axe | Contenu |
|---|---|
| **Sprint 1 — Intégration, UI et responsive** | Structure HTML sémantique, interface du tableau de bord, formulaires et adaptation mobile, tablette et desktop. |
| **Sprint 2 — JavaScript, DOM et CRUD** | Manipulation dynamique du DOM, tableau d’objets, ajout/modification/suppression, validations, alertes de stock et calcul des KPIs. |
| **Sprint 3 — Asynchronisme, API et persistance** | Chargement du JSON, appels Open-Meteo avec `fetch` et `async / await`, recherche, filtres, tri et stockage local. |
| **Transversal — Versioning et gestion de projet** | Git/GitHub, commits conventionnels et suivi Agile. |

## Déploiement

La version publiée est accessible sur **GitHub Pages** :

[Ouvrir FloraDesk](https://brahim-boukrim.github.io/FloraDesk-/)

Pour publier une nouvelle version, envoyer les changements sur la branche configurée pour GitHub Pages et vérifier le déploiement dans les paramètres du dépôt GitHub.

## Pistes d’amélioration

Les fonctionnalités suivantes sont des extensions possibles du projet :

- Suivi des dates d’arrosage pour chaque plante.
- Module de vente rapide avec calcul du chiffre d’affaires.
- Export de l’inventaire au format CSV.
- Gestion des états d’erreur et de chargement météo avec des retours visuels dédiés.
- Synchronisation des données entre plusieurs utilisateurs à l’aide d’un service de stockage partagé.

## Auteur et cadre du projet

Projet individuel Front-End réalisé dans le cadre d’un exercice de mise en pratique sur cinq jours, du **30 novembre au 4 décembre 2026**.

**Soutenance prévue : 7 décembre 2026.**
