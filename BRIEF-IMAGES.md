# Brief images - Cabinet Dentaire Bonapriso

Document à donner à un photographe, ou à utiliser comme prompts pour un
générateur d'images.

**14 images à produire.** Les visuels en place sont des compositions graphiques
qui tiennent la mise en page. Remplacez-les **sans changer les noms de
fichiers ni les dimensions**, déclarés en dur dans le HTML.

---

## 1. Récapitulatif

| # | Fichier | Dimensions | Ratio | Sujet |
|---|---------|-----------|-------|-------|
| 1 | `hero` | **2000 x 860** | 2.33:1 | Accueil du cabinet, lumineux et calme |
| 2 | `equipement` | **1200 x 840** | 10:7 | Salle de soins équipée |
| 3 | `cabinet` | **1200 x 840** | 10:7 | Salle d'attente |
| 4-6 | `praticien-em`, `praticien-cn`, `praticien-rt` | **600 x 750** | 4:5 | Portraits des trois praticiens |
| 7 | `salle-attente` | **1080 x 810** | 4:3 | La salle d'attente |
| 8 | `accueil-reception` | **1080 x 810** | 4:3 | Le comptoir d'accueil |
| 9 | `salle-soin-1` | **1080 x 810** | 4:3 | Fauteuil principal |
| 10 | `salle-soin-2` | **1080 x 810** | 4:3 | Salle des actes longs |
| 11 | `radiographie` | **1080 x 810** | 4:3 | Poste de radiographie numérique |
| 12 | `sterilisation` | **1080 x 810** | 4:3 | Zone de stérilisation |
| 13 | `espace-enfants` | **1080 x 810** | 4:3 | Coin enfants |
| 14 | `equipe` | **1080 x 810** | 4:3 | L'équipe au complet |

Chaque image en **`.webp` + `.jpg`**. `og-image.jpg` est déjà produite à partir
du logo, inutile de la refaire.

---

## 2. La règle absolue

> **Aucune photo de bouche ouverte. Aucun gros plan dentaire. Aucun instrument
> pointu en gros plan. Aucune image de sang, de gencive, de radiographie
> affichée en grand.**

C'est la contrainte centrale du projet, pas une préférence esthétique. Le
visiteur type a peur du dentiste : une bouche ouverte en haut de page le fait
fermer l'onglet. Tout le travail du site consiste à baisser cette tension.

Ce qu'on montre à la place : des personnes qui sourient, l'accueil, les
locaux, l'équipe, le matériel **vu de loin et éteint**.

---

## 3. Direction artistique commune

### Ce qui est attendu

- **Lumière naturelle abondante**, ambiance claire. Le cabinet doit paraître
  aéré, jamais confiné.
- **Dominante blanche et turquoise**, cohérente avec la palette du site.
  Évitez les murs jaunes ou les néons verdâtres.
- **Locaux rangés et propres**, sans être vides : une revue sur une table, une
  plante, un gobelet, cela rend le lieu vivant.
- **Cadrage large plutôt que serré.** Le serré crée de la tension, le large
  rassure.
- **Personnes détendues et souriantes**, en blouse claire, dans une posture
  d'accueil et non d'intervention.

### Ce qu'il faut éviter

- Blouses et masques portés en position de soin, penchés sur un patient.
- Lumière de scialytique braquée, plans en contre-plongée depuis le fauteuil :
  c'est exactement le point de vue anxiogène du patient allongé.
- Ambiance hospitalière froide, murs nus, couloirs vides.
- Photos de banque d'images génériques sans ancrage local.
- Texte, logo ou filigrane incrusté.
- Format portrait, sauf pour les trois portraits de praticiens.

### Prompt de base réutilisable

```
Bright modern dental clinic interior in Douala, Cameroon. Abundant natural
daylight, white walls with teal and soft blue accents, clean and welcoming,
plants and warm details. Wide relaxed framing, calm atmosphere. Realistic
photograph, soft natural colors, no clinical coldness. No open mouths, no
dental close-ups, no instruments in foreground, no text, no watermark.
```

Ratio **21:9** pour le hero, **4:3** pour la galerie, **4:5** pour les
portraits.

---

## 4. Image par image

### `hero` - 2000 x 860

Vue large de l'accueil ou de la salle d'attente, très lumineuse. Une personne
de l'équipe en arrière-plan, souriante, en train d'accueillir. Cadrage
panoramique et calme.

> Cette image est affichée **à droite du titre**, dans un cadre à angles
> arrondis. Elle n'a pas de texte par-dessus : vous pouvez composer librement.

### `equipement` - 1200 x 840

Une salle de soins vue depuis la porte, fauteuil **au repos et vide**, lumière
éteinte ou tamisée, plan de travail rangé. Le fauteuil doit être visible mais
ne pas occuper le centre du cadre.

