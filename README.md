# Écho des Abysses

**Tu es aveugle au fond de l'océan. Ton cri dessine le monde… mais les chasseurs l'entendent.**

Un jeu de **Malick**.

### [Jouer maintenant](https://malickms.github.io/echo-des-abysses/)

![Un écho révèle le Jardin des méduses](capture.png)

## But du jeu

Les perles sont **invisibles** : seul ton écho les révèle.

Ramasse les **3 perles** de chaque niveau pour descendre plus profond. Chaque cri envoie une onde qui éclaire le décor, puis tout replonge peu à peu dans le noir. Les chasseurs foncent vers l'endroit d'où le cri est parti : crie, puis file ailleurs.

Quand un chasseur approche, tu entends un battement de cœur.

## Les boss

Après les 3 profondeurs, chaque chapitre se termine par un boss. Ramasse les perles pour le vaincre. Un cercle clignote avant chaque attaque : charge, boules de feu en cercle, flammes sous tes pieds, pluie de rochers ou renforts. La liste des boss est dans les tableaux des saisons.

## Les personnages

| Personnage | Pouvoir | Débloqué |
|---|---|---|
| Méduse | équilibrée | dès le début |
| Poisson-flèche | nage vite, crie moins souvent | après 1 boss vaincu |
| Tortue | un bouclier par niveau, un peu lente | après 2 boss vaincus |
| Baleineau | voit le décor plus longtemps | après 3 boss vaincus |
| Pieuvre | ennemis plus lents | après 4 boss vaincus |
| Hippocampe, Étoile de mer, Poisson rayé | pas de bonus passif | dès le début |
| Raie | attire les perles révélées | après 5 boss vaincus |
| Crabe | bonus plus longs | après 6 boss vaincus |
| Poisson-globe | deux boucliers, mais lent | après 7 boss vaincus |
| Axolotl | bouclier qui se recharge | après 8 boss vaincus |

Chaque héros a un dessin animé semi-réaliste (reflets, textures, queue ou tentacules qui bougent, clignement des yeux). Il prend la couleur choisie parmi 8. Les boss vaincus comptent dans toutes les saisons.

## Les pouvoirs spéciaux

Bouton violet ou touche **E**, avec un temps de recharge.

| Personnage | Pouvoir | Effet |
|---|---|---|
| Méduse | Décharge | paralyse les ennemis proches |
| Poisson-flèche | Ruée | fonce en avant, intouchable |
| Tortue | Carapace | intouchable 3 secondes |
| Baleineau | Chant | révèle tout sans attirer les ennemis |
| Pieuvre | Encre | les ennemis te perdent de vue |
| Hippocampe | Leurre | les ennemis suivent un double |
| Étoile de mer | Attraction | attire les perles proches |
| Poisson rayé | Saut | bondit plus loin |
| Raie | Raz-de-marée | repousse les ennemis |
| Crabe | Pince | détruit un ennemi ou un piège proche |
| Poisson-globe | Givre | gèle les ennemis |
| Axolotl | Régénération | ajoute un bouclier |

## Les bonus

