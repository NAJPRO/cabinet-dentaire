# Notes SEO - Cabinet Dentaire Bonapriso

Domaine de référence utilisé dans les balises canoniques, l'Open Graph et le
sitemap : `https://cabinet-dentaire-smoky.vercel.app`. **Si le domaine final est
différent, il faut le remplacer partout** (commande en fin de document).

---

## 1. Titles et meta descriptions, page par page

### Accueil `/`

- **Title** (57 caractères)
  `Dentiste à Bonapriso, Douala | Cabinet Dentaire Bonapriso`
- **Description** (149 caractères)
  `Cabinet dentaire à Bonapriso, Douala. Soins généraux, détartrage, prothèses,
orthodontie, implants et urgences dentaires. Rendez vous sous 72 heures.`
- **Intention visée** : la requête « dentiste Douala » ou « dentiste
  Bonapriso ». Le délai de rendez vous est mis dans la description parce que
  c'est le premier critère de choix quand on cherche un dentiste.

### Le cabinet `/a-propos/`

- **Title** (52 caractères)
  `Le cabinet et l'équipe | Cabinet Dentaire Bonapriso`
- **Description** (156 caractères)
  `Trois praticiens, un protocole de stérilisation vérifiable et une prise en
charge des patients anxieux. Découvrez le cabinet dentaire de Bonapriso, Douala.`
- **Intention visée** : réassurance. C'est la page que consultent les patients
  inquiets de l'hygiène, sujet sensible au Cameroun.

### Nos soins `/services/`

- **Title** (55 caractères)
  `Soins et tarifs indicatifs | Cabinet Dentaire Bonapriso`
- **Description** (155 caractères)
  `Détartrage, caries, couronnes, implants, orthodontie et urgences à Douala.
Chaque soin expliqué, avec le nombre de séances et une fourchette de prix en FCFA.`
- **Intention visée** : requêtes de soin précis, souvent accompagnées du mot
  « prix ». Annoncer les fourchettes dans la description capte ces recherches
  et évite les prises de rendez vous hors budget.

### Nos locaux `/galerie/`

- **Title** (51 caractères)
  `Nos locaux en images | Dentiste à Bonapriso, Douala`
- **Description** (152 caractères)
  `Salle d'attente, fauteuils, radiographie numérique et zone de stérilisation :
découvrez le cabinet dentaire de Bonapriso à Douala avant votre visite.`
- **Intention visée** : réduire l'appréhension. Voir les lieux avant de venir
  fait partie du travail de désamorçage de l'anxiété.

### Rendez vous `/contact/`

- **Title** (56 caractères)
  `Prendre rendez vous | Cabinet Dentaire Bonapriso, Douala`
- **Description** (152 caractères)
  `Prenez rendez vous au cabinet dentaire de Bonapriso à Douala. Réponse sous
24 heures, créneaux d'urgence gardés chaque jour pour les douleurs.`
- **Intention visée** : transactionnelle, plus la requête « urgence dentaire
  Douala » qui arrive souvent directement sur cette page.

---

## 2. Mots clés visés

### Mots clés principaux

| Mot clé                    | Page porteuse           |
| -------------------------- | ----------------------- |
| dentiste Douala            | Accueil                 |
| cabinet dentaire Bonapriso | Accueil, Le cabinet     |
| urgence dentaire Douala    | Accueil, Contact, Soins |
| détartrage Douala          | Nos soins               |
| implant dentaire Douala    | Nos soins               |
| orthodontie Douala         | Nos soins               |

### Mots clés secondaires

Travaillés dans les fiches de soin et la FAQ : prix détartrage Cameroun,
couronne dentaire Douala, dentiste enfant Douala, rage de dent que faire,
blanchiment dentaire Douala, dentiste convention entreprise Douala.

### Le levier le plus fort

« urgence dentaire Douala » est la requête la plus qualifiée du secteur :
celui qui la tape appelle dans les minutes qui suivent. C'est pourquoi le
bouton urgence est présent dans l'en-tête de **toutes** les pages, et non
seulement sur l'accueil.

