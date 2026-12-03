NAILS BY DIVINE · SITE DU SALON

APERÇU LOCAL
Ouvrir index.html dans Chrome, Edge, Firefox ou Safari. Aucune installation ni compilation nécessaire.
Pour tester en HTTP, lancer « python -m http.server 8000 » dans ce dossier et ouvrir http://localhost:8000.

MODIFIER LE CONTENU
Dans salon-config.js, modifier les 8 prestations, leurs prix, leurs durées et leurs descriptions dans services.
Une prestation peut inclure image et imageAlt. Utiliser des chemins relatifs, par exemple assets/manucure.webp.
Modifier announcement pour l’annonce d’ouverture. Une valeur vide masque les bandeaux d’ouverture.
Les champs phone, email et hours restent masqués tant qu’ils sont vides.
Les liens Instagram et Google Maps ainsi que l’adresse sont dans le même fichier.

PHOTOGRAPHIES
Déposer la vraie photo du salon dans assets/ et renseigner interiorPhoto avec son chemin.
La photo apparaît dans la présentation du salon et dans la galerie.
Chaque élément de gallery indique son chemin (src), sa catégorie (group), son texte alternatif (alt) et son crédit (credit).
Ajouter published: false à une photo pour la masquer. L’ordre des photos suit l’ordre du tableau.
Les photos actuelles sont des illustrations de campagne.

GOOGLE AGENDA
1. Dans Google Agenda sur ordinateur, créer un planning de rendez-vous.
2. Choisir la durée, les disponibilités, le fuseau Europe/Paris, le délai minimum, les pauses et l’adresse du salon.
3. Dans les options de partage, copier le lien public dans booking.url.
4. Pour proposer l’affichage sur le site, choisir l’intégration d’une page de réservation en ligne.
   Copier uniquement l’adresse HTTPS de l’attribut src de l’iframe dans booking.embedUrl.
5. Passer booking.enabled à true et renseigner booking.cancellation si les modalités sont confirmées.
6. Pour un planning propre à une prestation, définir bookingUrl et éventuellement embedUrl sur la prestation.
7. Vérifier la page publique de Google sur téléphone et ordinateur, puis effectuer et annuler un rendez-vous de test.
   Le site affiche un accès direct à Google et ne charge le calendrier intégré qu’à la demande du visiteur.

Aide officielle Google : https://support.google.com/calendar/answer/10733297?hl=fr

MISE EN LIGNE
Déposer index.html, studio.css, studio.js, salon-config.js et assets/ à la racine de l’hébergement statique.
Avant l’ouverture au public, confirmer les tarifs et horaires, ajouter la photographie du salon et le lien Google Agenda,
et préparer les mentions légales et la politique de confidentialité avec les coordonnées de l’exploitant et de l’hébergeur.
Ajouter le sitemap et l’adresse canonique une fois le domaine public choisi.