**Bouclier**, **Turbo**, **Super écho** (tout s'éclaire) et **Gel des ennemis**.

## Les ennemis

- **Chasseur** : fonce vers ton cri
- **Oursin** : sourd, avance tout droit et rebondit
- **Barracuda** : clignote puis bondit
- **Fantôme** : traverse les rochers

## Tutoriel

Un mini tutoriel illustré s'affiche à la première partie de chaque profil (bouton **Revoir le tutoriel** pour le relancer). Chaque nouveau piège est présenté par une page illustrée.

## Profils des joueurs

- Choisis un **pseudo** (évite ton vrai nom complet) et une **couleur**
- Chaque profil garde sa **progression dans chaque saison**, ses **perles** et son nombre de **plongées**
- Un **classement** compare les joueurs du même appareil
- Pour supprimer un profil : touche la croix, puis **Sûr ?**

Aucun mot de passe : les profils sont enregistrés dans le navigateur, sur l'appareil. Ils ne se synchronisent pas entre appareils, et effacer les données du navigateur les supprime.

## Paramètres

Touche le bouton **Paramètres** (roue dentée) en haut de l'écran (la partie se met en pause) :

- **Volume** des sons
- **Difficulté** : Facile, Normal ou Difficile (le nombre de chasseurs change au niveau suivant)
- **Décor animé** : à désactiver sur un appareil lent
- **Vibrations** : sur les téléphones compatibles

## Administration

Réservée à Malick. Touche **5 fois de suite** la phrase « Un jeu de Malick » sur l'écran d'accueil : à la première fois, tu choisis un code (4 caractères ou plus), ensuite le code te sera demandé.

Le tableau de bord montre :

- le nombre de **joueurs**, les joueurs **actifs sur 24 h**, les perles, les plongées et les défaites
- le **classement** : perles, plongées, progression dans chaque saison, nombre de connexions, dernière visite
- les **30 mondes** : plongées, défaites, boss vaincus et nombre de joueurs par monde
- des actions : supprimer un joueur, tout débloquer, remettre à zéro, exporter en JSON ou CSV, changer le code

### Voir les joueurs de tous les appareils

Sans serveur, chaque navigateur ne connaît que ses propres joueurs : l'administration ne voit donc que ceux de l'appareil où tu l'ouvres. Pour voir tout le monde :

1. Crée un projet gratuit sur [Firebase](https://firebase.google.com), puis une base **Realtime Database**.
2. Dans l'onglet *Règles*, autorise la lecture et l'écriture du dossier `joueurs`, par exemple `{ "rules": { "joueurs": { ".read": true, ".write": true } } }`.
3. Dans `index.html`, colle l'adresse de la base dans la constante `SERVEUR` (par exemple `'https://mon-jeu-default-rtdb.firebaseio.com'`).

Attention : avec ces règles, n'importe qui connaissant l'adresse de la base peut lire ou modifier les données, et le code admin protège seulement l'écran, pas la base. Ne stocke aucune information personnelle (les pseudos suffisent) et ne considère pas ce code comme une sécurité forte.

## Commandes

| Action | Téléphone | Ordinateur |
|---|---|---|
| Nager | Glisser le doigt | Flèches, ZQSD ou glisser la souris |
| Crier | Toucher l'eau ou le bouton « Écho » | Espace, clic dans l'eau ou bouton « Écho » |
| Pouvoir | Bouton violet | Bouton violet ou touche E |
| Pause | Bouton « Pause » | Bouton « Pause », touche P ou Échap |

En pause, tu peux reprendre, recommencer le niveau ou revenir aux chapitres. Le menu **Personnages et couleurs** permet de changer de héros et de couleur à tout moment.

## Les 3 saisons

30 chapitres : **3 saisons de 10 chapitres**. Chaque chapitre compte 3 niveaux puis un boss. Le premier chapitre de chaque saison est ouvert dès le début ; terminer un chapitre débloque le suivant. Après une défaite, tu recommences le niveau en cours.

### Saison 1 : Les Abysses

| # | Monde | Pièges | Boss |
|---|---|---|---|
| 1 | Le Récif de corail | aucun | Le Roi Lanterne |
| 2 | La Forêt d'algues | algues | La Mère Pieuvre |
| 3 | Le Volcan englouti | flammes | Le Crabe de Lave |
| 4 | La Banquise noire | glace | Le Narval Gelé |
| 5 | La Cité perdue | courant | Le Gardien Oublié |
| 6 | La Grotte de cristal | mines | La Reine Cristal |
| 7 | L'Épave maudite | tourbillons | Le Capitaine Englouti |
| 8 | La Fosse électrique | éclairs | Le Léviathan |
| 9 | Le Jardin des méduses | méduses | La Reine Méduse |
| 10 | Le Trône des abysses | flammes, éclairs | L'Empereur des Abysses |

### Saison 2 : La Mer des Légendes

| # | Monde | Pièges | Boss |
|---|---|---|---|
| 1 | Le Lagon doré | éboulements | Le Crabe Pharaon |
| 2 | La Mangrove engloutie | algues, méduses | La Sorcière des mangroves |
| 3 | Les Falaises brisées | éboulements, courant | Le Colosse des falaises |
| 4 | Le Temple du serpent | mines, éboulements | Le Serpent de jade |
| 5 | Le Cimetière des navires | tourbillons, méduses | Le Capitaine Spectre |
| 6 | La Forge des sirènes | flammes, éboulements | La Forgeronne |
| 7 | Le Glacier chantant | glace, méduses | Le Narval Chantant |
| 8 | L'Orage sous-marin | éclairs, courant | La Dame de l'orage |
| 9 | Le Labyrinthe de jade | mines, tourbillons | Le Cœur de jade |
| 10 | Le Palais du Dragon | flammes, éboulements, courant | Le Dragon des mers |

### Saison 3 : L'Océan Néon

| # | Monde | Pièges | Boss |
|---|---|---|---|
| 1 | La Baie fluo | méduses, algues | Le Lanterne Néon |
| 2 | Le Réseau électrique | éclairs, mines | Le Robot K-7 |
| 3 | La Ville néon | courant, éclairs | La Pieuvre Hacker |
| 4 | La Banquise rose | glace, mines | Le Narval Bonbon |
| 5 | Le Trou noir | tourbillons, éboulements | La Reine du vide |
| 6 | L'Usine à bulles | flammes, courant | La Machine à bulles |
| 7 | La Jungle plasma | algues, éclairs | Le Python plasma |
| 8 | La Pluie de météores | éboulements, méduses | Le Dragon météore |
| 9 | Le Miroir gelé | glace, tourbillons, éclairs | Le Reflet de l'Empereur |
| 10 | Le Cœur de l'océan | flammes, éclairs, méduses | Le Gardien du Cœur |

### Les pièges

- **Algues** : elles te cachent, mais te ralentissent
- **Flammes** : elles changent de place après un clignotement de plus en plus rapide
- **Glace** : tu glisses après chaque mouvement
- **Courant** : il te pousse d'un côté puis de l'autre
- **Mines** : elles explosent quand on les approche
- **Tourbillons** : ils t'aspirent
- **Éclairs** : ils barrent le passage
- **Méduses** : elles montent lentement et piquent
- **Éboulements** : un cercle clignote, puis un rocher tombe

## Installer l'application

Ouvre le [lien du jeu](https://malickms.github.io/echo-des-abysses/), puis :

- **Android (Chrome)** : menu à trois points → *Installer l'application* ou *Ajouter à l'écran d'accueil*
- **iPhone (Safari)** : *Partager* → *Sur l'écran d'accueil*

Après une première ouverture avec internet, le jeu est prévu pour fonctionner hors connexion.

## Technique

HTML, CSS et JavaScript, sans bibliothèque de jeu. Le dessin utilise *Canvas*, les sons sont générés avec *Web Audio* et les profils sont enregistrés avec *localStorage*. Les héros sont dessinés en SVG par le code ; les autres images sont intégrées dans `index.html`.

| Fichier | Rôle |
|---|---|
| `index.html` | Le jeu complet |
| `manifest.json` | Les informations de l'application |
| `sw.js` | Le mode hors connexion |
| `icone-192.png`, `icone-512.png` | Les icônes |
| `capture.png` | L'image de ce README |

Pour lancer le jeu sur ton ordinateur, télécharge le dépôt et ouvre `index.html` dans un navigateur.

## Personnaliser

Au début du script, dans `index.html` :

- les **réglages** : `VITESSE_JOUEUR`, `DELAI_ECHO`, `EFFACEMENT`, `CHASSEUR_MAX`…
- la liste **`CHAPITRES`** : nom, pièges, décor, ennemis, couleurs et texte de chaque monde
- la liste **`BOSS`** et les dessins des héros dans **`DESSINS`**
- les images dans **`SOURCES`** : remplace une ligne par le chemin de ton propre PNG
- les couleurs des joueurs dans **`COULEURS`**

## Idées pour la suite

- [ ] Classement mondial en ligne
- [ ] Défis quotidiens

## Auteur

**Malick** · © 2026
