/* ==========================================================================
   GROUPE NGF, Boutique
   Filtres, recherche, tri, panier persistant, commande WhatsApp.
   Dépend de products.js (CATEGORIES, PRODUCTS).
   ========================================================================== */

const WHATSAPP_NUMBER = "221785892986";
const CART_KEY = "ngf.cart.v1";

/* ---------- État --------------------------------------------------------- */
const state = {
  cat: "all",
  query: "",
  sort: "default",
  cart: loadCart(),
};

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    // On ne garde que les références encore au catalogue.
    return Object.fromEntries(
      Object.entries(raw).filter(
        ([ref, qty]) => PRODUCTS.some((p) => p.ref === ref) && qty > 0
      )
    );
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  } catch {
    /* stockage indisponible (navigation privée) : le panier reste en mémoire */
  }
}

/* ---------- Sélecteurs --------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const grid = $("#grid");
const countEl = $("#result-count");
const emptyEl = $("#empty");
const searchEl = $("#search");
const sortEl = $("#sort");

const drawer = $("#cart-drawer");
const scrim = $("#scrim");
const cartLines = $("#cart-lines");
const cartEmpty = $("#cart-empty");
const cartCount = $("#cart-count");
const cartFoot = $("#cart-foot");
const devisField = $("#devis-produits");

/* ---------- Catégorie dans l'URL (#securite, #pompes, …) ------------------ */
const CAT_SLUGS = {
  "pompes": "Pompes",
  "bacs-conteneurs": "Bacs & Conteneurs",
  "palettes": "Palettes",
  "cordages": "Cordages",
  "fils": "Fils & ficelles",
  "filets": "Filets",
  "cables": "Câbles",
  "manilles": "Manilles",
  "poulies": "Poulies & réas",
  "emerillons": "Émerillons",
  "maillons": "Maillons & margouillets",
  "cosses": "Cosses & ridoirs",
  "crochets": "Crochets & anneaux de senne",
  "anneaux": "Anneaux",
  "chaines": "Chaînes & connecteurs",
  "manchons": "Manchons & terminaisons",
  "levage": "Levage & manutention",
  "aquaculture": "Aquaculture",
  "flotteurs": "Flotteurs & bouées",
  "anodes": "Anodes",
  "cerclage": "Cerclage",
  "securite": "Sécurité",
};

const SHOP_SECTIONS = [
  ["entretien", "Produits d’entretien", ["Entretien"]],
  ["manutention", "Manutention", ["Bacs & Conteneurs", "Caisses-palettes", "Palettes", "Manutention", "Chambre froide"]],
  ["emballage", "Emballage", ["Cerclage", "Emballage"]],
  ["epi", "Équipements de protection (EPI)", ["Protection & vêtements de travail"]],
  ["securite-mer", "Sécurité en mer", ["Sécurité", "Sécurité & survie", "Signalisation maritime"]],
  ["materiel-levage", "Levage", ["Câbles", "Manilles", "Poulies & réas", "Émerillons", "Maillons & margouillets", "Cosses & ridoirs", "Anneaux", "Chaînes & connecteurs", "Manchons & terminaisons", "Levage & manutention", "Levage"]],
  ["amarres", "Cordages et amarres", ["Cordages"]],
  ["chaluts", "Chaluts et pêche", ["Fils & ficelles", "Filets", "Flotteurs & bouées", "Crochets & anneaux de senne"]],
  ["lubrifiants", "Lubrifiants", ["Lubrifiants"]],
  ["filtres-hifi", "Filtres et filtration", ["Filtres"]],
  ["quincaillerie-marine", "Quincaillerie marine et divers", ["Pompes", "Pièces de pompes", "Anodes", "Électronique de bord", "Moteurs Hidea", "Pièces moteur Hidea", "Robinetterie", "Quincaillerie marine"]],
];

const SECTION_LABELS = new Map(SHOP_SECTIONS.map(([id, label]) => [id, label]));
const SECTION_BY_CATEGORY = new Map(
  SHOP_SECTIONS.flatMap(([id, , categories]) => categories.map((cat) => [cat, id]))
);

const PRODUCT_SECTIONS = new Map([
  ["SEC-9FLO", "chaluts"],
  ["CAB-PLOMBE", "chaluts"],
  ["CAB-626", "chaluts"],
  ["CHN-CALIBREE", "amarres"],
  ["ACC-7ANO", "quincaillerie-marine"],
  ["DIV-TENDEUR", "quincaillerie-marine"],
  ["DIV-PROTECTION", "quincaillerie-marine"],
  ["MNT-DIVERS", "manutention"],
]);

function sectionOf(product) {
  return PRODUCT_SECTIONS.get(product.ref) || SECTION_BY_CATEGORY.get(product.cat) || "quincaillerie-marine";
}

const sectionSelect = $("#product-section");
const subcategorySelect = $("#product-subcategory");
const resetFilters = $("#reset-filters");
const epiBanner = $("#catalogue-epi-banner");
const sectionTitle = $("#shop-section-title");
const departments = $("#shop-departments");
const departmentGrids = $$("[data-department]", departments);
const productPage = $("#product-page");
const productRef = new URLSearchParams(location.search).get("produit");
const selectedProduct = PRODUCTS.find((product) => product.ref === productRef);

function productLink(product) {
  return `?produit=${encodeURIComponent(product.ref)}`;
}

function departmentTarget(slug) {
  const department = slug.replace(/^produits-/, "");
  if (!SECTION_LABELS.has(department)) return null;
  return document.getElementById(slug === department ? `${department}-title` : slug);
}

