# 🎬 CinéManager – Application mobile de gestion de cinéma

## 📱 Présentation du projet

**CinéManager** est une application mobile développée avec **React Native** et **Expo**, permettant aux utilisateurs de consulter un catalogue de films, filtrer et rechercher des films, gérer des favoris, et effectuer des réservations de séances avec génération de tickets.

Le projet a été réalisé dans un **objectif pédagogique**, en mettant l’accent sur :
- la structuration d’une application React Native,
- la gestion de l’état global,
- la navigation multi-écrans,
- et la persistance locale des données.

---

## 🎯 Fonctionnalités principales

### 🎞️ Catalogue de films
- Affichage des films sous forme de cartes
- Organisation en grille
- Navigation vers la page de détails d’un film

### 🔍 Recherche dynamique
- Recherche par **titre** ou **acteur**
- Mise à jour instantanée de la liste des films

### 🏷️ Filtres
- Filtrage par **genre** (chips interactifs)
- Filtrage par **statut** :
  - Tous
  - À l’affiche
  - Bientôt

### ❤️ Gestion des favoris
- Ajout / suppression de films favoris
- Persistance locale via **AsyncStorage**

### 🎟️ Réservations et tickets
- Sélection de séances et de places
- Création de réservations
- Génération de tickets avec QR Code
- Stockage des réservations et tickets via **SQLite**

### 🧭 Navigation
- Navigation fluide entre les écrans avec **Expo Router**
- Gestion des onglets (Home, Cinémas, Tickets, Statistiques, Paramètres)

---

## 🗄️ Gestion des données

| Donnée | Méthode de stockage |
|------|--------------------|
| Films | Données statiques locales |
| Cinémas | Données statiques locales |
| Séances | Données statiques locales |
| Favoris | AsyncStorage |
| Réservations | SQLite |
| Tickets | SQLite |

👉 Aucune API externe n’est utilisée dans cette version.

---

## 🧱 Structure du projet

CINEMA-APPLICATION
│
├── app/
│ ├── (tabs)/
│ │ ├── (home)/
│ │ │ ├── _layout.tsx
│ │ │ └── index.tsx
│ │ ├── cinemas/
│ │ ├── settings/
│ │ ├── stats/
│ │ └── tickets/
│ │ ├── _layout.tsx
│ │ └── index.tsx
│ ├── cinema/
│ ├── movie/
│ ├── showtimes/
│ ├── ticket/
│ ├── checkout.tsx
│ ├── seat-selection.tsx
│ ├── +native-intent.tsx
│ ├── +not-found.tsx
│ └── _layout.tsx
│
├── components/
│ ├── CinemaCard.tsx
│ ├── FilterChips.tsx
│ ├── MovieCard.tsx
│ ├── QRCodeDisplay.tsx
│ └── SeatMap.tsx
│
├── constants/
│ ├── colors.ts
│ └── theme.ts
│
├── data/
│ ├── cinemas.ts
│ ├── movies.ts
│ └── showtimes.ts
│
├── store/
│ ├── AppContext.tsx
│ └── db.ts
│
├── types/
│ └── models.ts
│
├── assets/
├── .env
├── package.json
├── tsconfig.json
└── README.md


---

## 🛠️ Technologies utilisées

- **React Native**
- **Expo**
- **TypeScript**
- **Expo Router**
- **Context API**
- **SQLite**
- **AsyncStorage**
- **Lucide React Native** (icônes)

---

## ▶️ Installation et exécution

### Prérequis
- Node.js
- Expo CLI
- Expo Go (mobile) ou un émulateur

### Installation
```bash
npm install


npx expo start