### `cabinet` - 1200 x 840

La salle d'attente : sièges, table basse, lecture, plante verte. Lumière du
jour. Vide de patients, ou une personne de dos.

### Les trois portraits - 600 x 750

| Fichier | Praticien | Spécialité affichée sur le site |
|---------|-----------|--------------------------------|
| `praticien-em` | Docteur Estelle Mballa | Prothèse et implantologie |
| `praticien-cn` | Docteur Christian Njoya | Soins généraux et urgences |
| `praticien-rt` | Docteur Rachelle Tchoumi | Orthodontie |

**Consignes de prise de vue**, identiques pour les trois afin que la rangée
soit homogène :

- cadrage à mi-buste, vertical, visage dans le tiers supérieur ;
- blouse blanche ou claire, **sans masque** ;
- expression souriante et détendue, regard vers l'objectif ;
- fond uni clair, ou intérieur du cabinet volontairement flou ;
- même distance, même hauteur et même lumière pour les trois.

> Ce sont actuellement des pastilles d'initiales. Aucun visage n'a été
> fabriqué : un visage généré se repère immédiatement et ruinerait la
> crédibilité d'une page équipe. **Ce sont les trois images les plus
> importantes à remplacer.**

### Les huit images de la page Nos locaux - 1080 x 810

| Fichier | Sujet | Précision |
|---------|-------|-----------|
| `salle-attente` | Salle d'attente | Sièges, lecture, climatisation visible |
| `accueil-reception` | Comptoir d'accueil | Secrétaire souriante, agenda ou écran |
| `salle-soin-1` | Fauteuil principal | Vue d'ensemble, fauteuil au repos |
| `salle-soin-2` | Salle des actes longs | Angle différent du précédent |
| `radiographie` | Poste de radiographie | L'appareil vu de loin, éteint |
| `sterilisation` | Zone de stérilisation | Autoclave, bacs, sachets rangés |
| `espace-enfants` | Coin enfants | Petits sièges, jouets, couleurs vives |
| `equipe` | L'équipe au complet | Les cinq personnes, en pied, souriantes |

L'image `sterilisation` est plus importante qu'elle n'en a l'air : la page
« Le cabinet » détaille tout le protocole d'hygiène et invite le visiteur à
vérifier. Une photo nette et rangée de cette zone appuie l'argument.

---

## 5. Si vous photographiez vous même

- Photographiez **en journée, stores ouverts**, sans flash. Le flash écrase et
  donne un rendu clinique.
- Rangez le plan de travail avant chaque prise : un instrument qui traîne
  attire l'oeil et inquiète.
- Faites les portraits le même jour, au même endroit, pour une rangée
  homogène.
- Demandez l'accord écrit de chaque personne photographiée, y compris les
  membres de l'équipe.
- **Ne photographiez jamais un patient en cours de soin**, même consentant :
  le secret médical et le droit à l'image s'appliquent.
- Un téléphone récent suffit. Évitez le mode portrait, qui floute mal les
  contours d'une blouse.

---

## 6. Export et mise en place

```bash
# Vue de galerie, 4:3
convert source.jpg -resize 1080x810^ -gravity center -extent 1080x810 \
        -quality 82 -interlace Plane assets/img/salle-attente.jpg
cwebp -q 78 assets/img/salle-attente.jpg -o assets/img/salle-attente.webp

# Portrait de praticien, 4:5, cadrage sur le haut du corps
convert source.jpg -resize 600x750^ -gravity north -extent 600x750 \
        -quality 84 -interlace Plane assets/img/praticien-em.jpg
cwebp -q 80 assets/img/praticien-em.jpg -o assets/img/praticien-em.webp

# Hero, panoramique
convert source.jpg -resize 2000x860^ -gravity center -extent 2000x860 \
        -quality 80 -interlace Plane assets/img/hero.jpg
cwebp -q 78 assets/img/hero.jpg -o assets/img/hero.webp
```

### Poids à respecter

| Image | Cible WebP | Maximum |
|-------|-----------|---------|
| `hero` | 60 à 90 Ko | 120 Ko |
| Portraits | 25 à 40 Ko | 55 Ko |
| Galerie et intérieurs | 30 à 50 Ko | 70 Ko |

L'accueil pèse actuellement **126 Ko**. La cible est de rester sous 1 Mo.

### Après remplacement

Mettez à jour l'attribut `alt` de chaque image : il doit décrire la photo
réelle, en français. Les `alt` sont dans `index.html`, `a-propos/index.html`
et `galerie/index.html`.

Vérifiez ensuite :

```bash
python3 -m http.server 8099
# puis ouvrez http://localhost:8099/
```