function applyHash(event) {
  if (event) state.query = searchEl.value = "";
  const slug = location.hash.slice(1);
  const oldCategory = CAT_SLUGS[slug];
  const department = departmentTarget(slug) || (slug === "rayons" ? $("#departments-title") : null);
  const section = department ? null : SECTION_BY_CATEGORY.get(oldCategory);
  selectCategory(section || "all", {
    fromHash: true,
    subcategory: section && oldCategory ? oldCategory : "all",
  });
  if (department) {
    department.scrollIntoView({ block: "start" });
    if (event) department.focus({ preventScroll: true });
  } else if (slug) {
    $(".shop-tools").scrollIntoView({ block: "start" });
    if (event) sectionTitle.focus({ preventScroll: true });
  } else if (event) {
    $("#departments-title").focus();
  }
}

function selectCategory(section, { fromHash = false, subcategory = "all" } = {}) {
  state.cat = section;
  sectionSelect.value = section;
  const counts = new Map();
  PRODUCTS.filter((product) => sectionOf(product) === section).forEach(({ cat }) => {
    counts.set(cat, (counts.get(cat) || 0) + 1);
  });
  subcategorySelect.replaceChildren(new Option("Toutes les sous-catégories", "all"));
  [...counts].sort(([a], [b]) => a.localeCompare(b, "fr")).forEach(([cat, count]) => {
    subcategorySelect.add(new Option(`${cat} (${count})`, cat));
  });
  subcategorySelect.value = counts.has(subcategory) ? subcategory : "all";
  subcategorySelect.closest(".catalogue-subcategory").hidden = counts.size < 2;
  if (!fromHash) {
    const url = new URL(location.href);
    url.hash = section === "all" ? "tous-produits" : section;
    try {
      history.replaceState(null, "", url);
    } catch {
      /* Le filtre reste disponible en aperçu local. */
    }
  }
  render();
}

function buildFilters() {
  const counts = new Map();
  PRODUCTS.forEach((product) => {
    const section = sectionOf(product);
    counts.set(section, (counts.get(section) || 0) + 1);
  });
  sectionSelect.add(new Option(`Toutes les familles (${PRODUCTS.length})`, "all"));
  SHOP_SECTIONS.forEach(([id, label]) => {
    sectionSelect.add(new Option(`${label} (${counts.get(id) || 0})`, id));
  });
  sectionSelect.addEventListener("change", () => selectCategory(sectionSelect.value));
  subcategorySelect.addEventListener("change", render);
  resetFilters.addEventListener("click", () => {
    state.query = searchEl.value = "";
    state.sort = sortEl.value = "default";
    selectCategory("all");
    searchEl.focus();
  });
}

/* ---------- Familles -----------------------------------------------------
   Une famille = les modèles d'une même catégorie qui partagent la même photo.
   Plutôt que d'aligner dix vignettes identiques, on n'en montre qu'une : on
   ouvre la famille pour choisir son modèle sur ses caractéristiques.
   Le critère est la photo elle-même : dès qu'un modèle reçoit sa propre photo,
   il quitte la famille automatiquement, sans rien changer ici.              */

/* « Manille lyre galvanisée », « Manille droite inox » → « lyre galvanisée »,
   « droite inox ». On retire le mot commun à tous pour que la liste des
   variantes se lise sans répéter le nom de la famille à chaque ligne. */
function sansPrefixeCommun(noms) {
  if (noms.length < 2) return noms;
  const mots = noms.map((n) => n.split(" "));
  let k = 0;
  while (mots[0][k] && mots.every((m) => m[k] === mots[0][k]) && k < mots[0].length - 1) k++;
  if (!k) return noms;
  return mots.map((m) => {
    const s = m.slice(k).join(" ");
    return s.charAt(0).toLowerCase() + s.slice(1);
  });
}

/* Regroupe une liste de produits : renvoie des entrées
   { type:"produit", p } ou { type:"famille", cat, img, items }. */
function grouper(list) {
  const familles = new Map();
  const sortie = [];
  for (const p of list) {
    if (!p.img) {                       // « Photo à venir » : rien à regrouper
      sortie.push({ type: "produit", p });
      continue;
    }
    const cle = `${p.cat}|${p.img}`;
    if (!familles.has(cle)) {
      const f = { type: "famille", cat: p.cat, img: p.img, items: [] };
      familles.set(cle, f);
      sortie.push(f);
    }
    familles.get(cle).items.push(p);
  }
  // Une « famille » d'un seul modèle n'en est pas une : on la remet à plat.
  return sortie.map((e) =>
    e.type === "famille" && e.items.length === 1 ? { type: "produit", p: e.items[0] } : e
  );
}

/* Fourchette de prix d'une famille tarifée (les moteurs) : « de X à Y FCFA ». */
function fourchette(items) {
  const prix = items.map((p) => p.price).filter(Boolean);
  if (prix.length !== items.length || !prix.length) return null;
  const n = (s) => parseInt(String(s).replace(/\s/g, ""), 10);
  const tri = [...prix].sort((a, b) => n(a) - n(b));
  return tri[0] === tri[tri.length - 1] ? tri[0] : `${tri[0]} à ${tri[tri.length - 1]}`;
}

/* Normalise pour la recherche : minuscules + accents retirés, pour que « emerillon »
   trouve « émerillon » et l'inverse. */
