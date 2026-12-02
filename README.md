# Hatim Photographe — maquette de site

Maquette statique (HTML / CSS / JS, sans dépendances) pour **Hatim, photographe à Casablanca**
([@photographe_casablanca_24](https://www.instagram.com/photographe_casablanca_24/)).

## Concept : « la carte postale de Hassan II »
Le site reprend l’univers du photographe de l’esplanade : carte postale, timbre au minaret,
cachet de la poste, tirages polaroid, bande de zellige et couleurs de la mosquée
(pierre, bleu cobalt, toit vert).

## Contenu
- Hero carte postale (cachet daté du jour) + pile de polaroids
- Portfolio « le fil » : tirages accrochés sur un fil, filtres Nhar / Lil / Duo, lightbox (clavier + swipe)
- « Salam, moi c’est Hatim » : présentation personnelle, son 70-200, jour + nuit
- Séances en pochettes de tirages (prix d’exemple), horaires de lumière calculés pour Casablanca
- Formulaire en forme de carte à écrire, envoyé en message WhatsApp (aucune donnée stockée)
- Favicon timbre, icônes, manifest, image de partage `og.jpg` (1200×630)

## À valider avant mise en ligne
- **Tarifs** et **avis** : ce sont des exemples (marqués « exemple » sur le site)
- Délai de livraison et langues parlées
- Ajouter l'URL finale dans `og:image` (chemin absolu) une fois le domaine connu

## Ajouter des photos
Placer `nom.jpg` (≈1000 px) et `nom-s.jpg` (≈600 px) dans `img/`, puis ajouter une ligne dans
le tableau `PHOTOS` de `js/main.js`.

## Lancer en local
```
python3 -m http.server 8000
```
