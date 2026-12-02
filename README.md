# Hatim Photographe — maquette de site

Maquette statique (HTML / CSS / JS, sans dépendances) pour **Hatim, photographe à Casablanca**
([@photographe_casablanca_24](https://www.instagram.com/photographe_casablanca_24/)).

## Contenu
- Hero « viseur » avec heure de Casablanca et prochaine golden hour (calcul en direct)
- Portfolio façon planche contact (filtres jour / nuit / duo, lightbox clavier + swipe)
- Présentation du photographe, formules, horaires golden hour de la semaine, déroulé, avis
- Formulaire de réservation qui prépare un message WhatsApp (aucune donnée stockée)
- Favicon, icônes, manifest et image de partage `og.jpg` (1200×630)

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