function norm(s) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* ---------- Rendu du catalogue ------------------------------------------- */
function visibleProducts() {
  // Recherche par MOTS : « gilet sauvetage » doit trouver « Gilet de Sauvetage »
  // (les mots n'ont pas besoin d'être adjacents). Chaque mot saisi doit apparaître
  // quelque part dans le nom, la description, la référence ou la catégorie.
  const mots = norm(state.query).split(/\s+/).filter(Boolean);
  let list = PRODUCTS.filter((p) => {
    const section = sectionOf(p);
    if (state.cat !== "all" && section !== state.cat) return false;
    if (subcategorySelect.value !== "all" && p.cat !== subcategorySelect.value) return false;
    if (!mots.length) return true;
    const sectionName = SECTION_LABELS.get(section);
    const foin = norm(`${p.name} ${p.desc} ${p.ref} ${p.cat} ${sectionName}`);
    return mots.every((m) => foin.includes(m));
  });

  if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  else if (state.sort === "ref") list.sort((a, b) => a.ref.localeCompare(b.ref, "fr", { numeric: true }));
  else if (mots.length) {
    const query = mots.join(" ");
    const score = (product) => {
      const name = norm(product.name);
      if (norm(product.ref) === query || name === query) return 0;
      if (name.startsWith(query)) return 1;
      if (mots.every((word) => name.includes(word))) return 2;
      return 3;
    };
    list.sort((a, b) => score(a) - score(b));
  }

  return list;
}

/* Visuel produit : photo si disponible, sinon tuile de catégorie (les gammes
   techniques n'ont pas toutes une photo, on évite l'image cassée). */
function productMedia(p) {
  if (p.img) {
    return `<img src="../assets/img/products/${escapeAttr(p.img)}" alt="${escapeAttr(p.name)}" loading="lazy" width="400" height="300">`;
  }
  return `<div class="pcard__ph" role="img" aria-label="${escapeAttr(p.name)} (photo à venir)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.6"/></svg>
      <span>Photo à venir</span>
    </div>`;
}

/* Les moteurs sont sur un domaine différent (ngf-groupe.com) que la boutique
   (shop.ngf-groupe.com) : on résout la fiche en absolu en prod, en relatif en local. */
function mainSiteURL(page) {
  const onProd = location.hostname.indexOf("ngf-groupe.com") !== -1;
  return (onProd ? "https://ngf-groupe.com/" : "../") + page;
}

function documentationLink(product, className) {
  if (!product.fiche) return "";
  const href = product.fiche.startsWith("https://") ? product.fiche : mainSiteURL(product.fiche);
  return `<a class="${className}" href="${escapeAttr(href)}">${escapeHtml(product.ficheLabel || "Fiche technique")}</a>`;
}

function productPresentation(product, expanded = false) {
  const supplierSource = product.fiche?.startsWith("https://www.naberan.com/");
  const documentation = documentationLink(product, "pcard__fiche");
  if (!supplierSource && !expanded) {
    return {
      description: escapeHtml(product.desc),
      details: "",
      documentation,
    };
  }

  const parts = product.desc.split(/(?<=\.)\s+(?=(?:Tailles? |SWL |\d+ références?,))/);
  const description = escapeHtml(parts.shift());
  const specs = parts.length
    ? `<ul>${parts.map((part) => `<li>${escapeHtml(part.replace(/^SWL /, "Charge utile (SWL) "))}</li>`).join("")}</ul>`
    : "";
  if (expanded) {
    return {
      description,
      details: specs ? `<section class="product-specs"><h2>Caractéristiques</h2>${specs}</section>` : "",
      documentation,
    };
  }
  return {
    description,
    details: `<details class="product-details">
      <summary>${specs ? "Caractéristiques et documentation" : "Documentation fabricant"}</summary>
      ${specs}
      ${documentation}
    </details>`,
    documentation: "",
  };
}

function showProductPage(product) {
  $$(".shop-hero, .shop-tools, .shop-body, #shop-departments").forEach((section) => { section.hidden = true; });
  productPage.hidden = false;
  $$('.site-footer a[href^="#"]').forEach((link) => { link.href = `./${link.getAttribute("href")}`; });

  if (!product) {
    document.title = "Produit introuvable · Groupe NGF";
    productPage.innerHTML = `<h1>Produit introuvable</h1>
      <p>Cette référence ne figure pas dans la boutique.</p>
      <a class="btn btn--azure" href="./#rayons">Retrouver les rayons</a>`;
    return;
  }

  const department = sectionOf(product);
  const presentation = productPresentation(product, true);
  const source = (filename) => `../assets/img/products/${encodeURIComponent(filename)}`;
  const extraPhotos = (PRODUCT_PHOTOS[product.ref] || []).filter(([filename]) => filename !== product.img);
  const images = product.img ? [[product.img, "Vue principale"], ...extraPhotos] : extraPhotos;
  const gallery = images.length ? `
    <figure class="product-gallery__figure">
      <a href="${source(images[0][0])}" target="_blank" rel="noopener" aria-label="Agrandir la photo">
        <img src="${source(images[0][0])}" alt="${escapeAttr(product.name)}" width="640" height="480">
      </a>
      <figcaption class="product-gallery__caption" aria-live="polite">${escapeHtml(images[0][1])}</figcaption>
    </figure>
    ${images.length > 1 ? `<ul class="product-gallery__thumbs" aria-label="Photos du produit">
      ${images.map(([filename, label], index) => `<li><button type="button" data-product-photo="${index}" aria-pressed="${index === 0}">
        <img src="${source(filename)}" alt="" width="68" height="56" loading="lazy"><span>${escapeHtml(label)}</span>
      </button></li>`).join("")}
    </ul>` : ""}` : productMedia(product);

  document.title = `${product.name} · Boutique Groupe NGF`;
  $('meta[name="description"]')?.setAttribute("content", product.desc);
  productPage.innerHTML = `
    <nav class="crumb product-page__crumb" aria-label="Fil d’Ariane">
      <a href="./#rayons">Boutique</a><span aria-hidden="true">/</span>
      <a href="./#produits-${escapeAttr(department)}">${escapeHtml(SECTION_LABELS.get(department))}</a>
    </nav>
    <header class="product-page__head">
      <p class="product-page__reference"><span>${escapeHtml(product.cat)}</span><span>Réf. ${escapeHtml(product.ref)}</span></p>
      <h1>${escapeHtml(product.name)}</h1>
    </header>
    <div class="product-page__layout">
      <div class="product-gallery">${gallery}</div>
      <div class="product-page__info">
        <h2>Descriptif</h2>
        <p class="product-page__description">${presentation.description}</p>
        ${presentation.details}
        ${presentation.documentation ? `<p class="product-page__source">${presentation.documentation}</p>` : ""}
        <div class="product-page__action">
          ${product.price
            ? `<p class="pcard__price">${escapeHtml(product.price)} <span>FCFA</span></p>
               <button class="btn btn--azure" type="button" data-commander="${escapeAttr(JSON.stringify({ name: product.name.replace(/^Moteur\s+/i, ""), price: product.price }))}">Commander</button>`
            : `<button class="btn btn--azure js-add" type="button" data-ref="${escapeAttr(product.ref)}">Ajouter à ma demande</button>`}
        </div>
      </div>
    </div>`;

  const thumbnails = $(".product-gallery__thumbs", productPage);
  thumbnails?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-photo]");
    if (!button) return;
    const [filename, label] = images[Number(button.dataset.productPhoto)];
    $("[aria-pressed='true']", thumbnails)?.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    const figure = $(".product-gallery__figure", productPage);
    $("img", figure).src = source(filename);
    $("img", figure).alt = `${product.name} · ${label}`;
    $("a", figure).href = source(filename);
    $("figcaption", figure).textContent = label;
  });
}

