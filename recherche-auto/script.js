// ===== Exemples d'annonces (fictives, pour la démo) =====
const annonces = [
  { marque: "Honda", modele: "Accord", version: "Sport", annee: 2022, couleur: "Blanc", km: 48000, prix: 31995, ville: "Québec" },
  { marque: "Honda", modele: "Accord", version: "EX-L", annee: 2021, couleur: "Noir", km: 62000, prix: 28500, ville: "Lévis" },
  { marque: "Honda", modele: "Accord", version: "Sport", annee: 2022, couleur: "Gris", km: 35500, prix: 32900, ville: "Montréal" },
  { marque: "Honda", modele: "Civic", version: "EX", annee: 2020, couleur: "Bleu", km: 71000, prix: 21900, ville: "Laval" },
  { marque: "Honda", modele: "CR-V", version: "Touring", annee: 2023, couleur: "Blanc", km: 22000, prix: 41500, ville: "Québec" },
  { marque: "Toyota", modele: "Corolla", version: "LE", annee: 2021, couleur: "Argent", km: 54000, prix: 22495, ville: "Sherbrooke" },
  { marque: "Toyota", modele: "RAV4", version: "XLE", annee: 2022, couleur: "Rouge", km: 39000, prix: 36900, ville: "Québec" },
  { marque: "Mazda", modele: "Mazda3", version: "GS", annee: 2022, couleur: "Rouge", km: 41000, prix: 24995, ville: "Gatineau" },
  { marque: "Hyundai", modele: "Elantra", version: "Preferred", annee: 2023, couleur: "Blanc", km: 18000, prix: 25900, ville: "Trois-Rivières" },
  { marque: "Kia", modele: "Forte", version: "EX", annee: 2021, couleur: "Noir", km: 58000, prix: 19995, ville: "Saguenay" }
];

const formulaire = document.getElementById("formulaire");

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();

  // 1. Lire ce que l'utilisateur a entré
  const choix = {
    marque: document.getElementById("marque").value.trim(),
    modele: document.getElementById("modele").value.trim(),
    annee: document.getElementById("annee").value,
    version: document.getElementById("version").value.trim(),
    couleur: document.getElementById("couleur").value,
    km: document.getElementById("km").value,
    prix: document.getElementById("prix").value,
    ville: document.getElementById("ville").value,
    nomVille: document.getElementById("ville").selectedOptions[0].text
  };

  if (choix.marque === "" || choix.modele === "") {
    document.getElementById("erreur").textContent = "Entre au moins la marque et le modèle.";
    return;
  }
  document.getElementById("erreur").textContent = "";

  // 2. Afficher le résumé
  document.getElementById("resume").textContent = faireResume(choix);

  // 3. Liens vers les sites d'annonces
  afficherLiens(choix);

  // 4. Exemples filtrés
  afficherExemples(choix);

  const section = document.getElementById("resultats");
  section.hidden = false;
  section.scrollIntoView({ behavior: "smooth" });
});

function faireResume(c) {
  let texte = c.marque + " " + c.modele;
  if (c.annee) texte += " " + c.annee;
  if (c.version) texte += " " + c.version;
  if (c.couleur) texte += ", " + c.couleur.toLowerCase();
  if (c.km) texte += ", moins de " + Number(c.km).toLocaleString("fr-CA") + " km";
  if (c.prix) texte += ", max " + Number(c.prix).toLocaleString("fr-CA") + " $";
  texte += " – " + c.nomVille;
  return texte;
}

// Transforme "Honda Accord" en "honda-accord" pour les adresses Web
function enSlug(texte) {
  return texte.toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function afficherLiens(c) {
  const mots = [c.marque, c.modele, c.annee, c.version, c.couleur].filter(Boolean).join(" ");
  const motsUrl = encodeURIComponent(mots);
  const marque = enSlug(c.marque);
  const modele = enSlug(c.modele);

  // Filtres pour AutoTrader / AutoHebdo
  let filtres = "?prv=Quebec&prx=100";
  if (c.annee) filtres += "&yRng=" + c.annee + "%2C" + c.annee;
  if (c.km) filtres += "&oRng=%2C" + c.km;
  if (c.prix) filtres += "&pRng=%2C" + c.prix;
  if (c.couleur) filtres += "&kwd=" + encodeURIComponent(c.couleur);

  const sites = [
    {
      nom: "AutoHebdo",
      info: "Concessionnaires et particuliers",
      url: "https://www.autohebdo.net/autos/" + marque + "/" + modele + "/qc/" + c.ville + "/" + filtres
    },
    {
      nom: "AutoTrader.ca",
      info: "Le plus grand choix au Canada",
      url: "https://www.autotrader.ca/cars/" + marque + "/" + modele + "/qc/" + c.ville + "/" + filtres
    },
    {
      nom: "Kijiji Autos",
      info: "Beaucoup de vendeurs privés",
      url: "https://www.kijiji.ca/b-autos-camions/quebec/" + enSlug(mots) + "/k0c174l9001"
    },
    {
      nom: "Facebook Marketplace",
      info: "Annonces près de chez toi",
      url: "https://www.facebook.com/marketplace/" + c.ville + "/search?query=" + motsUrl +
           (c.prix ? "&maxPrice=" + c.prix : "")
    },
    {
      nom: "Google",
      info: "Recherche générale",
      url: "https://www.google.com/search?q=" + encodeURIComponent(mots + " à vendre " + c.nomVille +
           (c.km ? " moins de " + c.km + " km" : ""))
    }
  ];

  const zone = document.getElementById("liens");
  zone.innerHTML = "";
  sites.forEach(function (site) {
    const lien = document.createElement("a");
    lien.className = "site";
    lien.href = site.url;
    lien.target = "_blank";
    lien.rel = "noopener";
    lien.innerHTML = site.nom + " →<span>" + site.info + "</span>";
    zone.appendChild(lien);
  });
}

function pareil(a, b) {
  return enSlug(a) === enSlug(b);
}

function afficherExemples(c) {
  const trouvees = annonces.filter(function (a) {
    if (!pareil(a.marque, c.marque)) return false;
    if (!pareil(a.modele, c.modele)) return false;
    if (c.annee && a.annee != c.annee) return false;
    if (c.version && !pareil(a.version, c.version)) return false;
    if (c.couleur && a.couleur !== c.couleur) return false;
    if (c.km && a.km > Number(c.km)) return false;
    if (c.prix && a.prix > Number(c.prix)) return false;
    return true;
  });

  const zone = document.getElementById("exemples");
  zone.innerHTML = "";

  if (trouvees.length === 0) {
    zone.innerHTML = "<p>Aucun exemple ne correspond. Essaie les liens ci-dessus!</p>";
    return;
  }

  trouvees.forEach(function (a) {
    const carte = document.createElement("div");
    carte.className = "auto";
    carte.innerHTML =
      "<h4>" + a.marque + " " + a.modele + " " + a.version + " " + a.annee + "</h4>" +
      "<p class='prix'>" + a.prix.toLocaleString("fr-CA") + " $</p>" +
      "<p>" + a.km.toLocaleString("fr-CA") + " km · " + a.couleur + " · " + a.ville + "</p>";
    zone.appendChild(carte);
  });
}
