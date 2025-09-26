# StreamFlix

StreamFlix est une application web de type **Netflix**, qui permet de consulter les films et séries récents, le top 10 des films en France, et d’effectuer des recherches de contenus grâce à l’API **TheMovieDB**. Ce projet est conçu avec **HTML**, **CSS**, et **JavaScript (ES Modules)**.

---

## 📂 Structure du projet

```
StreamFlix/
│
├─ index.html                 # Page d'accueil
├─ css/
│  ├─ style.css               # Fichier principal qui importe tous les autres CSS
│  ├─ index.css               # Reset et styles globaux
│  ├─ navbar.css              # Styles de la barre de navigation
│  ├─ banner.css              # Styles du banner
│  ├─ rows.css                # Styles des rangées (Top10, films et séries)
│  ├─ search.css              # Styles du champ de recherche et résultats
│  ├─ footer.css              # Styles du footer
│  ├─ responsive.css          # Styles responsive pour mobile et tablette
│  └─ animations.css          # Animations CSS
│
├─ js/
│  ├─ config.js               # Configuration API et fonctions utilitaires
│  ├─ banner.js               # Gestion du banner aléatoire
│  ├─ rows.js                 # Gestion des rangées de films/séries
│  ├─ search.js               # Gestion de la recherche
│  ├─ dropdown.js             # Gestion du menu avatar
│  ├─ menu.js                 # Gestion du menu hamburger
│  └─ main.js                 # Initialisation de l’application
│
└─ images/                    # Contient toutes les images locales (avatars, icônes)
```

---

## ⚡ Fonctionnalités

1. **Banner aléatoire**
2. **Top 10 films**
3. **Films et séries récents**
4. **Recherche instantanée**
5. **Menu avatar déroulant**
6. **Menu hamburger responsive**
7. **Responsive design**

---

## ⚙️ Technologies utilisées

* HTML5
* CSS3
* JavaScript (ES6 Modules)
* API TheMovieDB
* Live Server (ou serveur local)

---

## 💻 Installation et lancement

1. Clonez ou téléchargez le projet.
2. Ouvrez `index.html` via **Live Server**.

---

## 🔑 Configuration de l’API

Dans `js/config.js`, configurez votre clé API TheMovieDB :

```javascript
export const API_KEY = "e4b90327227c88daac14c0bd0c1f93cd";
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";
```

---

## 🛠️ Organisation des fichiers JS

* `config.js` → constantes et fonction `fetchData()`
* `banner.js` → affiche un film aléatoire dans le banner
* `rows.js` → gère les rangées Top 10, films récents, séries récentes
* `search.js` → recherche instantanée et affichage des résultats
* `dropdown.js` → menu avatar
* `menu.js` → menu hamburger
* `main.js` → initialise l’application

---

## 💻 Organisation CSS

Le fichier principal `css/style.css` importe tous les autres fichiers CSS :

```css
@import url('index.css');
@import url('navbar.css');
@import url('banner.css');
@import url('rows.css');
@import url('search.css');
@import url('footer.css');
@import url('responsive.css');
@import url('animations.css');
```

---

## ✅ Notes importantes

* Pour utiliser les **modules ES6**, ouvrez le projet via un serveur local.