function card(p) {
  const inCart = state.cart[p.ref] || 0;
  const presentation = productPresentation(p);

  /* Produit tarifé (moteurs) : prix affiché + bouton Commander (choix WhatsApp/e-mail). */
  let foot;
  if (p.price) {
    const cmd = escapeAttr(JSON.stringify({ name: p.name.replace(/^Moteur\s+/i, ""), price: p.price }));
    foot = `
      <div class="pcard__price">${escapeHtml(p.price)} <span>FCFA</span></div>
      <div class="pcard__foot pcard__foot--order">
        <button class="btn btn--azure btn--sm" type="button" data-commander="${cmd}">Commander</button>
        ${presentation.documentation}
      </div>`;
  } else {
    foot = `
      <div class="pcard__foot">
        <button class="btn btn--azure btn--sm js-add" type="button" data-ref="${escapeAttr(p.ref)}">
          ${inCart ? `Dans ma demande (${inCart})` : "Ajouter à ma demande"}
        </button>
        ${presentation.documentation}
      </div>`;
  }

  return `
  <article class="pcard" data-ref="${escapeAttr(p.ref)}">
    <a class="pcard__media" href="${productLink(p)}" aria-label="Voir la fiche de ${escapeAttr(p.name)}">
      ${productMedia(p)}
      ${p.flag ? `<span class="pcard__flag">${escapeHtml(p.flag)}</span>` : ""}
    </a>
    <div class="pcard__body">
      <span class="mono pcard__cat">${escapeHtml(p.cat)} · ${escapeHtml(p.ref)}</span>
      <h3 class="pcard__name"><a href="${productLink(p)}">${escapeHtml(p.name)}</a></h3>
      <p class="pcard__desc">${presentation.description}</p>
      ${presentation.details}
      ${foot}
    </div>
  </article>`;
}

const FAMILY_USAGE = {
  "Bacs & Conteneurs": "Bacs et conteneurs pour trier, stocker et transporter les produits.",
  "Caisses-palettes": "Caisses-palettes pour le stockage et la manutention en vrac.",
  "Palettes": "Supports de manutention pour déplacer, stocker ou gerber les charges.",
  "Câbles": "Câbles pour équiper les engins de pêche, les treuils et les gréements.",
  "Cordages": "Cordes et tresses pour l’amarrage, le gréement et les opérations de pêche.",
  "Filets": "Nappes et filets de pêche à comparer par matière et par maillage.",
  "Flotteurs & bouées": "Flottaison des engins de pêche et repérage en surface.",
  "Manilles": "Pièces de liaison pour raccorder câbles, chaînes et accessoires de gréement.",
  "Poulies & réas": "Accessoires de renvoi et de guidage pour les câbles et les cordages.",
  "Émerillons": "Liaisons tournantes pour limiter le vrillage d’une ligne ou d’un câble.",
  "Cosses & ridoirs": "Cosses pour protéger les boucles et ridoirs pour régler la tension.",
  "Crochets & anneaux de senne": "Accessoires pour le montage et la manœuvre des sennes.",
  "Anneaux": "Anneaux de liaison pour monter ou raccorder les éléments d’un gréement.",
  "Chaînes & connecteurs": "Chaînes et pièces de jonction pour le mouillage et la manutention.",
  "Manchons & terminaisons": "Accessoires pour assembler ou terminer un câble selon sa section.",
  "Anodes": "Protection des coques et des pièces métalliques contre la corrosion.",
};

