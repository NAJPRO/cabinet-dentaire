/* ==========================================================================
   Cabinet Dentaire Bonapriso - comportements
   Tout est en JavaScript natif et defensif : chaque bloc verifie la presence
   de son point d'ancrage, pour qu'une page qui n'utilise pas un composant ne
   provoque aucune erreur en console.
   ========================================================================== */
(function () {
  "use strict";

  // Preference systeme lue une seule fois. Sur un site que consultent des
  // gens inquiets ou en douleur, la respecter n'est pas un detail.
  var mouvementReduit = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------
     Menu mobile
     L'attribut aria-expanded est la source de verite : le CSS s'appuie sur
     data-ouvert, mais c'est l'ARIA qui est lu par les lecteurs d'ecran.
     --------------------------------------------------------------------- */
  var boutonMenu = document.querySelector("[data-menu-bouton]");
  var nav = document.querySelector("[data-menu]");

  if (boutonMenu && nav) {
    var basculerMenu = function (ouvert) {
      boutonMenu.setAttribute("aria-expanded", String(ouvert));
      nav.setAttribute("data-ouvert", String(ouvert));
      boutonMenu.textContent = ouvert ? "Fermer" : "Menu";
    };

    boutonMenu.addEventListener("click", function () {
      basculerMenu(boutonMenu.getAttribute("aria-expanded") !== "true");
    });

    // Echap ferme le menu et rend le focus au bouton, sinon l'utilisateur
    // clavier se retrouve a naviguer dans un menu invisible.
    document.addEventListener("keydown", function (evenement) {
      if (evenement.key === "Escape" &&
          boutonMenu.getAttribute("aria-expanded") === "true") {
        basculerMenu(false);
        boutonMenu.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Formulaire de demande de rendez vous
     La validation native fait le gros du travail. On l'habille de messages
     en francais et on empeche l'envoi tant qu'un champ est invalide.
     --------------------------------------------------------------------- */
  var formulaire = document.querySelector("[data-formulaire]");

  if (formulaire) {
    var succes = document.querySelector("[data-succes]");

    var messagePour = function (champ) {
      if (champ.validity.valueMissing) {
        return "Ce champ est obligatoire.";
      }
      if (champ.validity.typeMismatch && champ.type === "email") {
        return "Adresse email invalide.";
      }
      if (champ.validity.patternMismatch && champ.name === "telephone") {
        return "Format attendu : +237 6XX XX XX XX.";
      }
      if (champ.validity.tooShort) {
        return "Merci de préciser un peu plus votre demande.";
      }
      return "Valeur invalide.";
    };

    var verifier = function (champ) {
      var zoneErreur = document.getElementById(champ.id + "-erreur");
      var valide = champ.checkValidity();

      champ.setAttribute("aria-invalid", String(!valide));
      if (zoneErreur) {
        zoneErreur.textContent = valide ? "" : messagePour(champ);
      }
      return valide;
    };

    formulaire.querySelectorAll("input, select, textarea").forEach(function (champ) {
      // On ne valide qu'apres la sortie du champ : afficher une erreur pendant
      // la frappe est percu comme une reprimande.
      champ.addEventListener("blur", function () {
        verifier(champ);
      });
    });

    formulaire.addEventListener("submit", function (evenement) {
      var champs = formulaire.querySelectorAll("input, select, textarea");
      var premierInvalide = null;

      champs.forEach(function (champ) {
        if (!verifier(champ) && !premierInvalide) {
          premierInvalide = champ;
        }
      });

      if (premierInvalide) {
        evenement.preventDefault();
        premierInvalide.focus();
        return;
      }

      // Tant que l'action Formspree n'est pas renseignee, on confirme
      // localement plutot que de laisser le navigateur recharger la page.
      if (!formulaire.getAttribute("action")) {
        evenement.preventDefault();
        if (succes) {
          succes.hidden = false;
          succes.setAttribute("tabindex", "-1");
          succes.focus();
        }
        formulaire.reset();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Annee courante du pied de page : evite un pied de page perime
     --------------------------------------------------------------------- */
  var annee = document.querySelector("[data-annee]");
  if (annee) {
    annee.textContent = String(new Date().getFullYear());
  }

  /* =====================================================================
     ANIMATIONS
     Le mouvement accompagne la lecture, il ne la conditionne jamais. Si le
     visiteur demande moins de mouvement, ou si le navigateur ne fournit pas
     IntersectionObserver, tout le contenu est affiche immediatement dans son
     etat final.
     ===================================================================== */
  var elementsAnimes = document.querySelectorAll("[data-anim]");

  var reveler = function (element) {
    element.classList.add("est-visible");
  };

  if (elementsAnimes.length) {
    if (mouvementReduit || typeof IntersectionObserver !== "function") {
      elementsAnimes.forEach(reveler);
    } else {
      var observateur = new IntersectionObserver(
        function (entrees) {
          entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
              reveler(entree.target);
              // Un bloc deja lu n'a plus de raison d'etre surveille.
              observateur.unobserve(entree.target);
            }
          });
        },
        // Marge basse : un bloc ne se revele pas alors qu'il n'est encore
        // qu'a un pixel dans la fenetre.
        { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
      );

      elementsAnimes.forEach(function (element) {
        observateur.observe(element);
      });
    }
  }

  /* ---------------------------------------------------------------------
     Ombre de l'en-tete au defilement
     Une seule mesure par image, sinon chaque evenement de defilement force
     une lecture du layout.
     --------------------------------------------------------------------- */
  var entete = document.querySelector(".entete");

  if (entete && !mouvementReduit) {
    var enAttente = false;

    var mesurer = function () {
      enAttente = false;
      var defilement = window.pageYOffset || document.documentElement.scrollTop;
      entete.setAttribute("data-defile", String(defilement > 24));
    };

    window.addEventListener("scroll", function () {
      if (!enAttente) {
        enAttente = true;
        window.requestAnimationFrame(mesurer);
      }
    }, { passive: true });

    mesurer();
  }
})();