---

## 3. Données structurées en place

| Page      | Type Schema.org                                                                                                                                                   |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accueil   | `Dentist`, avec `medicalSpecialty`, `availableService` (8 procédures), `openingHoursSpecification` détaillé, `geo`, `address`, `priceRange`, `currenciesAccepted` |
| Nos soins | `FAQPage` avec les 6 questions réelles de la page                                                                                                                 |

Le `FAQPage` peut faire apparaître les questions directement dans les
résultats Google, ce qui augmente nettement la surface occupée par le site.

**À vérifier après mise en ligne** avec l'outil de test des résultats enrichis
de Google.

---

## 4. Points techniques déjà traités

- `lang="fr"`, `charset UTF-8`, viewport responsive sur les 5 pages.
- Canonical et meta description uniques par page.
- Open Graph complet et carte Twitter `summary_large_image`.
- `og-image.jpg` 1200x630 aux couleurs de la marque.
- Un seul `h1` par page, hiérarchie `h2`/`h3` sans saut de niveau.
- `alt` descriptif en français sur toutes les images.
- WebP avec repli JPEG, `width`/`height` déclarés, `loading="lazy"` hors hero.
- `robots.txt`, `sitemap.xml` avec `lastmod`, jeu d'icônes complet et
  `site.webmanifest` rempli.
- Corps de texte à 17 px minimum, exigé par l'âge d'une partie de la
  patientèle.

---

## 5. Les 5 actions à faire vous même après livraison

### 1. Créer la fiche Google Business Profile

L'action la plus rentable, et davantage encore pour un cabinet médical. Sur
`business.google.com`, créez la fiche au nom **Cabinet Dentaire Bonapriso**,
catégorie principale « Dentiste ». Renseignez l'adresse, le téléphone et les
horaires **exactement** comme sur le site : toute divergence affaiblit le
référencement local. Ajoutez le numéro d'urgence en attribut, et cochez les
horaires du dimanche matin.

### 2. Remplacer les visuels par vos photos réelles

Les images actuelles sont des compositions graphiques d'attente. Voir
`BRIEF-IMAGES.md` pour la liste, les dimensions et les consignes.
**Rappel du brief : aucune photo de bouche ouverte ni de gros plan dentaire**,
cela angoisse et fait fuir. Priorité aux trois portraits de praticiens, qui
sont actuellement des pastilles d'initiales.

### 3. Collecter vos premiers avis Google

Pour un dentiste, les avis pèsent plus que tout le reste. Demandez-les à la
fin d'un soin réussi, pas en salle d'attente. Visez quinze avis la première
année. Répondez à chacun **sans jamais mentionner l'état de santé du
patient** : le secret médical s'applique aussi dans une réponse publique. Une
formule neutre du type « Merci de votre confiance » suffit.

### 4. Vérifier le site dans la Search Console

Sur `search.google.com/search-console`, ajoutez la propriété et soumettez
`https://cabinet-dentaire-smoky.vercel.app/sitemap.xml`. Surveillez
particulièrement les requêtes contenant « urgence » : ce sont celles qui
amènent les patients qui appellent tout de suite.

### 5. Réserver le nom de domaine et le raccorder

Un `.cm` se réserve auprès de l'ANTIC ou d'un bureau d'enregistrement agréé.
Un nom plus court, du type `dentiste-bonapriso.cm`, serait plus facile à dicter
au téléphone : c'est un vrai critère pour un cabinet médical.

### Après changement de domaine

```bash
# depuis le dossier cabinet-dentaire-bonapriso/
grep -rl "www.cabinetdentairebonapriso.cm" . | xargs sed -i \
  "s|www.cabinetdentairebonapriso.cm|votre-domaine.cm|g"
```

---

## 6. Mention importante

Les tarifs affichés sur la page des soins sont **indicatifs** et datés de 2026. Mettez-les à jour au moins une fois par an : un tarif périmé affiché
publiquement crée un litige au fauteuil. La mention « seul le plan de soin
remis après examen fait foi » est présente sur la page, gardez-la.