/* Carte de famille : une seule vignette pour N modèles qui partagent la photo. */
function familyCard(f) {
  const n = f.items.length;
  const variantes = sansPrefixeCommun(f.items.map((p) => p.name));
  const apercu = variantes.slice(0, 3).join(", ");
  const reste = n - Math.min(3, n);
  const dansDemande = f.items.reduce((s, p) => s + (state.cart[p.ref] || 0), 0);
  const prix = fourchette(f.items);

  return `
  <article class="pcard pcard--fam" data-fam="${escapeAttr(f.cat + "|" + f.img)}">
    <div class="pcard__media">
      <img src="../assets/img/products/${escapeAttr(f.img)}" alt="${escapeAttr(f.cat)}" loading="lazy" width="400" height="300">
      <span class="pcard__flag pcard__flag--fam">${n} modèles</span>
    </div>
    <div class="pcard__body">
      <h3 class="pcard__name">${escapeHtml(f.cat)}</h3>
      ${FAMILY_USAGE[f.cat] ? `<p class="pcard__desc">${escapeHtml(FAMILY_USAGE[f.cat])}</p>` : ""}
      <p class="pcard__models">${escapeHtml(apercu)}${reste > 0 ? ` et ${reste} autre${reste > 1 ? "s" : ""}` : ""}.</p>
      ${prix ? `<div class="pcard__price pcard__price--fam">de ${escapeHtml(prix)} <span>FCFA</span></div>` : ""}
      <div class="pcard__foot">
        <button class="btn btn--azure btn--sm js-fam" type="button" data-fam="${escapeAttr(f.cat + "|" + f.img)}">
          Choisir un modèle
        </button>
        ${dansDemande ? `<span class="pcard__inlist">${dansDemande} dans ma demande</span>` : ""}
      </div>
    </div>
  </article>`;
}

const SECTION_PHOTOS = {
  "entretien": [
    [
      "ngf-hydromar-seau.jpg",
      "Hydromar en seau"
    ],
    [
      "ngf-hydromar-bidon.jpg",
      "Hydromar en bidon"
    ],
    [
      "ngf-hydromar-sacs.jpg",
      "Hydromar en sacs"
    ],
    [
      "ngf-ferronet-bouteille.jpg",
      "Ferronet en bouteille"
    ]
  ],
  "manutention": [
    [
      "ngf-bac-vert-angle.jpg",
      "Bac de manutention vert"
    ],
    [
      "ngf-bacs-verts-gerbes.jpg",
      "Bacs gerbés"
    ],
    [
      "ngf-palette-verte-ajouree.jpg",
      "Palette ajourée"
    ],
    [
      "ngf-palette-bleue-pleine.jpg",
      "Palette à plateau plein"
    ],
    [
      "ngf-bac-isotherme-vert.jpg",
      "Conteneur isotherme"
    ],
    [
      "ngf-caisse-palette-sur-semelle.jpg",
      "Caisse-palette sur semelle"
    ]
  ],
  "emballage": [
    [
      "ngf-imprimante-professionnelle.jpg",
      "Imprimante professionnelle en service"
    ],
    [
      "ngf-ruban-transparent.jpg",
      "Ruban adhésif transparent"
    ],
    [
      "ngf-film-etirable-palette.jpg",
      "Film étirable pour palettisation"
    ],
    [
      "ngf-rouleaux-feuillard.jpg",
      "Rouleaux de feuillard"
    ]
  ],
  "epi": [
    [
      "ngf-lunettes-masque.jpg",
      "Lunettes de protection"
    ],
    [
      "ngf-assortiment-epi.jpg",
      "Équipements de protection individuelle"
    ],
    [
      "ngf-gants-rouges.jpg",
      "Gants de protection rouges"
    ],
    [
      "ngf-gants-jaunes.jpg",
      "Gants de protection jaunes"
    ],
    [
      "ngf-sabots-noir-blanc.jpg",
      "Sabots noirs et blancs"
    ],
    [
      "ngf-combinaison-bleue.jpg",
      "Combinaison de travail"
    ],
    [
      "ngf-tablier-vert.jpg",
      "Tablier de protection vert"
    ]
  ],
  "securite-mer": [
    [
      "ngf-gilet-flottabilite-orange.jpg",
      "Gilet de sauvetage orange"
    ],
    [
      "ngf-gilet-gonflable-jaune.jpg",
      "Gilet gonflable jaune"
    ],
    [
      "ngf-gilet-gonflable-orange.jpg",
      "Gilet gonflable orange"
    ],
    [
      "ngf-gilet-boucles.jpg",
      "Gilet de sauvetage à boucles"
    ],
    [
      "ngf-gilet-reflechissant.jpg",
      "Gilet avec bandes réfléchissantes"
    ],
    [
      "ngf-sac-signaux-marins.jpg",
      "Sac de signaux marins"
    ]
  ],
  "materiel-levage": [
    [
      "ngf-cosse-coeur-levage.jpg",
      "Cosse-cœur"
    ],
    [
      "ngf-cosses-renforcees.jpg",
      "Cosses renforcées"
    ],
    [
      "ngf-emerillon-chape.jpg",
      "Émerillon à chape"
    ],
    [
      "ngf-emerillon-jaune.jpg",
      "Émerillon jaune"
    ],
    [
      "ngf-crochets-tournants.jpg",
      "Crochets tournants"
    ],
    [
      "ngf-maillon-rapide-ovale.jpg",
      "Maillon rapide ovale"
    ],
    [
      "ngf-maillon-rapide-triangulaire.jpg",
      "Maillon rapide triangulaire"
    ],
    [
      "ngf-elingue-acier-boucle.jpg",
      "Élingue en câble avec boucle"
    ],
    [
      "ngf-cable-structure.jpg",
      "Construction d’un câble"
    ],
    [
      "ngf-chaines-atelier.jpg",
      "Chaînes de gros diamètre"
    ]
  ],
  "amarres": [
    [
      "ngf-aussiere-tressee.jpg",
      "Aussière tressée"
    ],
    [
      "ngf-aussiere-mixte.jpg",
      "Aussière mixte"
    ],
    [
      "ngf-aussiere-toronnee.jpg",
      "Aussière toronnée"
    ],
    [
      "ngf-couronne-cordage.jpg",
      "Cordage en couronne"
    ]
  ],
  "chaluts": [
    [
      "ngf-filet-montage-naberan.jpg",
      "Montage d’un filet Naberan"
    ],
    [
      "ngf-filet-flotteurs.jpg",
      "Filet équipé de flotteurs"
    ],
    [
      "ngf-chalut-en-mer.jpg",
      "Chalut en mer"
    ],
    [
      "ngf-filet-flotteurs-blancs.jpg",
      "Filet avec flotteurs blancs"
    ],
    [
      "ngf-filets-couleurs.jpg",
      "Filets et fils de plusieurs couleurs"
    ],
    [
      "ngf-ramendage-filet.jpg",
      "Ramendage d’un filet"
    ],
    [
      "ngf-maille-chalut.jpg",
      "Détail du maillage"
    ],
    [
      "ngf-nappe-filet-naberan.jpg",
      "Nappe de filet vert"
    ],
    [
      "ngf-maille-filet-jaune.jpg",
      "Mailles d’un filet jaune"
    ],
    [
      "ngf-filet-vert-installe.jpg",
      "Filet vert déployé"
    ]
  ],
  "lubrifiants": [
    [
      "ngf-hafa-gamme-engins.jpg",
      "Lubrifiants pour engins"
    ],
    [
      "ngf-hafa-seaway-gamme.jpg",
      "Gamme nautique HAFA Seaway"
    ]
  ],
  "filtres-hifi": [
    [
      "ngf-hifi-cartouches-longues.jpg",
      "Cartouches HIFI FILTER"
    ],
    [
      "ngf-hifi-cartouches-joints.jpg",
      "Cartouches et joints HIFI FILTER"
    ],
    [
      "ngf-hifi-filtration-assortiment.jpg",
      "Assortiment de filtres HIFI"
    ]
  ],
  "quincaillerie-marine": [
    [
      "ngf-raccords-filetes.jpg",
      "Assortiment de raccords filetés"
    ],
    [
      "ngf-pompe-atelier.jpg",
      "Pompe en atelier"
    ],
    [
      "ngf-vannes-parc.jpg",
      "Vannes à brides"
    ],
    [
      "ngf-manometres-pression.jpg",
      "Manomètres"
    ],
    [
      "ngf-quincaillerie-assortiment.jpg",
      "Raccords et accessoires"
    ]
  ]
};

