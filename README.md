# Cabinet Dentaire Bonapriso - site vitrine

Site vitrine statique du Cabinet Dentaire Bonapriso, Douala.

**Aucune étape de build, aucune dépendance.** Ouvrez `index.html` et le site
fonctionne. Déposez le dossier sur Vercel ou Netlify et il est en ligne.

---

## Plan de design

Écrit avant le code, et le code le suit.

### Le problème à résoudre

Le visiteur type a peur du dentiste, ou il a mal maintenant. Tout le design
découle de ces deux états : baisser la tension pour le premier, rendre
l'action évidente pour le second.

### Palette

Le bleu et le turquoise viennent du logo fourni.

| Variable CSS      | Valeur    | Rôle                                      |
| ----------------- | --------- | ----------------------------------------- |
| `--bleu-profond`  | `#0B3B5C` | Texte principal, sections fortes, pied de page |
| `--turquoise`     | `#22B8AC` | Accent, boutons, pictogrammes             |
| `--brume`         | `#EEF6F7` | Fond des sections                         |
| `--blanc`         | `#FFFFFF` | Fond principal                            |
| `--corail`        | `#FF7A6B` | **Uniquement** le bouton urgence          |

**Discipline de couleur** : le corail n'apparaît nulle part ailleurs que sur le
bouton urgence. C'est ce qui lui donne sa valeur d'alerte. L'utiliser pour
décorer une section le neutraliserait.

Deux variantes foncées (`--turquoise-fonce`, `--corail-fonce`) existent
uniquement pour garantir le contraste WCAG AA sur les textes et les états de
survol : le turquoise et le corail purs ne passent pas le seuil sur fond clair.

### Typographie

| Police            | Rôle                                                   |
| ----------------- | ------------------------------------------------------ |
| **Outfit**        | Titres. Sans-serif géométrique aux formes douces et arrondies, sans être enfantine. Elle porte le ton rassurant sans tomber dans le registre pédiatrique. |
| **Source Sans 3** | Corps de texte. Humaniste très lisible, dessinée pour l'écran, avec des chiffres clairs pour les tarifs et les horaires. |

Chargées depuis Google Fonts avec `preconnect` et `display=swap`. Aucun fichier
de police à installer.

**Corps à 17 px minimum.** Ce n'est pas un choix esthétique : une partie de la
patientèle a plus de 50 ans et consulte le site sur un téléphone.

### Concept de mise en page

Tout est arrondi : boutons en pilule, cartes à grand rayon, pastilles
circulaires, images aux angles adoucis. Aucun angle vif dans l'interface. Les
contrastes restent doux, les ombres sont larges et diffuses plutôt que
marquées. L'ensemble doit se lire comme un lieu calme.

Le **bouton urgence est ancré dans l'en-tête de toutes les pages**, y compris
quand le menu mobile est refermé. Sous 560 px, seul le mot « Urgence » reste
affiché pour ne pas casser la barre.

### Élément signature

**Le parcours patient en quatre étapes.** Prise de rendez vous, première
consultation, plan de soin chiffré, soins et suivi. Les quatre pastilles sont
reliées par un trait continu qui passe derrière elles.

C'est le bloc le plus travaillé du site, et c'est voulu : ce qui angoisse le
patient, c'est de ne pas savoir ce qui l'attend. Le trait continu dit
visuellement que le chemin est balisé et qu'il a une fin. Les pictogrammes
sont en trait fin plutôt qu'en aplat plein, un aplat serait plus lourd et plus
clinique.

---

## Structure des fichiers

```
cabinet-dentaire-bonapriso/
  index.html               Accueil
  a-propos/index.html      Le cabinet
  services/index.html      Nos soins et tarifs
  galerie/index.html       Nos locaux
  contact/index.html       Prendre rendez vous
  assets/
    css/style.css          Feuille de style unique, commentée
    js/main.js             Menu mobile, formulaire, année du pied de page
    img/                   Visuels, WebP + repli JPEG
    logo/                  Déclinaisons du logo et jeu d'icônes
  favicon.ico
  robots.txt
  sitemap.xml
  site.webmanifest
  SEO-NOTES.md
  BRIEF-IMAGES.md
  README.md
```

Les chemins sont **relatifs** : le site fonctionne depuis un serveur comme
depuis le disque.

---

## Déclinaisons du logo livrées

