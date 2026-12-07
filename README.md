# TPs Laravel + React — Gestion commerciale (ISMAGI)

Mini-application de gestion commerciale (fournisseurs, articles, clients, commandes) construite pas à pas sur 13 TPs :
d'abord en **Laravel + Blade + MySQL**, puis avec un front **React (Vite)** qui consomme une **API REST Laravel**.

| Dossier | Contenu |
|---|---|
| [`PremierProjetLaravel/`](PremierProjetLaravel) | Projet Laravel 12 : pages Blade, modèles Eloquent, migrations, API REST |
| [`gestion-commerciale-react/`](gestion-commerciale-react) | Projet React (Vite) : interface CRUD des quatre modules |

Chaque TP correspond à **un commit** (`git log --oneline`) : on peut voir l'état du projet à la fin de n'importe quel TP avec `git checkout <commit>`.

## Avancement par TP

| TP | Sujet | Résultat |
|---|---|---|
| 01 | Installation de Laravel | Projet `PremierProjetLaravel` créé |
| 02–03 | Routes, contrôleur, layout Blade | Menu + 4 pages (`/fournisseurs`, `/articles`, `/clients`, `/commandes`) avec tableaux PHP statiques |
| 04 | Migrations + ORM Eloquent | Base `gestion_commerciale`, 4 tables, pages lues depuis MySQL |
| 05 | Relations Eloquent | `fournisseur_id` / `client_id` (clés étrangères), `hasMany` / `belongsTo`, `with()` / `withCount()` |
| 06 | Projet React (Vite) | Première page React |
| 07 | Composants | `DataTable` + navigation entre les 4 sections (données statiques) |
| 08 | API REST Laravel | `GET /api/fournisseurs` |
| 09 | React ↔ Laravel | Proxy Vite `/api` → `127.0.0.1:8000`, `fetch` + `useEffect` |
| 10 | CREATE / READ | `POST /api/fournisseurs` avec validation, formulaire d'ajout |
| 11 | UPDATE / DELETE | `PUT` / `DELETE`, boutons Modifier / Supprimer |
| 12 | Projet final | CRUD complet des 4 modules via `apiResource` + composant générique `CrudResource` |
| 13 | Partage sur le réseau local | Vite lancé avec `--host 0.0.0.0` (voir plus bas) |

> Les énoncés PDF des TP01 à TP03 étaient vides : leur contenu a été reconstitué à partir de ce qu'attendent le TP04
> (« conserver les quatre pages du mini-projet… remplacer les tableaux PHP statiques ») et des données de référence.

### Choix d'adaptation (TP12)

- `commandes.client` (colonne texte du TP04, obligatoire) est conservée : l'API la remplit automatiquement avec le nom du client choisi via `client_id`. Aucune modification de schéma.
- Les articles gardent `fournisseur_id` (TP05), facultatif et validé par `exists:fournisseurs,id`.
- Supprimer un fournisseur ou un client encore référencé est bloqué par `restrictOnDelete()` : l'API renvoie **409** avec un message clair (au lieu d'une erreur 500), affiché dans l'interface.

## Installation

Prérequis : PHP 8.2+, Composer, MySQL (XAMPP), Node.js 20.19+ / 22.12+.

### 1. Backend Laravel

```powershell
cd PremierProjetLaravel
composer install
copy .env.example .env
php artisan key:generate
```

Créer la base dans phpMyAdmin : `CREATE DATABASE gestion_commerciale;` (identifiants dans `.env` : `root` sans mot de passe).

```powershell
php artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

`--seed` insère les données de référence des TP04/TP05 (3 fournisseurs, 3 articles, 3 clients, 3 commandes, déjà associés).

### 2. Frontend React (deuxième terminal)

```powershell
cd gestion-commerciale-react
npm install
npm run dev
```

Ouvrir http://localhost:5173 — les appels `/api/...` sont redirigés vers Laravel par le proxy Vite.

## API

| Méthode | URL | Action |
|---|---|---|
| GET | `/api/{ressource}` | Liste |
| POST | `/api/{ressource}` | Création (validation, 201) |
| PUT | `/api/{ressource}/{id}` | Modification |
| DELETE | `/api/{ressource}/{id}` | Suppression (204, ou 409 si référencé) |

`{ressource}` : `fournisseurs`, `articles`, `clients`, `commandes`.

## TP13 — Partager sur le réseau local

1. Laravel : `php artisan serve --host=127.0.0.1 --port=8000`
2. React : `npm.cmd run dev -- --host 0.0.0.0`
3. `ipconfig` → noter l'adresse IPv4 de la carte Wi-Fi/Ethernet (ex. `192.168.1.23`)
4. Sur un autre PC du même réseau : `http://192.168.1.23:5173`
   - Pare-feu Windows : autoriser Node.js **uniquement sur les réseaux privés** (ne pas désactiver le pare-feu)
   - Le port 8000 n'a pas besoin d'être ouvert : le proxy Vite transmet `/api` localement
   - `ECONNREFUSED 127.0.0.1:8000` dans le terminal Vite = Laravel n'est pas lancé

> ⚠️ L'API n'a ni authentification ni CORS : usage local avec des données de test uniquement, jamais exposée sur Internet.