function productCards(products, searching = false) {
  if (searching) return products.map(card).join("");
  return grouper(products).map((entry) => entry.type === "famille" ? familyCard(entry) : card(entry.p)).join("");
}

function sectionPhotos(details, photos) {
  details.hidden = !photos?.length;
  details.innerHTML = details.hidden ? "" : `<summary>Découvrir le rayon en photos</summary>
    <div class="section-photos__grid">${photos.map(([src, label]) => {
      const url = `../assets/img/products/${escapeAttr(src)}`;
      return `<figure><a href="${url}" target="_blank" rel="noopener" aria-label="Agrandir — ${escapeAttr(label)}"><img src="${url}" alt="" loading="lazy" decoding="async" width="400" height="300"></a><figcaption>${escapeHtml(label)}</figcaption></figure>`;
    }).join("")}</div>`;
}

function render() {
  if (productRef !== null) {
    const add = $(".js-add", productPage);
    if (add) {
      const quantity = state.cart[selectedProduct.ref] || 0;
      add.textContent = quantity ? `Dans ma demande (${quantity})` : "Ajouter à ma demande";
    }
    return;
  }
  const slug = location.hash.slice(1);
  const overview = (!slug || slug === "rayons" || departmentTarget(slug)) &&
    state.cat === "all" && !state.query.trim();
  departments.hidden = !overview;
  $("#shop-back").hidden = overview;
  $(".shop-tools").classList.toggle("shop-tools--overview", overview);
  $(".shop-body").hidden = overview;
  if (overview) {
    const productsByDepartment = new Map(SHOP_SECTIONS.map(([id]) => [id, []]));
    for (const product of PRODUCTS) productsByDepartment.get(sectionOf(product)).push(product);
    for (const departmentGrid of departmentGrids) {
      departmentGrid.innerHTML = productCards(productsByDepartment.get(departmentGrid.dataset.department));
    }
    grid.replaceChildren();
    if (famOuverte) renderFamille(famOuverte);
    return;
  }

  for (const departmentGrid of departmentGrids) departmentGrid.replaceChildren();
  sectionTitle.textContent = SECTION_LABELS.get(state.cat) || (state.query.trim() ? "Résultats de recherche" : "Tous les produits");
  const list = visibleProducts();
  const photos = !state.query.trim() && subcategorySelect.value === "all"
    ? SECTION_PHOTOS[state.cat] : undefined;
  sectionPhotos($("#section-photos"), photos);
  grid.innerHTML = productCards(list, Boolean(state.query.trim()));

  countEl.textContent = list.length
    ? `${list.length} produit${list.length > 1 ? "s" : ""}`
    : "Aucun produit";
  if (epiBanner) epiBanner.hidden = state.cat !== "epi" || !list.length;
  resetFilters.hidden = !state.query && state.cat === "all" && state.sort === "default";
  emptyEl.hidden = list.length > 0;
  grid.hidden = list.length === 0;

  if (famOuverte) renderFamille(famOuverte);
}

