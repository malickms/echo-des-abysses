# Écho des Abysses

**Tu es aveugle au fond de l'océan. Ton cri dessine le monde… mais les chasseurs l'entendent.**

Un jeu de **Malick**.

### [Jouer maintenant](https://malickms.github.io/echo-des-abysses/)

![Un écho révèle les rochers du Récif de corail](capture.png)

## But du jeu

Ramasse les **3 perles** de chaque niveau pour descendre plus profond. Chaque cri envoie une onde qui éclaire le décor, puis tout replonge peu à peu dans le noir. Les chasseurs foncent vers l'endroit d'où le cri est parti : crie, puis file ailleurs.

Quand un chasseur approche, tu entends un battement de cœur.

## Tutoriel

Un mini tutoriel illustré s'affiche à la première partie de chaque profil (bouton Revoir le tutoriel pour le relancer). Chaque nouveau piège est présenté par une page illustrée.

Profils des joueurs
Choisis un pseudo (évite ton vrai nom complet) et une couleur
Chaque profil garde ses chapitres débloqués, ses perles et son nombre de plongées
Un classement compare les joueurs du même appareil
Pour supprimer un profil : touche ✕, puis Sûr ?

Aucun mot de passe : les profils sont enregistrés dans le navigateur, sur l'appareil. Ils ne se synchronisent pas entre appareils, et effacer les données du navigateur les supprime.

## Paramètres

Touche ⚙ en haut de l'écran (la partie se met en pause) :

Volume des sons
Difficulté : Facile, Normal ou Difficile (le nombre de chasseurs change au niveau suivant)
Décor animé : à désactiver sur un appareil lent
Vibrations : sur les téléphones compatibles

## Commandes

| Action | Téléphone | Ordinateur |
|---|---|---|
| Nager | Glisser le doigt | Flèches, ZQSD ou glisser la souris |
| Crier | Toucher l'eau ou le bouton « Écho » | Espace, clic dans l'eau ou bouton « Écho » |

## Les 5 chapitres

Chaque chapitre compte 3 niveaux. Terminer un chapitre débloque le suivant.

| # | Monde | Particularité |
|---|---|---|
| 1 | Le Récif de corail | Découverte de l'écho |
| 2 | La Forêt d'algues | Les algues te cachent, mais te ralentissent |
| 3 | Le Volcan englouti | Des cheminées rougeoient puis crachent le feu |
| 4 | La Banquise noire | Tu glisses après chaque mouvement |
| 5 | La Cité perdue | Un courant te pousse d'un côté puis de l'autre |

## Installer l'application

Ouvre le [lien du jeu](https://malickms.github.io/echo-des-abysses/), puis :

- **Android (Chrome)** : menu ⋮ → *Installer l'application* ou *Ajouter à l'écran d'accueil*
- **iPhone (Safari)** : *Partager* → *Sur l'écran d'accueil*

Après une première ouverture avec internet, le jeu est prévu pour fonctionner hors connexion.

## Technique

HTML, CSS et JavaScript, sans bibliothèque de jeu. Le dessin utilise *Canvas* et les sons sont générés avec *Web Audio*.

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
- la liste **`CHAPITRES`** : nom, texte, couleurs, forme des rochers et danger de chaque monde

## Créateur

**Malick** · © 2026
