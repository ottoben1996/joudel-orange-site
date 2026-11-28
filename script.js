// Maison Joudel — Expérience éditoriale, fiche de dégustation FLIP aller-retour & motion design.
// Zéro dépendance externe, polices locales WOFF2, 60 fps au repos comme en mouvement, accessible.
(() => {
  "use strict";

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointeurFin = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const racine = document.documentElement;
  racine.setAttribute("data-motion", "1");

  /* ---------- Catalogue structuré (ordre de la vitrine 01 → 07) ---------- */
  const CREATIONS = [
    {
      cle: 0,
      num: "01",
      nom: "Macaron framboise",
      categorie: "Pâtisserie · Fruité",
      desc: "Coque rouge délicatement poudrée, garniture généreuse au cœur framboise, équilibre vif entre le croquant de l'amande et l'acidité du fruit.",
      teinte: "#FAF0F1",
      accent: "#A82A3B",
      webp: "images/macaron-framboise.webp",
      jpg: "images/macaron-framboise.jpg",
      alt: "Macaron framboise rouge saupoudré de sucre glace",
      couches: [
        "Coque meringue à l'amande, teinte framboise",
        "Cœur fondant à la framboise fraîche",
        "Voile fin de sucre glace déposé avant mise en vitrine",
      ],
      notes: ["Fruité", "Fondant", "Croquant"],
      conseil: "À savourer légèrement tempéré, avec un thé blanc ou un café allongé.",
    },
    {
      cle: 1,
      num: "02",
      nom: "Tartelette passion",
      categorie: "Tartelette · Exotique",
      desc: "Un cœur brillant au fruit de la passion qui tranche par sa vivacité, couronné d'une tranche de fruit frais et de graines croquantes.",
      teinte: "#FDF4E6",
      accent: "#C46B12",
      webp: "images/tartelette-passion.webp",
      jpg: "images/tartelette-passion.jpg",
      alt: "Tartelette passion au cœur orange brillant et fruit de la passion frais",
      couches: [
        "Couronne fondante parfumée au fruit de la passion",
        "Cœur gélifié brillant, acidulé et solaire",
        "Éclat de fruit de la passion frais aux graines croquantes",
      ],
      notes: ["Acidulé", "Solaire", "Brillant"],
      conseil: "La finale vive idéale après un repas généreux.",
    },
    {
      cle: 2,
      num: "03",
      nom: "Dôme citron",
      categorie: "Entremet · Agrumes",
      desc: "Glaçage miroir d'un jaune lumineux, ruban de crème pochée tout en légèreté et pointe végétale fraîche en contraste.",
      teinte: "#FCF9E6",
      accent: "#9E7E0B",
      webp: "images/dome-citron.webp",
      jpg: "images/dome-citron.jpg",
      alt: "Dôme citron au glaçage miroir jaune, ruban de crème pochée et pointe végétale",
      couches: [
        "Glaçage miroir citron jaune, brillance nette",
        "Ruban de crème légère pochée à la douille Saint-Honoré",
        "Pointe aromatique fraîche posée à la finition",
      ],
      notes: ["Vif", "Velouté", "Frais"],
      conseil: "À déguster bien frais dès la sortie de la boîte.",
    },
    {
      cle: 4,
      num: "04",
      nom: "Éclair chocolat-noisette",
      categorie: "Pâte à choux · Chocolaterie",
      desc: "Chou doré garni d'une crème généreusement pochée, coiffé d'une plaque droite de chocolat noir et parsemé de noisettes torréfiées.",
      teinte: "#F4EDE5",
      accent: "#5E3A24",
      webp: "images/eclair-chocolat-noisette.webp",
      jpg: "images/eclair-chocolat-noisette.jpg",
      alt: "Éclair chocolat-noisette, crème pochée, plaque de chocolat noir et noisettes torréfiées",
      couches: [
        "Pâte à choux cuite dorée et crème pochée en volutes",
        "Plaque croquante de chocolat noir fin",
        "Éclats de noisettes torréfiées à cœur",
      ],
      notes: ["Cacaoté", "Torréfié", "Gourmand"],
      conseil: "L'allié parfait de l'après-midi ou d'un espresso serré.",
    },
    {
      cle: 5,
      num: "05",
      nom: "Tartelette agrumes",
      categorie: "Tartelette · Saison",
      desc: "Fond sablé souligné d'un fin cerclage sombre, rosace de crème pochée en étoiles et quartiers d'orange taillés à vif.",
      teinte: "#FCF2E7",
      accent: "#C26217",
      webp: "images/tartelette-agrumes.webp",
      jpg: "images/tartelette-agrumes.jpg",
      alt: "Tartelette agrumes, crème pochée en étoiles et quartiers d'orange frais",
      couches: [
        "Pâte sablée croustillante et fin cerclage chocolat",
        "Crème montée pochée en étoiles serrées",
        "Suprêmes d'orange frais, juteux et lumineux",
      ],
      notes: ["Hespéridé", "Léger", "Sablé"],
      conseil: "Frais et peu sucré, pensé pour prolonger la lumière du matin.",
    },
    {
      cle: 6,
      num: "06",
      nom: "Saint-Honoré vanille",
      categorie: "Grand classique · Vanille",
      desc: "Deux choux enrobés d'un caramel ambré brillant, vague de crème montée à la vanille et une gousse entière posée en signature.",
      teinte: "#F9F3E7",
      accent: "#946B1E",
      webp: "images/saint-honore-vanille.webp",
      jpg: "images/saint-honore-vanille.jpg",
      alt: "Saint-Honoré vanille, deux choux caramélisés, crème vanille et gousse entière",
      couches: [
        "Choux glacés au caramel ambré cassant",
        "Crème montée généreusement infusée à la vanille",
        "Gousse de vanille entière en signature",
      ],
      notes: ["Caramélisé", "Vanillé", "Aérien"],
      conseil: "À manger le jour même pour profiter du croquant du caramel.",
    },
    {
      cle: 3,
      num: "07",
      nom: "Tarte meringuée",
      categorie: "Pièce signature · À partager",
      desc: "Pâte dorée garnie d'une crème vive et coiffée de grandes vagues de meringue sculptées, brunies au chalumeau chaque matin.",
      teinte: "#FBF3E7",
      accent: "#A66D28",
      webp: "images/tarte-meringuee.webp",
      jpg: "images/tarte-meringuee.jpg",
      alt: "Tarte meringuée entière aux grandes vagues de meringue dorée",
      couches: [
        "Pâte sucrée cuite à cœur, bord festonné doré",
        "Crème d'agrume lisse et tendue",
        "Vagues de meringue légère caramélisées au chalumeau",
      ],
      notes: ["Doré", "Nuageux", "Équilibré"],
      conseil: "Existe en format individuel en vitrine et en grand format sur commande.",
    },
  ];

  const AVIS = [
    {
      texte: "«\u00A0Le croissant aux amandes est le meilleur que j’aie jamais goûté. Le pain au chocolat était excellent aussi, service souriant, prix justes.\u00A0»",
      meta: "Avis Google · 5 / 5",
    },
    {
      texte: "«\u00A0Une boulangerie authentique : des ingrédients de qualité, de la tradition et du vrai savoir-faire.\u00A0»",
      meta: "Avis Google · 5 / 5",
    },
    {
      texte: "«\u00A0Très bon, la présentation est soignée, il y a du goût et on distingue bien les saveurs.\u00A0»",
      meta: "Avis Google · 4 / 5 · Orange",
    },
  ];

  const entete = document.querySelector(".entete");
  const hero = document.querySelector(".hero");
  const pieceHero = document.querySelector(".piece-hero");
  const orbiteHero = document.querySelector(".piece-hero-orbite");
  const sceauPorteur = document.querySelector(".sceau-hero-porteur");
  const piste = document.querySelector(".ruban-piste");
  const ruban = document.querySelector(".ruban");
  const barre = document.querySelector(".barre-progression");
  const sectionCreations = document.getElementById("creations");
  const sectionRythme = document.getElementById("rythme");
  const bandesSombres = Array.from(document.querySelectorAll(".bande-sombre"));
  const cartes = Array.from(document.querySelectorAll(".carte"));

  /* ---------- 1. Statut temps réel de la boutique (heure de Paris) ---------- */
  function majStatutBoutique() {
    let jourCourt = "";
    let heure = 10;
    let minute = 0;
    let jourLong = "";

    try {
      const maintenant = new Date();
      const parts = new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris",
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(maintenant);

      const val = (type) => (parts.find((p) => p.type === type) || {}).value || "";
      jourLong = val("weekday").toLowerCase();
      jourCourt = jourLong.slice(0, 3);
      heure = parseInt(val("hour"), 10);
      minute = parseInt(val("minute"), 10);
    } catch {
      const d = new Date();
      const noms = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
      jourLong = noms[d.getDay()];
      jourCourt = jourLong.slice(0, 3);
      heure = d.getHours();
      minute = d.getMinutes();
    }

    const totalMin = heure * 60 + minute;
    const estLundi = jourCourt === "lun";
    const estDimanche = jourCourt === "dim";
    const ouvert = !estLundi && totalMin >= 360 && totalMin < 1170;

    let libelleCourt = "";
    let libelleLong = "";

    if (ouvert) {
      const bientot = totalMin >= 1125;
      libelleCourt = bientot ? "Ouvert · ferme à 19\u00A0h\u00A030" : "Ouvert · jusqu’à 19\u00A0h\u00A030";
      libelleLong = "Ouvert en ce moment · jusqu’à 19\u00A0h\u00A030";
    } else if (estLundi) {
      libelleCourt = "Fermé le lundi · mardi 6\u00A0h";
      libelleLong = "Fermé le lundi · prochaine fournée mardi à 6\u00A0h";
    } else if (totalMin < 360) {
      libelleCourt = "En fournée · ouvre à 6\u00A0h";
      libelleLong = "En préparation · ouverture ce matin à 6\u00A0h";
    } else if (estDimanche) {
      libelleCourt = "Fermé · retour mardi 6\u00A0h";
      libelleLong = "Fermé · prochaine fournée mardi à 6\u00A0h";
    } else {
      libelleCourt = "Fermé · demain dès 6\u00A0h";
      libelleLong = "Fermé · prochaine fournée demain à 6\u00A0h";
    }

    const headerEl = document.getElementById("statut-header");
    const infosEl = document.getElementById("statut-infos");
    const mobileEl = document.getElementById("statut-mobile");

    if (headerEl) {
      headerEl.classList.toggle("ouvert", ouvert);
      headerEl.classList.toggle("ferme", !ouvert);
      const t = headerEl.querySelector(".statut-texte");
      if (t) t.textContent = libelleCourt;
    }
    if (infosEl) {
      infosEl.classList.toggle("ouvert", ouvert);
      infosEl.classList.toggle("ferme", !ouvert);
      const t = infosEl.querySelector(".statut-texte");
      if (t) t.textContent = libelleLong;
    }
    if (mobileEl) mobileEl.textContent = libelleLong;

    document.querySelectorAll("#horaires tr").forEach((tr) => {
      const th = tr.querySelector("th");
      if (!th) return;
      tr.classList.toggle("aujourd-hui", th.textContent.trim().toLowerCase() === jourLong);
    });
  }
  majStatutBoutique();
  setInterval(majStatutBoutique, 60000);

  /* ---------- 2. Rideau d'ouverture SVG + chorégraphie du Hero ---------- */
  const rideau = document.querySelector(".rideau");
  const rideauChiffre = document.getElementById("rideau-chiffre");

  function revelerHero() {
    document.querySelectorAll(".hero h1 .ligne-int").forEach((el) => el.classList.add("monte"));
    const hv = document.querySelector(".hero-visuel");
    if (hv) setTimeout(() => hv.classList.add("monte"), 140);
    document.querySelectorAll("[data-hero-fade]").forEach((el, i) => {
      setTimeout(() => el.classList.add("monte"), 240 + i * 95);
    });
  }

  let joueIntro = false;
  if (!reduit && rideau) {
    let dejaVu = false;
    try { dejaVu = sessionStorage.getItem("joudel-intro-v2") === "1"; } catch {}
    if (dejaVu || location.search.includes("nointro")) {
      rideau.remove();
    } else {
      joueIntro = true;
      try { sessionStorage.setItem("joudel-intro-v2", "1"); } catch {}
    }
  } else if (rideau) {
    rideau.remove();
  }

  if (joueIntro && rideau) {
    const debut = performance.now();
    const duree = 820;
    function animeCompteur(t) {
      const p = Math.min((t - debut) / duree, 1);
      const courbe = 1 - Math.pow(1 - p, 3);
      if (rideauChiffre) rideauChiffre.textContent = String(Math.round(courbe * 100)).padStart(2, "0");
      if (p < 1) {
        requestAnimationFrame(animeCompteur);
      } else {
        rideau.classList.add("ferme");
        setTimeout(revelerHero, 240);
        setTimeout(() => { if (rideau.isConnected) rideau.remove(); }, 1050);
      }
    }
    requestAnimationFrame(animeCompteur);
    setTimeout(() => {
      if (rideau.isConnected) {
        rideau.classList.add("ferme");
        revelerHero();
        setTimeout(() => { if (rideau.isConnected) rideau.remove(); }, 950);
      }
    }, 1700);
  } else if (!reduit) {
    requestAnimationFrame(() => setTimeout(revelerHero, 70));
  }

  /* ---------- 3. Menu mobile plein écran ---------- */
  const btnMenu = document.getElementById("bouton-menu");
  const menuMobile = document.getElementById("menu-mobile");

  function basculerMenu(ouvrir) {
    if (!btnMenu || !menuMobile) return;
    const etat = typeof ouvrir === "boolean" ? ouvrir : menuMobile.hidden;
    btnMenu.setAttribute("aria-expanded", String(etat));
    btnMenu.setAttribute("aria-label", etat ? "Fermer le menu" : "Ouvrir le menu");
    const lbl = btnMenu.querySelector(".bouton-menu-label");
    if (lbl) lbl.textContent = etat ? "Fermer" : "Menu";

    if (etat) {
      menuMobile.hidden = false;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => menuMobile.classList.add("ouvert"));
    } else {
      menuMobile.classList.remove("ouvert");
      document.body.style.overflow = "";
      setTimeout(() => {
        if (!menuMobile.classList.contains("ouvert")) menuMobile.hidden = true;
      }, 360);
    }
  }

  if (btnMenu && menuMobile) {
    btnMenu.addEventListener("click", () => basculerMenu());
    menuMobile.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => basculerMenu(false));
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menuMobile.hidden) basculerMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760 && !menuMobile.hidden) basculerMenu(false);
    });
  }

  /* ---------- 4. Teinte d'ambiance au survol de l'Herbier Sucré ---------- */
  if (sectionCreations) {
    const herbier = sectionCreations.querySelector(".herbier");
    cartes.forEach((carte) => {
      const teinte = carte.dataset.teinte;
      if (!teinte) return;
      const appliquer = () => sectionCreations.style.setProperty("--teinte-vitrine", teinte);
      carte.addEventListener("mouseenter", appliquer);
      carte.addEventListener("focus", appliquer);
    });
    if (herbier) {
      const reinitialiser = () => sectionCreations.style.removeProperty("--teinte-vitrine");
      herbier.addEventListener("mouseleave", reinitialiser);
      herbier.addEventListener("focusout", (e) => {
        if (!herbier.contains(e.relatedTarget)) reinitialiser();
      });
    }
  }

  /* ---------- 5. Fiche de dégustation plein écran + FLIP aller-retour ---------- */
  const dialog = document.getElementById("lightbox");
  const lightboxScene = dialog.querySelector(".lightbox-scene");
  const lightboxImageWrap = dialog.querySelector(".lightbox-image");
  const img = document.getElementById("lightbox-img");
  const nomEl = document.getElementById("lightbox-nom");
  const catEl = document.getElementById("lightbox-cat");
  const descEl = document.getElementById("lightbox-desc");
  const couchesEl = document.getElementById("lightbox-couches");
  const notesEl = document.getElementById("lightbox-notes");
  const conseilEl = document.getElementById("lightbox-conseil");
  const compteurEl = document.getElementById("lightbox-compteur");
  const fondNumEl = document.getElementById("lightbox-chiffre-fond");
  const detailsEl = dialog.querySelector(".lightbox-details");
  const fermerBtn = dialog.querySelector(".lightbox-fermer");
  const precBtn = dialog.querySelector(".lightbox-prec");
  const suivBtn = dialog.querySelector(".lightbox-suiv");
  const precNomEl = document.getElementById("lightbox-prec-nom");
  const suivNomEl = document.getElementById("lightbox-suiv-nom");

  let indexCourant = 0;
  let ouvertDepuisHero = false;

  function trouverPositionParCle(cle) {
    const pos = CREATIONS.findIndex((c) => c.cle === Number(cle));
    return pos >= 0 ? pos : 0;
  }

  function peuplerFiche(pos, fondu) {
    indexCourant = (pos + CREATIONS.length) % CREATIONS.length;
    const item = CREATIONS[indexCourant];
    const precItem = CREATIONS[(indexCourant - 1 + CREATIONS.length) % CREATIONS.length];
    const suivItem = CREATIONS[(indexCourant + 1) % CREATIONS.length];

    const poser = () => {
      dialog.style.setProperty("--dialog-teinte", item.teinte);
      dialog.style.setProperty("--dialog-accent", item.accent);
      dialog.dataset.cle = String(item.cle);
      dialog.dataset.forme = item.cle === 4 || item.cle === 6 ? "long" : "rond";
      img.src = item.webp;
      img.onerror = () => { img.onerror = null; img.src = item.jpg; };
      img.alt = item.alt;
      compteurEl.textContent = `${item.num} / 0${CREATIONS.length}`;
      fondNumEl.textContent = item.num;
      catEl.textContent = item.categorie;
      nomEl.textContent = item.nom;
      descEl.textContent = item.desc;
      conseilEl.textContent = item.conseil;
      precNomEl.textContent = precItem.nom;
      suivNomEl.textContent = suivItem.nom;

      couchesEl.innerHTML = "";
      item.couches.forEach((txt) => {
        const li = document.createElement("li");
        li.textContent = txt;
        couchesEl.appendChild(li);
      });

      notesEl.innerHTML = "";
      item.notes.forEach((n) => {
        const li = document.createElement("li");
        li.textContent = n;
        notesEl.appendChild(li);
      });

      img.classList.remove("change");
      detailsEl.classList.remove("change");
    };

    if (fondu && !reduit) {
      img.classList.add("change");
      detailsEl.classList.add("change");
      setTimeout(poser, 190);
    } else {
      poser();
    }
  }

  async function volerAller(sourceImg) {
    if (reduit || !sourceImg) {
      dialog.classList.remove("instant");
      return;
    }
    const a = sourceImg.getBoundingClientRect();
    if (!a.width) { dialog.classList.remove("instant"); return; }

    try { await img.decode(); } catch {}
    const b = img.getBoundingClientRect();
    if (!b.width || !b.height) { dialog.classList.remove("instant"); return; }

    const clone = document.createElement("img");
    clone.className = "vol";
    clone.src = sourceImg.currentSrc || sourceImg.src;
    clone.alt = "";
    clone.style.width = `${a.width}px`;
    clone.style.height = `${a.height}px`;
    clone.style.visibility = "hidden";
    dialog.appendChild(clone);

    const o = clone.getBoundingClientRect();
    const dx = a.left - o.left;
    const dy = a.top - o.top;
    clone.style.transform = `translate(${dx}px, ${dy}px)`;
    clone.style.visibility = "";

    img.style.opacity = "0";
    sourceImg.style.opacity = "0";

    const echelle = b.width / a.width;
    const anim = clone.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(1)` },
        { transform: `translate(${dx + (b.left - a.left)}px, ${dy + (b.top - a.top)}px) scale(${echelle})` },
      ],
      { duration: 480, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );

    const atterrit = () => {
      clone.remove();
      img.style.opacity = "";
      sourceImg.style.opacity = "";
      dialog.classList.remove("instant");
    };
    anim.addEventListener("finish", atterrit, { once: true });
    anim.addEventListener("cancel", atterrit, { once: true });
  }

  function fermerAvecRetour() {
    if (!dialog.open) return;
    if (reduit) { dialog.close(); return; }

    const item = CREATIONS[indexCourant];
    let cibleImg = null;
    if (ouvertDepuisHero && item.cle === 3 && pieceHero) {
      const hr = pieceHero.getBoundingClientRect();
      if (hr.bottom > 40 && hr.top < window.innerHeight - 40) {
        cibleImg = pieceHero.querySelector("img");
      }
    }
    if (!cibleImg) {
      const carteCible = document.querySelector(`.carte[data-index="${item.cle}"] img`);
      if (carteCible) {
        const cr = carteCible.getBoundingClientRect();
        if (cr.bottom > 20 && cr.top < window.innerHeight - 20) cibleImg = carteCible;
      }
    }

    if (!cibleImg) {
      dialog.close();
      return;
    }

    const depart = img.getBoundingClientRect();
    const arrivee = cibleImg.getBoundingClientRect();
    if (!depart.width || !arrivee.width) {
      dialog.close();
      return;
    }

    const clone = document.createElement("img");
    clone.className = "vol-retour";
    clone.src = img.currentSrc || img.src;
    clone.alt = "";
    clone.style.width = `${depart.width}px`;
    clone.style.height = `${depart.height}px`;
    clone.style.transform = `translate(${depart.left}px, ${depart.top}px) scale(1)`;
    document.body.appendChild(clone);

    cibleImg.style.opacity = "0";
    dialog.classList.add("instant");
    dialog.close();

    const echelle = arrivee.width / depart.width;
    const anim = clone.animate(
      [
        { transform: `translate(${depart.left}px, ${depart.top}px) scale(1)` },
        { transform: `translate(${arrivee.left}px, ${arrivee.top}px) scale(${echelle})` },
      ],
      { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );

    const termine = () => {
      clone.remove();
      cibleImg.style.opacity = "";
      dialog.classList.remove("instant");
    };
    anim.addEventListener("finish", termine, { once: true });
    anim.addEventListener("cancel", termine, { once: true });
  }

  function ouvrirCreation(cle, sourceImg, depuisHero) {
    ouvertDepuisHero = Boolean(depuisHero);
    const pos = trouverPositionParCle(cle);
    peuplerFiche(pos, false);
    if (!reduit) dialog.classList.add("instant");
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    volerAller(sourceImg);
  }

  cartes.forEach((carte) => {
    carte.addEventListener("click", () => {
      ouvrirCreation(carte.dataset.index, carte.querySelector("img"), false);
    });
  });

  document.querySelectorAll("[data-ouvrir]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ouvrirCreation(btn.dataset.ouvrir, btn.querySelector("img"), true);
    });
  });

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    fermerAvecRetour();
  });

  dialog.addEventListener("close", () => {
    img.style.opacity = "";
    if (lightboxImageWrap) lightboxImageWrap.style.transform = "";
    if (fondNumEl) fondNumEl.style.transform = "";
    dialog.classList.remove("instant");
    document.querySelectorAll(".carte img, .piece-hero img").forEach((el) => {
      if (!document.querySelector(".vol-retour")) el.style.opacity = "";
    });
  });

  fermerBtn.addEventListener("click", () => fermerAvecRetour());
  precBtn.addEventListener("click", () => peuplerFiche(indexCourant - 1, true));
  suivBtn.addEventListener("click", () => peuplerFiche(indexCourant + 1, true));

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); peuplerFiche(indexCourant - 1, true); }
    if (e.key === "ArrowRight") { e.preventDefault(); peuplerFiche(indexCourant + 1, true); }
  });

  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog || (e.clientX === 0 && e.clientY === 0)) return;
    const r = dialog.getBoundingClientRect();
    const dedans = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!dedans) fermerAvecRetour();
  });

  // Parallaxe douce à la souris dans la fiche dégustation
  if (pointeurFin && !reduit && lightboxScene && lightboxImageWrap && fondNumEl) {
    lightboxScene.addEventListener("mousemove", (e) => {
      const r = lightboxScene.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      lightboxImageWrap.style.transform = `translate3d(${(nx * 9).toFixed(1)}px, ${(ny * 9).toFixed(1)}px, 0)`;
      fondNumEl.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 14).toFixed(1)}px, 0)`;
    }, { passive: true });
    lightboxScene.addEventListener("mouseleave", () => {
      lightboxImageWrap.style.transform = "";
      fondNumEl.style.transform = "";
    });
  }

  // Swipe tactile dans la fiche dégustation
  let touchX = null;
  dialog.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const delta = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(delta) > 50) peuplerFiche(indexCourant + (delta < 0 ? 1 : -1), true);
  }, { passive: true });

  /* ---------- 6. Révélations au scroll + Horloge & ambiance lumineuse (#rythme) ---------- */
  const revelables = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!reduit && "IntersectionObserver" in window) {
    const ioReveal = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("vu");
            ioReveal.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revelables.forEach((el) => ioReveal.observe(el));
  } else {
    revelables.forEach((el) => el.classList.add("vu"));
  }

  const chapitres = Array.from(document.querySelectorAll(".chapitre"));
  const horlogeVal = document.getElementById("horloge-valeur");
  const horlogeEtape = document.getElementById("horloge-etape");
  const horlogeRemp = document.getElementById("horloge-remplissage");
  let heureActive = "04 h 30";

  if (chapitres.length && "IntersectionObserver" in window) {
    const ioRythme = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          chapitres.forEach((c) => c.classList.toggle("actif", c === el));
          const nouvelleHeure = el.dataset.heure || "";
          const nouvelleEtape = el.dataset.etape || "";
          const prog = parseFloat(el.dataset.progression || "0.25");

          if (sectionRythme && el.dataset.lueur) {
            sectionRythme.style.setProperty("--rythme-c", el.dataset.lueur);
          }
          if (sectionRythme && el.dataset.lueurY) {
            sectionRythme.style.setProperty("--rythme-y", el.dataset.lueurY);
          }
          if (horlogeRemp) horlogeRemp.style.transform = `scaleX(${prog})`;
          if (horlogeEtape) horlogeEtape.textContent = nouvelleEtape;
          if (horlogeVal && nouvelleHeure && nouvelleHeure !== heureActive) {
            heureActive = nouvelleHeure;
            if (reduit) {
              horlogeVal.textContent = nouvelleHeure;
            } else {
              horlogeVal.classList.add("bascule");
              setTimeout(() => {
                horlogeVal.textContent = nouvelleHeure;
                horlogeVal.classList.remove("bascule");
              }, 170);
            }
          }
        });
      },
      { rootMargin: "-36% 0px -46% 0px", threshold: 0 },
    );
    chapitres.forEach((c) => ioRythme.observe(c));
  }

  /* ---------- 7. Navigation active au scroll + Scroll inertiel fluide ---------- */
  const liensNav = Array.from(document.querySelectorAll(".nav a"));
  const sectionsNav = liensNav.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  if ("IntersectionObserver" in window) {
    const ioNav = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((en) => {
          if (en.isIntersecting) {
            liensNav.forEach((a) => a.classList.toggle("actif", a.getAttribute("href") === "#" + en.target.id));
          }
        });
      },
      { rootMargin: "-38% 0px -54% 0px" },
    );
    sectionsNav.forEach((s) => ioNav.observe(s));
  }

  function mesureEntete() {
    if (entete) racine.style.setProperty("--hauteur-entete", `${entete.offsetHeight}px`);
  }
  mesureEntete();
  window.addEventListener("resize", mesureEntete);

  // Moteur d'inertie molette ultra-léger (desktop pointeur fin uniquement, dort à l'arrêt)
  let scrollCible = window.scrollY;
  let scrollCourant = window.scrollY;
  let inertieActive = false;
  let estEnScrollProg = false;

  function demarrerInertie() {
    if (inertieActive || reduit) return;
    inertieActive = true;
    requestAnimationFrame(pasInertie);
  }

  function arreterInertie() {
    inertieActive = false;
    scrollCible = window.scrollY;
    scrollCourant = window.scrollY;
  }

  function pasInertie() {
    if (!inertieActive) return;
    const maxY = Math.max(0, racine.scrollHeight - window.innerHeight);
    scrollCible = Math.max(0, Math.min(scrollCible, maxY));
    scrollCourant += (scrollCible - scrollCourant) * 0.115;

    if (Math.abs(scrollCible - scrollCourant) < 0.45) {
      estEnScrollProg = true;
      window.scrollTo(0, scrollCible);
      estEnScrollProg = false;
      inertieActive = false;
      return;
    }
    estEnScrollProg = true;
    window.scrollTo(0, scrollCourant);
    estEnScrollProg = false;
    requestAnimationFrame(pasInertie);
  }

  if (pointeurFin && !reduit) {
    window.addEventListener(
      "wheel",
      (e) => {
        if (dialog.open || (menuMobile && !menuMobile.hidden) || e.ctrlKey) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        e.preventDefault();

        const unite = e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? window.innerHeight * 0.85 : 1;
        const delta = e.deltaY * unite * 0.92;
        if (!inertieActive) {
          scrollCourant = window.scrollY;
          scrollCible = window.scrollY;
        }
        const maxY = Math.max(0, racine.scrollHeight - window.innerHeight);
        scrollCible = Math.max(0, Math.min(scrollCible + delta, maxY));
        demarrerInertie();
      },
      { passive: false },
    );

    window.addEventListener("pointerdown", arreterInertie, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        arreterInertie();
      }
    });
  }

  document.addEventListener("click", (e) => {
    const lien = e.target.closest('a[href^="#"]');
    if (!lien) return;
    const hash = lien.getAttribute("href");
    if (!hash || hash === "#") return;
    const cible = document.querySelector(hash);
    if (!cible) return;
    e.preventDefault();
    const offset =
      hash === "#haut"
        ? 0
        : Math.max(0, cible.getBoundingClientRect().top + window.scrollY - (entete ? entete.offsetHeight : 76) - 12);

    if (pointeurFin && !reduit) {
      scrollCourant = window.scrollY;
      scrollCible = offset;
      demarrerInertie();
    } else {
      window.scrollTo({ top: offset, behavior: reduit ? "auto" : "smooth" });
    }
  });

  /* ---------- 8. Boucle scroll & parallaxe magnétique Hero ---------- */
  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
  const animRuban = piste && piste.getAnimations ? piste.getAnimations()[0] || null : null;

  let dernierY = window.scrollY;
  let vitesseRuban = 1;
  let dernierT = performance.now();
  let dernierScrollT = performance.now();
  let survolRuban = false;
  let boucleActive = false;

  // Parallaxe de profondeur à la souris sur le Hero
  let cibleMx = 0;
  let cibleMy = 0;
  let heroMx = 0;
  let heroMy = 0;

  if (pointeurFin && !reduit && hero) {
    hero.addEventListener("mousemove", (e) => {
      if (!pieceHero) return;
      const r = pieceHero.getBoundingClientRect();
      cibleMx = Math.max(-1, Math.min(1, ((e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.45))));
      cibleMy = Math.max(-1, Math.min(1, ((e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.45))));
      reveiller();
    }, { passive: true });
    hero.addEventListener("mouseleave", () => {
      cibleMx = 0;
      cibleMy = 0;
      reveiller();
    });
  }

  if (ruban) {
    ruban.addEventListener("mouseenter", () => { survolRuban = true; reveiller(); });
    ruban.addEventListener("mouseleave", () => { survolRuban = false; reveiller(); });
  }

  function majEnteteSombre() {
    if (!entete || !bandesSombres.length) return;
    const h = entete.offsetHeight * 0.55;
    const surSombre = bandesSombres.some((sec) => {
      const r = sec.getBoundingClientRect();
      return r.top <= h && r.bottom >= h;
    });
    entete.classList.toggle("sur-sombre", surSombre);
  }

  function peindre(avecEffets) {
    const y = window.scrollY;
    const maxY = racine.scrollHeight - window.innerHeight;
    if (barre) barre.style.transform = `scaleX(${(maxY > 0 ? Math.min(y / maxY, 1) : 0).toFixed(4)})`;
    if (entete && hero) entete.classList.toggle("compacte", y > 40);
    majEnteteSombre();
    if (y < 140) liensNav.forEach((a) => a.classList.remove("actif"));

    if (!avecEffets) return;

    if (orbiteHero && hero && y < hero.offsetHeight + 260) {
      const rot = (y * 0.042).toFixed(2);
      const ty = (y * 0.065 + heroMy * 10).toFixed(1);
      const tx = (heroMx * 11).toFixed(1);
      orbiteHero.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
    }
    if (sceauPorteur && hero && y < hero.offsetHeight + 260) {
      sceauPorteur.style.transform = `translate3d(${(-heroMx * 7).toFixed(1)}px, ${(-heroMy * 7).toFixed(1)}px, 0)`;
    }

    if (window.innerWidth > 980) {
      const vh = window.innerHeight;
      for (const el of parallaxItems) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) continue;
        const facteur = parseFloat(el.dataset.parallax || "0");
        const centre = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(centre * facteur).toFixed(1)}px, 0)`;
      }
    } else {
      for (const el of parallaxItems) {
        if (el.style.transform) el.style.transform = "";
      }
    }
  }

  function boucle(t) {
    const dt = Math.min((t - dernierT) / 1000, 0.1);
    dernierT = t;
    const y = window.scrollY;

    heroMx += (cibleMx - heroMx) * Math.min(dt * 6, 1);
    heroMy += (cibleMy - heroMy) * Math.min(dt * 6, 1);

    peindre(true);

    const v = Math.abs(y - dernierY) / Math.max(dt, 0.001);
    const cible = survolRuban ? 0 : 1 + Math.min(v / 1200, 2.5);
    vitesseRuban += (cible - vitesseRuban) * Math.min(dt * 4.5, 1);
    if (animRuban) animRuban.playbackRate = vitesseRuban < 0.02 ? 0 : vitesseRuban;
    dernierY = y;

    const heroCalme = Math.abs(cibleMx - heroMx) < 0.004 && Math.abs(cibleMy - heroMy) < 0.004;
    const auRepos = Math.abs(vitesseRuban - 1) < 0.01 && heroCalme && performance.now() - dernierScrollT > 220;
    const figeSurvol = survolRuban && vitesseRuban < 0.02 && heroCalme;
    if (auRepos || figeSurvol || document.visibilityState !== "visible") {
      boucleActive = false;
      if (animRuban && !survolRuban) animRuban.playbackRate = 1;
      return;
    }
    requestAnimationFrame(boucle);
  }

  function reveiller() {
    dernierScrollT = performance.now();
    if (boucleActive || reduit || document.visibilityState !== "visible") return;
    boucleActive = true;
    dernierT = performance.now();
    requestAnimationFrame(boucle);
  }

  window.addEventListener("scroll", () => {
    if (!estEnScrollProg && !inertieActive) {
      scrollCible = window.scrollY;
      scrollCourant = window.scrollY;
    }
    if (reduit) peindre(false);
    reveiller();
  }, { passive: true });
  window.addEventListener("resize", () => { peindre(!reduit); reveiller(); });
  document.addEventListener("visibilitychange", reveiller);
  peindre(!reduit);
  if (!reduit) reveiller();

  /* ---------- 9. Carrousel éditorial d'avis Google ---------- */
  const voixScene = document.getElementById("voix-scene");
  const voixTexte = document.getElementById("voix-texte");
  const voixMeta = document.getElementById("voix-meta");
  const voixCompteur = document.getElementById("voix-compteur");
  const voixPrec = document.getElementById("voix-prec");
  const voixSuiv = document.getElementById("voix-suiv");

  if (voixScene && voixTexte && voixMeta) {
    let idxAvis = 0;
    let pauseAvis = false;

    const afficherAvis = (nouvelIdx) => {
      idxAvis = (nouvelIdx + AVIS.length) % AVIS.length;
      const a = AVIS[idxAvis];
      const poser = () => {
        voixTexte.textContent = a.texte;
        voixMeta.textContent = a.meta;
        if (voixCompteur) voixCompteur.textContent = `0${idxAvis + 1} / 0${AVIS.length}`;
        voixScene.classList.remove("change");
      };
      if (reduit) {
        poser();
      } else {
        voixScene.classList.add("change");
        setTimeout(poser, 260);
      }
    };

    if (voixPrec) voixPrec.addEventListener("click", () => afficherAvis(idxAvis - 1));
    if (voixSuiv) voixSuiv.addEventListener("click", () => afficherAvis(idxAvis + 1));

    const blocVoix = voixScene.closest(".voix");
    if (blocVoix) {
      blocVoix.addEventListener("mouseenter", () => { pauseAvis = true; });
      blocVoix.addEventListener("mouseleave", () => { pauseAvis = false; });
      blocVoix.addEventListener("focusin", () => { pauseAvis = true; });
      blocVoix.addEventListener("focusout", () => { pauseAvis = false; });
    }

    if (!reduit) {
      setInterval(() => {
        if (!pauseAvis && document.visibilityState === "visible") afficherAvis(idxAvis + 1);
      }, 7600);
    }
  }

  /* ---------- 11. Boutons Copier en un clic ---------- */
  document.querySelectorAll("[data-copier]").forEach((btn) => {
    const labelInitial = btn.textContent.trim();
    btn.addEventListener("click", async () => {
      const valeur = btn.dataset.copier || "";
      try {
        await navigator.clipboard.writeText(valeur);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = valeur;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand("copy"); } catch {}
        tmp.remove();
      }
      btn.textContent = "Copié ✓";
      btn.classList.add("copie");
      setTimeout(() => {
        btn.textContent = labelInitial;
        btn.classList.remove("copie");
      }, 2200);
    });
  });

  /* ---------- 12. Boutons aimantés + Curseur adaptatif (rAF au repos = 0) ---------- */
  if (pointeurFin && !reduit) {
    document.querySelectorAll(".bouton, .note-lien, .bouton-haut").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerdown", () => { btn.style.transform = ""; });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });

    const curseur = document.querySelector(".curseur");
    const curseurTexte = curseur ? curseur.querySelector(".curseur-texte") : null;
    if (curseur) {
      let cx = -120;
      let cy = -120;
      let px = -120;
      let py = -120;
      let visible = false;
      let rafCurseur = 0;

      function animerCurseur() {
        px += (cx - px) * 0.19;
        py += (cy - py) * 0.19;
        curseur.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;

        if (Math.hypot(cx - px, cy - py) > 0.25 && visible) {
          rafCurseur = requestAnimationFrame(animerCurseur);
        } else {
          px = cx;
          py = cy;
          curseur.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
          rafCurseur = 0;
        }
      }

      window.addEventListener("mousemove", (e) => {
        cx = e.clientX;
        cy = e.clientY;

        if (!visible) {
          visible = true;
          px = cx;
          py = cy;
          if (!dialog.open) racine.classList.add("has-curseur");
        }
        if (!rafCurseur) rafCurseur = requestAnimationFrame(animerCurseur);

        if (dialog.open) return;

        const cible = e.target;
        const surSombre = Boolean(cible.closest(".bande-sombre, .menu-mobile, .entete.sur-sombre"));
        curseur.classList.toggle("sur-sombre", surSombre);

        const zoneLabel = cible.closest("[data-curseur]");
        if (zoneLabel) {
          if (curseurTexte) curseurTexte.textContent = zoneLabel.dataset.curseur;
          curseur.classList.add("etiquette");
          curseur.classList.remove("sur-lien");
        } else {
          curseur.classList.remove("etiquette");
          curseur.classList.toggle("sur-lien", Boolean(cible.closest("a, button")));
        }
      }, { passive: true });

      document.addEventListener("mouseleave", () => {
        visible = false;
        racine.classList.remove("has-curseur");
        curseur.style.transform = "translate3d(-120px, -120px, 0)";
        if (rafCurseur) { cancelAnimationFrame(rafCurseur); rafCurseur = 0; }
      });

      const obsDialog = new MutationObserver(() => {
        racine.classList.toggle("has-curseur", !dialog.open && visible);
        if (dialog.open) {
          curseur.classList.remove("etiquette", "sur-lien", "sur-sombre");
        }
      });
      obsDialog.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    }
  }

  /* ---------- 13. Ambiance sonore tactile (Web Audio API pure, opt-in) ---------- */
  const btnSon = document.getElementById("bouton-son");
  let audioCtx = null;
  let sonActif = false;

  function jouerSon(type) {
    if (!sonActif || reduit) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      if (type === "chime") {
        // Tintement feutré laiton/céramique (solfège doux)
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(659.25, now);
        osc.frequency.exponentialRampToValueAtTime(987.77, now + 0.045);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.022, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (type === "click") {
        // Touche tactile sèche et douce
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.032);
        gain.gain.setValueAtTime(0.028, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === "whoosh") {
        // Souffle papier à l'ouverture d'une fiche
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.12);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.024, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      }
    } catch {}
  }

  window.joudelSon = jouerSon;

  if (btnSon) {
    btnSon.addEventListener("click", () => {
      sonActif = !sonActif;
      btnSon.classList.toggle("actif", sonActif);
      btnSon.setAttribute("aria-pressed", String(sonActif));
      btnSon.setAttribute("aria-label", sonActif ? "Couper le retour sonore" : "Activer le retour sonore");
      if (sonActif) jouerSon("chime");
    });

    if (pointeurFin) {
      cartes.forEach((c) => c.addEventListener("mouseenter", () => jouerSon("chime")));
    }
    cartes.forEach((c) => c.addEventListener("click", () => jouerSon("whoosh")));
    document.querySelectorAll(".bouton, .carte-filtre, .voix-btn").forEach((b) => {
      b.addEventListener("click", () => jouerSon("click"));
    });
  }

  /* ---------- 14. Année dynamique ---------- */
  const annee = document.getElementById("annee");
  if (annee) annee.textContent = String(new Date().getFullYear());
})();
