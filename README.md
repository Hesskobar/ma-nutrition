# Ma nutrition

Petite appli web personnelle de suivi nutritionnel (repas, eau, recettes, courses, poids), pensée pour iPhone.

- Les données restent dans le navigateur de l'appareil (localStorage). Rien n'est envoyé sur ce dépôt.
- Aliments génériques : table Ciqual de l'ANSES (Licence Ouverte Etalab).
- Produits de marque : API Open Food Facts (ODbL), interrogée au scan d'un code-barres.
- Prix par magasin (`prix.json`) : relevés [Open Prices](https://prices.openfoodfacts.org) (ODbL) consultés via panierprix.fr, et estimations quand un relevé manque. Le fichier est sous ODbL.
- Lecture des codes-barres : [@zxing/library](https://github.com/zxing-js/library) 0.23.0 (Apache-2.0).

Installation sur iPhone : ouvrir le lien dans Safari, Partager › « Sur l'écran d'accueil ».