/* ---------- Modale famille -----------------------------------------------
   Ouvre la liste des modèles d'une famille : c'est là qu'on choisit, et là que
   les specs constructeur (tailles, SWL, séries de références) départagent des
   modèles qui partagent la même photo.                                      */
let famOverlay = null;
let famOuverte = null;
let famLastFocus = null;

function buildFamOverlay() {
  famOverlay = document.createElement("div");
  famOverlay.className = "fam-overlay";
  famOverlay.setAttribute("role", "dialog");
  famOverlay.setAttribute("aria-modal", "true");
  famOverlay.setAttribute("aria-labelledby", "fam-titre");
  famOverlay.innerHTML = `
    <div class="fam-modal">
      <div class="fam-modal__head">
        <div>
          <span class="fam-modal__kicker" data-fam-cat></span>
          <h3 id="fam-titre" data-fam-titre></h3>
        </div>
        <button type="button" class="fam-modal__close" aria-label="Fermer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <ul class="fam-list" data-fam-list></ul>
    </div>`;
  document.body.appendChild(famOverlay);

  famOverlay.addEventListener("click", (e) => {
    if (e.target === famOverlay || e.target.closest(".fam-modal__close")) closeFamille();
    const add = e.target.closest(".js-add");
    if (add) addToCart(add.dataset.ref);
  });
}

function familleParCle(cle) {
  const [cat, img] = cle.split("|");
  const items = PRODUCTS.filter((p) => p.cat === cat && p.img === img);
  return items.length ? { type: "famille", cat, img, items } : null;
}

function renderFamille(cle) {
  const f = familleParCle(cle);
  if (!f) return closeFamille();
  const variantes = sansPrefixeCommun(f.items.map((p) => p.name));

  $("[data-fam-cat]", famOverlay).textContent = `${f.items.length} modèles`;
  $("[data-fam-titre]", famOverlay).textContent = f.cat;
  $("[data-fam-list]", famOverlay).innerHTML = f.items
    .map((p) => {
      const q = state.cart[p.ref] || 0;
      const presentation = productPresentation(p);
      // Modèle tarifé (moteurs) : on garde son prix, son bouton Commander et sa
      // fiche technique, comme sur la carte individuelle.
      let action;
      if (p.price) {
        const cmd = escapeAttr(JSON.stringify({ name: p.name.replace(/^Moteur\s+/i, ""), price: p.price }));
        action = `
          <div class="fam-item__buy">
            <div class="fam-item__price">${escapeHtml(p.price)} <span>FCFA</span></div>
            <button class="btn btn--azure btn--sm" type="button" data-commander="${cmd}">Commander</button>
            ${presentation.documentation}
          </div>`;
      } else {
        action = `
          <div class="fam-item__buy">
            <button class="btn btn--azure btn--sm js-add" type="button" data-ref="${escapeAttr(p.ref)}">
              ${q ? `Dans ma demande (${q})` : "Ajouter à ma demande"}
            </button>
            ${presentation.documentation}
          </div>`;
      }
      return `
      <li class="fam-item${q ? " is-in" : ""}">
        <div class="fam-item__id">
          <strong><a href="${productLink(p)}">${escapeHtml(p.name)}</a></strong>
          <span class="mono">${escapeHtml(p.ref)}</span>
        </div>
        <div class="fam-item__desc">
          <p>${presentation.description}</p>
          ${presentation.details}
        </div>
        ${action}
      </li>`;
    })
    .join("");
}

function openFamille(cle) {
  if (!famOverlay) buildFamOverlay();
  famLastFocus = document.activeElement;
  famOuverte = cle;
  renderFamille(cle);
  famOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
  $(".fam-modal__close", famOverlay)?.focus();
}

function closeFamille() {
  if (!famOverlay) return;
  famOverlay.classList.remove("open");
  famOuverte = null;
  document.body.style.overflow = "";
  famLastFocus?.focus();
}

/* ---------- Panier ------------------------------------------------------- */
function addToCart(ref) {
  state.cart[ref] = (state.cart[ref] || 0) + 1;
  saveCart();
  renderCart();
  render();
  flash(ref);
}

function setQty(ref, qty) {
  if (qty <= 0) delete state.cart[ref];
  else state.cart[ref] = qty;
  saveCart();
  renderCart();
  render();
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([ref, qty]) => ({ p: PRODUCTS.find((x) => x.ref === ref), qty }))
    .filter((e) => e.p);
}

function renderCart() {
  const entries = cartEntries();
  const units = entries.reduce((s, e) => s + e.qty, 0);

  cartCount.textContent = units;
  cartCount.hidden = units === 0;

  const empty = entries.length === 0;
  cartEmpty.hidden = !empty;
  cartFoot.hidden = empty;

  cartLines.innerHTML = entries
    .map(
      ({ p, qty }) => `
      <li class="cline">
        ${p.img
          ? `<img class="cline__img" src="../assets/img/products/${escapeAttr(p.img)}" alt="" loading="lazy">`
          : `<span class="cline__img cline__img--ph" aria-hidden="true"></span>`}
        <div class="cline__id">
          <strong>${escapeHtml(p.name)}</strong>
          <span class="mono">${escapeHtml(p.ref)}</span>
        </div>
        <div class="cline__qty">
          <button type="button" class="js-dec" data-ref="${escapeAttr(p.ref)}" aria-label="Retirer une unité de ${escapeAttr(p.name)}">−</button>
          <span aria-live="polite">${qty}</span>
          <button type="button" class="js-inc" data-ref="${escapeAttr(p.ref)}" aria-label="Ajouter une unité de ${escapeAttr(p.name)}">+</button>
        </div>
        <button type="button" class="cline__del js-del" data-ref="${escapeAttr(p.ref)}" aria-label="Supprimer ${escapeAttr(p.name)}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </li>`
    )
    .join("");

  if (devisField) devisField.value = cartPayload();
}

