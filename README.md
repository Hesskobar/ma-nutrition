# Ma nutrition

Petite appli web personnelle de suivi nutritionnel (repas, eau, recettes, courses, poids), pensée pour iPhone.

- Les données restent dans le navigateur de l'appareil (localStorage), chiffrées. Rien n'est envoyé sur ce dépôt.
- Sécurité (`coffre.js`) : AES-256-GCM, clé protégée par mot de passe (PBKDF2-SHA-256, 600 000 itérations). Les sauvegardes sont chiffrées de la même façon. Mot de passe oublié = données irrécupérables.
- Une Content-Security-Policy (`index.html`) bloque tout script en ligne ou externe : le code va dans `app.js` ou `coffre.js`, sans attribut `onclick`. Seul Open Food Facts est joignable.
- À chaque mise à jour : changer `VERSION` dans `sw.js` et les `?v=` dans `sw.js` et `index.html`.
- Aliments génériques : table Ciqual de l'ANSES (Licence Ouverte Etalab).
- Produits de marque : API Open Food Facts (ODbL), interrogée au scan d'un code-barres et à la recherche par nom (`search.openfoodfacts.org`).
- Prix par magasin (`prix.json`) : relevés [Open Prices](https://prices.openfoodfacts.org) (ODbL) consultés via panierprix.fr, et estimations quand un relevé manque. Le fichier est sous ODbL.
- Lecture des codes-barres : [@zxing/library](https://github.com/zxing-js/library) 0.23.0 (Apache-2.0).
- Polices : Bricolage Grotesque et Manrope (SIL Open Font License 1.1).

Installation sur iPhone : ouvrir le lien dans Safari, Partager › « Sur l'écran d'accueil ».