| Fichier                   | Usage                                       |
| ------------------------- | ------------------------------------------- |
| `logo.png`                | Logo principal, fond transparent, en-tête   |
| `logo-blanc.png`          | Version claire, pour le pied de page bleu   |
| `logo-noir.png`           | Version monochrome foncée                   |
| `monogramme.png` / `.svg` | Icône seule, carrée                         |
| `icone.svg`               | Dent seule, vectorielle, fond transparent   |
| `favicon.ico`             | Multi-résolution 16, 32, 48                 |
| `favicon-16x16.png`, `favicon-32x32.png` | Favicons PNG                 |
| `apple-touch-icon.png`    | 180x180, fond plein                         |
| `android-chrome-192x192.png`, `android-chrome-512x512.png` | Manifeste |
| `assets/img/og-image.jpg` | 1200x630, aperçu WhatsApp et Facebook       |

**Note sur le monogramme** : le fichier source place la dent turquoise sur un
fond `#EEF6F7` très clair. À 16 px, ce contraste disparaît et le favicon
devient illisible. Le monogramme livré inverse donc le rapport : dent blanche
et sourire turquoise sur fond bleu profond. La marque reste reconnaissable et
l'icône tient jusqu'au favicon.

---

## Remplacer les images

Les visuels actuels sont des compositions graphiques, pas des photos. Voir
**`BRIEF-IMAGES.md`** pour la liste complète, les dimensions exactes et les
consignes de prise de vue.

**La règle absolue du brief** : aucune photo de bouche ouverte, aucun gros plan
dentaire, aucun instrument en gros plan. Cela angoisse le visiteur et va
contre tout le travail de la page. Photographiez des personnes qui sourient,
l'accueil, les locaux, l'équipe.

Conservez les noms de fichiers et les dimensions, qui sont déclarés en dur
dans le HTML.

---

## Modifier le contenu

### Changer un tarif

Les tarifs sont dans `services/index.html`, dans les blocs
`<article class="soin">`, sous la balise `<dt>Tarif indicatif</dt>`.
**Mettez-les à jour au moins une fois par an.**

### Ajouter une question à la FAQ

Deux endroits à modifier dans `services/index.html`, et il faut faire les deux
sinon les données structurées ne correspondront plus à la page :

1. le bloc `<div class="faq">`, en dupliquant un `<details>` ;
2. le `<script type="application/ld+json">` du `<head>`, dans le tableau
   `mainEntity`.

### Brancher le formulaire de rendez vous

Le formulaire **n'envoie rien** tant que l'attribut `action` est absent : il
valide les champs et affiche une confirmation locale.

Pour l'activer, créez un formulaire sur `formspree.io` puis dans
`contact/index.html` remplacez :

```html
<form class="formulaire" data-formulaire novalidate>
```

par :

```html
<form class="formulaire" data-formulaire novalidate
      action="https://formspree.io/f/VOTRE_ID" method="POST">
```

### Changer les numéros de téléphone

Le site utilise **deux numéros distincts**, tous deux fictifs :

| Rôle          | Valeur d'exemple      |
| ------------- | --------------------- |
| Standard      | `+237 6 94 20 71 33`  |
| Ligne urgence | `+237 6 77 88 12 40`  |

```bash
grep -rl "694207133" . | xargs sed -i "s|694207133|VOTRE_STANDARD|g"
grep -rl "677881240" . | xargs sed -i "s|677881240|VOTRE_URGENCE|g"
# puis les versions espacees affichees a l'ecran
grep -rl "6 94 20 71 33" . | xargs sed -i "s|6 94 20 71 33|VOTRE STANDARD|g"
grep -rl "6 77 88 12 40" . | xargs sed -i "s|6 77 88 12 40|VOTRE URGENCE|g"
```

Le numéro d'urgence apparaît dans l'en-tête de chaque page, dans le pied de
page et dans trois blocs d'appel : vérifiez les quatre après remplacement.

---

## Accessibilité et performance

- lien d'évitement vers le contenu principal sur chaque page ;
- focus clavier visible partout ;
- menu mobile piloté par `aria-expanded` et `aria-controls`, refermable avec
  la touche Échap ;
- messages d'erreur de formulaire liés aux champs et annoncés en `aria-live` ;
- FAQ construite avec `<details>` natif, donc accessible au clavier sans
  JavaScript ;
- contraste conforme WCAG AA, y compris sur le bouton urgence, dont le texte
  est foncé parce que le corail pur ne passe pas le seuil avec du blanc ;
