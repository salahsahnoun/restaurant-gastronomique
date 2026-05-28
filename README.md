# Maison Élara — Site Restaurant Gastronomique

Site web haut de gamme pour un restaurant gastronomique étoilé, construit en HTML/CSS/JS pur.

## Sections (ordre de page)

| # | Section | Description |
|---|---------|-------------|
| 1 | **Preloader** | Animation d'entrée avec logo et barre de progression |
| 2 | **Navigation** | Transparente → blur au scroll, hamburger mobile |
| 3 | **Hero** | Fullscreen avec image, titre animé, double CTA |
| 4 | **À propos** | Histoire du restaurant + 3 stats animées |
| 5 | **Le Chef** | Portrait, philosophie, récompenses |
| 6 | **Menu** | Filtre 4 catégories (Entrées / Plats / Desserts / Vins), cartes avec prix |
| 7 | **Galerie** | Grid de photos avec lightbox fullscreen |
| 8 | **Témoignages** | 3 avis clients avec étoiles et notes |
| 9 | **Réservation** | Formulaire complet — date, heure, couverts, infos client |
| 10 | **Contact & Horaires** | Adresse, téléphone, horaires d'ouverture par jour |
| 11 | **Footer** | Logo, liens, réseaux, mentions légales |

## Fonctionnalités JS

- **Preloader** — animation sur `window.load`
- **Nav** — transparente en haut, blur + fond foncé au scroll
- **Menu filter** — affichage par catégorie avec transitions fluides
- **Lightbox** — galerie fullscreen avec navigation clavier (←/→/Échap)
- **Scroll reveal** — IntersectionObserver sur les sections
- **Compteurs animés** — années, étoiles, couverts servis
- **Formulaire réservation** — validation, état loading, confirmation visuelle
- **Smooth scroll** — tous les ancres `#`
- **Back to top** — apparaît après 500px de scroll
- **Cursor personnalisé** — dot doré + anneau

## Design

- Palette : noir profond `#0a0804`, or `#c9a96e`, blanc cassé `#f5f0e8`
- Typographies : **Playfair Display** (titres élégants) + **Inter** (corps de texte)
- Ambiance : luxe, sobriété, gastronomie étoilée
- Images : Unsplash CDN (cuisine, plats, salle, chef)

## Stack

- HTML5 sémantique
- CSS3 — variables custom, grid, flexbox, `clamp()`, keyframes
- JavaScript ES6+ vanilla — aucune dépendance externe
- Google Fonts — Playfair Display + Inter

## Lancement

Ouvrir `index.html` directement dans un navigateur. Aucune installation nécessaire.

## Structure

```
restaurant-gastronomique/
├── index.html   — 11 sections, ~550 lignes
├── style.css    — design luxe complet, ~800 lignes
├── script.js    — interactions, ~220 lignes
└── README.md
```