/* Liste lisible des articles, pour l'e-mail et WhatsApp */
function productImageURL(p) {
  if (!p.img) return "";
  const filename = String(p.img).split("\\").pop().split("/").pop();
  return `https://shop.ngf-groupe.com/assets/img/products/${encodeURIComponent(filename)}`;
}

/* Données produits transmises au formulaire : la photo accompagne chaque fiche. */
function cartPayload() {
  return JSON.stringify(cartEntries().map(({ p, qty }) => ({
    ref: p.ref,
    name: p.name,
    desc: p.desc || "",
    qty,
    img: p.img || "",
  })));
}

/* Le bouton peut être dans la grille ou dans la modale famille : on cherche
   dans tout le document, pas seulement dans #grid. */
function flash(ref) {
  const btn = document.querySelector(`.js-add[data-ref="${CSS.escape(ref)}"]`);
  if (!btn) return;
  btn.classList.add("is-flash");
  setTimeout(() => btn.classList.remove("is-flash"), 420);
}

/* ---------- Commande WhatsApp -------------------------------------------- */
function whatsappHref() {
  const entries = cartEntries();
  if (!entries.length) return "#";

  const message = [
    "Bonjour Groupe NGF,",
    "",
    "DEMANDE DE DEVIS. J'aimerais recevoir vos prix pour :",
    ...entries.map(({ p, qty }) => {
      const lignes = [`• ${qty} × ${p.name} (réf. ${p.ref})`];
      if (p.desc) lignes.push(`  ${p.desc}`);
      const photo = productImageURL(p);
      if (photo) lignes.push(`  Photo : ${photo}`);
      return lignes.join("\n");
    }),
    "",
    "Merci de me confirmer prix et disponibilités.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ---------- Tiroir panier ------------------------------------------------ */
let lastFocus = null;

function openCart() {
  lastFocus = document.activeElement;
  drawer.classList.add("is-open");
  scrim.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".cart__close", drawer)?.focus();
}

function closeCart() {
  drawer.classList.remove("is-open");
  scrim.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocus?.focus();
}

/* ---------- Échappement -------------------------------------------------- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const escapeAttr = escapeHtml;

/* ---------- Barre d'outils collante --------------------------------------
   L'en-tête se rétracte au scroll (86px → 66px). On répercute sa hauteur
   réelle sur --header-h pour que la barre de filtres reste collée dessous
   sans laisser passer le contenu.                                          */
function syncHeaderHeight() {
  const header = $(".site-header");
  if (!header) return;
  const set = () =>
    document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
  set();
  new ResizeObserver(set).observe(header);
}

/* ---------- Câblage ------------------------------------------------------ */
syncHeaderHeight();
if (productRef !== null) {
  showProductPage(selectedProduct);
  render();
} else {
  $$("[data-photos]", departments).forEach((details) => sectionPhotos(details, SECTION_PHOTOS[details.dataset.photos]));
  buildFilters();
  applyHash();
  window.addEventListener("hashchange", applyHash);
}
renderCart();
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  state.cart = loadCart();
  renderCart();
  render();
});

function handleProductClick(e) {
  const fam = e.target.closest(".js-fam");
  if (fam) {
    openFamille(fam.dataset.fam);
    return;
  }
  const add = e.target.closest(".js-add");
  if (add) addToCart(add.dataset.ref);
}

grid.addEventListener("click", handleProductClick);
departments.addEventListener("click", handleProductClick);
productPage.addEventListener("click", handleProductClick);

cartLines.addEventListener("click", (e) => {
  const ref = e.target.closest("[data-ref]")?.dataset.ref;
  if (!ref) return;
  if (e.target.closest(".js-inc")) setQty(ref, (state.cart[ref] || 0) + 1);
  else if (e.target.closest(".js-dec")) setQty(ref, (state.cart[ref] || 0) - 1);
  else if (e.target.closest(".js-del")) setQty(ref, 0);
});

searchEl.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

sortEl.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

$$(".js-open-cart").forEach((b) => b.addEventListener("click", openCart));
$(".cart__close")?.addEventListener("click", closeCart);
scrim.addEventListener("click", closeCart);

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  // La modale famille passe avant le tiroir : c'est elle qui est au-dessus.
  if (famOverlay?.classList.contains("open")) closeFamille();
  else if (drawer.classList.contains("is-open")) closeCart();
});

$("#cart-order")?.addEventListener("click", (e) => {
  const href = whatsappHref();
  if (href === "#") {
    e.preventDefault();
    return;
  }
  e.currentTarget.href = href;
});

/* --- Envoi de la demande de devis par e-mail ------------------------------ */
$("#cart-devis-form")?.addEventListener("submit", (e) => {
  if (!cartEntries().length) {
    e.preventDefault();
    return;
  }
  devisField.value = cartPayload();
});

/* Retour de devis-produits.php (?devis=ok|err) */
(function () {
  const q = new URLSearchParams(location.search);
  if (q.get("devis") === "ok") {
    state.cart = {};
    saveCart();
    renderCart();
    render();
    const el = $("#flash-devis-ok");
    if (el) el.hidden = false;
  } else if (q.get("devis") === "err") {
    const el = $("#flash-devis-err");
    if (el) el.hidden = false;
  }
})();