- `prefers-reduced-motion` respecté : transitions, effets de survol et
  défilement doux tous désactivés ;
- corps de texte à 17 px minimum.

Poids de la page d'accueil, images comprises : environ **126 Ko**, très en
dessous de la cible de 1 Mo.

---

## Animations

Le site s'adresse à des gens qui ont peur du dentiste, ou qui ont mal
maintenant. Le mouvement suit donc la même règle que le reste du design : il
baisse la tension, il ne la crée jamais. En pratique cela veut dire des gestes
lents (700 à 900 ms), des courses courtes (14 à 18 px), aucune apparition
brusque, et **rien qui clignote ou qui pulse** — en particulier autour de
l'urgence. Un élément qui palpite devant quelqu'un qui souffre est une
agression, pas un service. C'est pour cette raison que le bouton WhatsApp
entre une fois puis ne bouge plus, et que le bandeau urgence apparaît comme
n'importe quel autre bloc.

Le mouvement est piloté par des attributs dans le HTML plutôt que par des
sélecteurs de structure : un bloc déplacé garde son animation, un bloc ajouté
en hérite en écrivant un attribut.

| Attribut | Effet |
| --- | --- |
| `data-hero` | Anime les enfants directs dès le chargement, en cascade. Réservé aux blocs au-dessus de la ligne de flottaison (hero, bandeaux). |
| `data-hero-image` | Montée douce de la photo du hero, sans glissement latéral. |
| `data-anim="montee"` | Entrée par le bas. Le cas général. |
| `data-anim="gauche"` / `"droite"` | Entrée latérale, pour les colonnes appariées. |
| `data-anim="titre"` | Surtitre, titre puis chapô entrent dans l'ordre de lecture. |
| `data-anim="parcours"` | Animation signature, voir ci-dessous. |
| `data-anim="famille"` | Trace le filet d'ouverture d'une famille de soins, puis fait entrer son contenu. |
| `data-anim="points"` | Fait apparaître une à une les garanties vérifiables. |

Chaque élément accepte `style="--delai:120ms"` pour retarder son entrée et
composer une cascade.

### L'animation signature : le parcours patient

Le bloc « Votre parcours, en quatre étapes » existe pour désamorcer
l'anxiété : il dit que le chemin est balisé et qu'il a une fin. L'animation
dit la même chose. **Le trait turquoise se trace d'abord en entier**, puis les
quatre étapes se posent dessus une par une. On voit le chemin complet avant
les étapes, jamais l'inverse : découvrir les étapes une à une sans savoir
combien il en reste serait exactement l'effet à éviter.

Le retard de chaque étape vient de son rang, porté par `style="--rang:2"` :

```css
transition-delay: calc(320ms + var(--rang, 0) * 150ms);
```

Ajouter une cinquième étape ne demande donc que d'incrémenter `--rang`.

### Les trois garde-fous

1. **Sans JavaScript, rien n'est masqué.** Le CSS ne cache un bloc animé que
   sous le sélecteur `.js`, classe posée par un script d'une ligne dans le
   `<head>`.
2. **`prefers-reduced-motion: reduce` désactive tout**, en CSS comme en
   JavaScript : les blocs sont révélés d'emblée et l'en-tête ne réagit plus au
   défilement.
3. **Aucun contenu ne dépend d'une animation pour exister.** Le script ne fait
   que révéler ce que le HTML contient déjà.

Le script utilise un `IntersectionObserver` qui libère chaque élément dès
qu'il est apparu, et une seule mesure par image pour l'ombre de l'en-tête. Si
le navigateur ne fournit pas `IntersectionObserver`, tout le contenu est
affiché immédiatement.

---

## Mise en ligne

### Netlify

Glissez le dossier sur `app.netlify.com/drop`.

### Vercel

```bash
cd cabinet-dentaire-bonapriso
npx vercel --prod
```

Répondez « non » à la détection de framework.

### Après la mise en ligne

Voir `SEO-NOTES.md`, section « Les 5 actions à faire vous même ».

---

## Avertissement sur le contenu

Les textes décrivant les soins, les délais et les protocoles ont été rédigés
comme pour un vrai cabinet, mais **ils doivent être relus et validés par les
praticiens avant mise en ligne**. Les fourchettes de prix, les durées de
traitement et les descriptions de protocole engagent votre responsabilité
professionnelle.
