# Glose : plan du projet

> **Glose** (n. f.) : une note qui explique un passage difficile d'un texte.
>
> Site de résumés détaillés, de quiz et d'examens sur les œuvres littéraires étudiées au **cégep** et au **secondaire** au Québec.

Dernière mise à jour : 5 décembre 2026 (base du site construite)

---

## 1. Les décisions prises

| Sujet | Décision |
|---|---|
| Nom | **Glose** |
| Domaine | `glose.ca`, sur **Cloudflare** (environ 9,19 $ US par an, renouvellement au même prix). Achat prévu vers le **12 décembre 2026**. |
| Public au lancement | **Cégep d'abord** (Français 101, 102, 103 et l'EUF), le secondaire ensuite |
| Format | **Texte d'abord** (résumés et quiz), puis des vidéos courtes (TikTok, Reels, Shorts) |
| Revenus | **Gratuit au début**, puis une version payante (examens complets, correction de dissertations) si le trafic est au rendez-vous |
| Équipe | Solo, avec l'aide de l'IA. Le fondateur est débutant en code : Claude construit le site et explique comment le modifier. |
| Temps disponible | 5 à 10 h par semaine |
| Lancement visé | **Début de la session d'hiver 2027** (vers le 20 janvier, date exacte à vérifier) |
| Œuvres au lancement | **4 œuvres** (décision du 5 décembre 2026) : *L'enfant de Noé* (Schmitt), *La chambre des officiers* (Dugain), *La dernière classe* (Daudet), *L'aventure de Walter Schnaffs* (Maupassant). On en ajoute au fur et à mesure (demandes, autres plans de cours). |
| Budget | 100 à 300 $ CA au total. Au départ, on ne dépense que pour le domaine et un abonnement IA. |
| Technique | **Astro**, hébergé gratuitement sur **Cloudflare Pages**, avec Cloudflare Web Analytics (statistiques sans témoins) |

### Le style visuel
- **Sérieux, comme une ressource scolaire du Québec**, mais avec sa propre identité.
- ❌ Interdit : fleur de lys, logo ou bandeau du gouvernement, « gouv » dans le domaine, le mot « officiel » (risque d'usurpation).
- **Ne doit pas avoir l'air fait par une IA** : pas de dégradés mauves, pas d'emojis partout, pas de slogans génériques.
- Pensé d'abord pour le cellulaire.
- Piste de couleurs : bleu marine profond, fond blanc (**pas de fond crème**, c'est un signe d'IA), une touche de couleur chaude pour les boutons. **À valider.**
- Voir la liste des **20 signes d'un site fait par l'IA** dans `CLAUDE.md` : tous à éviter.
- Idées de slogan (pas encore choisi) :
  - « La littérature, en clair. »
  - « Les œuvres expliquées, avant l'examen. »
  - « Ce que ton prof veut que tu comprennes. »

---

## 2. L'état d'avancement

### ✅ Fait
- [x] Valider l'idée et le positionnement (niche Québec, cégep et secondaire)
- [x] Vérifier la concurrence : aucun site québécois dédié aux résumés et quiz des œuvres du cégep et du secondaire (voir section 8)
- [x] Choisir le nom : **Glose**
- [x] Vérifier que `glose.ca` est libre et comparer les prix (Cloudflare retenu)
- [x] Créer le Gmail du projet

### ⏳ En cours ou à faire bientôt
- [ ] Réserver les réseaux sociaux avec le même @nom partout (`@glose.qc`, `@glose.ca` ou `@glose.etudes`) : TikTok, Instagram, YouTube
- [x] Passer à la coop du cégep (la liste n'est pas disponible avant la session, voir section 5)
- [x] Récolter un premier plan de cours : Français 102, Maisonneuve, hiver 2026
- [ ] Récolter d'autres plans de cours (101, 102, 103, d'autres cégeps)
- [ ] Envoyer à Claude les outils de design, 2 ou 3 sites dont le look plaît, une couleur préférée
- [ ] **Vers le 12 décembre : acheter `glose.ca` sur Cloudflare**
  - Registrant type : **Canadian citizen**
  - À son vrai nom complet, auto-renew activé, 1 an
  - Garder le reçu (dépense d'entreprise)
  - Confirmer le courriel de CIRA après l'achat

---

## 3. Le calendrier

### Phase 0 : les décisions (du 2 au 8 décembre)
- [x] Nom
- [ ] Liste des œuvres (coop, plans de cours, étudiants de 2e année)
- [ ] Emprunter les livres (bibliothèque du cégep, bibliothèque municipale, BAnQ)
- [ ] Comptes gratuits : GitHub ✅, Cloudflare, Google Search Console

### Phase 1 : construire le site (du 9 au 22 décembre)
**Claude :**
- [x] Première version du design : page d'accueil, page de livre (logo en texte, couleurs, polices)
- [x] Site Astro dans `glose/site/` : accueil, liste des œuvres, page de chaque livre, recherche, fil d'Ariane
- [x] Quiz interactif avec correction automatique
- [x] Page test : *La dernière classe* (brouillon à vérifier avec le texte)
- [x] Pages : demande de livre (formulaire pas encore branché), à propos, confidentialité (version de travail)
- [x] Guide pour ajouter un livre : `glose/site/AJOUTER-UN-LIVRE.md`
- [ ] Logo dessiné (pour l'instant, le nom en texte)
- [ ] Examen complet avec corrigé
- [ ] Formulaire « Demande ton livre »
- [ ] Pages légales : confidentialité (Loi 25), à propos, contact, mention « site indépendant »
- [ ] SEO technique : sitemap, balises, aperçus pour les réseaux sociaux
- [ ] Un guide simple pour ajouter un livre sans coder

**Le fondateur :**
- [ ] Rédiger 2 livres pilotes
- [ ] Donner son avis sur le design

### Phase 2 : le contenu (du 23 décembre au 12 janvier)
- [ ] **4 œuvres complètes** au lancement (voir « Les décisions prises »), puis on en ajoute au fur et à mesure
- [ ] Emprunter ou acheter *L'enfant de Noé* et *La chambre des officiers* (environ 10 $ chacun en format poche, ou à la bibliothèque)
- [ ] Trouver le texte de *La dernière classe* et de *L'aventure de Walter Schnaffs* (domaine public, gratuits en ligne)

### Phase 3 : les finitions et le lancement (du 13 au 19 janvier)
- [ ] Relire tout le site sur cellulaire
- [ ] Faire tester par 3 ou 4 amis
- [ ] Soumettre à Google Search Console
- [ ] Activer Cloudflare Web Analytics
- [ ] Préparer 5 vidéos d'avance
- [ ] 🚀 Mise en ligne la première semaine de la session d'hiver

### Phase 4 : grandir pendant la session (de fin janvier à avril)
Chaque semaine :
- [ ] 1 nouvelle œuvre (environ 3 h)
- [ ] 3 vidéos courtes (environ 2 à 3 h)
- [ ] Lire les demandes, les commentaires et les statistiques (environ 30 min)

Moments clés :
- Mi-session et fin de session : publier plus de vidéos.
- **De mars à mai : ajouter une section EUF** (l'épreuve a lieu en mai).
- Février : ouvrir la section commentaires, une fois qu'il y a du trafic.

### Phase 5 : la version payante (avril ou mai, si ça marche)
- Pour passer au payant : **1 000 visiteurs par mois ou plus**, ou une vidéo à **plus de 20 000 vues**.
- Si oui : comptes, paiement par Stripe, examens complets réservés aux membres, correction de dissertations par IA.
- Si non : analyser ce qui ne marche pas avant de dépenser.

---

## 4. Le contenu

### Le gabarit d'une page de livre
1. Fiche rapide : auteur, année, genre, courant littéraire
2. **Le résumé en 5 minutes**
3. Le résumé détaillé, chapitre par chapitre ou acte par acte
4. Les personnages et leurs relations
5. Les thèmes principaux
6. **Les procédés littéraires** (essentiel au cégep)
7. 5 à 10 citations clés, avec la page, l'édition et ce que chacune montre
8. Le contexte historique et le contexte de l'auteur
9. **Les sujets de dissertation probables, avec un plan**
10. Un quiz de 10 questions et un examen complet

### La méthode pour chaque livre (environ 3 h)
1. L'IA rédige un brouillon à partir du gabarit.
2. Vérification complète avec le livre en main (noms, événements, ordre).
3. Ajout des citations exactes, avec la page.
4. Réécriture avec sa propre voix (un étudiant qui explique à un ami).
5. Passage de la checklist anti-IA.

### La checklist anti-IA
- [ ] Aucune phrase du genre « Dans un monde où… », « Il est essentiel de… » ou « En somme… »
- [ ] Au moins un conseil concret (« Les profs adorent quand tu mentionnes… »)
- [ ] Des citations exactes, jamais inventées
- [ ] Des paragraphes courts, sans listes à rallonge
- [ ] Un ton naturel en français québécois

---

## 5. Bâtir la liste des œuvres

**Pour le cégep :**
- La coop du cégep (section français, noter le cours 101, 102 ou 103)
- Les coops et sites d'autres cégeps : Vieux Montréal, Maisonneuve, Ahuntsic, Rosemont, Marie-Victorin, Bois-de-Boulogne…
- Les listes « rentrée » des libraires (Renaud-Bray, leslibraires.ca)
- Les plans de cours publics des départements de français
- Des étudiants de 2e année (le fondateur est en 1re session, il n'a pas encore fait 102 et 103)

**Pour le secondaire** (il n'y a pas de liste obligatoire, chaque enseignant choisit ses livres) :
- Les listes de fournitures scolaires publiées par les écoles
- Les listes « Livres du Répertoire » des centres de services scolaires
- Constellations, le site du ministère de l'Éducation
- Les suggestions de lecture d'Alloprof
- La section « Demande ton livre »

**L'ordre de priorité :** les 8 œuvres de cégep les plus fréquentes, puis les plus demandées sur le site, puis les plus vues sur TikTok, puis le reste.

**Ce qu'on a appris à la coop (4 décembre 2026) :** les profs commandent les livres au début de la session, donc la coop n'a pas la liste avant. Solution : récolter les **plans de cours des sessions passées**, parce que les profs reprennent souvent les mêmes œuvres.

### Les œuvres récoltées

| Œuvre | Auteur | Genre | Cours, cégep, session | Notes |
|---|---|---|---|---|
| *L'enfant de Noé* | Éric-Emmanuel Schmitt | Roman (2004) | 102, Maisonneuve, H2026 | Sujet de la dissertation finale (30 %). ⭐ Priorité |
| *La chambre des officiers* | Marc Dugain | Roman (1998) | 102, Maisonneuve, H2026 | Dissertation de mi-session et contrôle de lecture. ⭐ Priorité |
| *La dernière classe* | Alphonse Daudet | Nouvelle (1873) | 102, Maisonneuve, H2026 | Domaine public, donc citations libres. Guerre franco-prussienne. |
| *L'aventure de Walter Schnaffs* | Guy de Maupassant | Nouvelle (1883) | 102, Maisonneuve, H2026 | Domaine public. Guerre franco-prussienne. |
| Un poème (titre non précisé) | Victor Hugo | Poésie | 102, Maisonneuve, H2026 | Titre à trouver |
| *Glenn Gould, naissance d'un prodige* | Ivan Calbérac | Théâtre (contemporain) | 102, Maisonneuve, H2026 | Texte distribué par la prof. Plus niche, à garder pour plus tard. |

**Ce qu'il nous manque :**
- [ ] D'autres plans de cours de 102 (d'autres profs, d'autres cégeps), pour voir quelles œuvres reviennent
- [ ] Des plans de cours de **101** et de **103** (103 = la littérature québécoise et l'EUF)
- Attention : d'un cégep à l'autre, le contenu des cours change. À Maisonneuve, le 101 porte sur l'héritage **québécois** et le 102 sur la littérature **française**.

### Ce que le plan de cours nous apprend sur les besoins des élèves
- Les évaluations : **contrôles de lecture**, paragraphe de développement, introduction et conclusion, **dissertation explicative** (800 mots en 102), compte rendu théâtral.
- Les profs veulent : situer l'œuvre dans son contexte sociohistorique, repérer les thèmes et les procédés, relier l'œuvre à un courant littéraire (romantisme, réalisme, modernité…).
- ⚠️ **L'utilisation des robots conversationnels est interdite dans les évaluations** et considérée comme de la fraude. Glose doit donc être un outil pour **comprendre et réviser**, jamais pour faire les travaux à la place de l'élève : pas de dissertations rédigées prêtes à remettre, mais des plans, des pistes et des exemples d'analyse. C'est aussi un argument de crédibilité auprès des profs.

---

## 6. Les fonctionnalités de la communauté

### « Demande ton livre »
- Champs : titre, auteur, niveau (secondaire 1 à 5, Français 101, 102 ou 103), date de l'examen
- Pas de compte obligatoire. Courriel **optionnel** pour être averti quand le livre est publié.
- Liste publique des demandes, avec des votes (« Moi aussi 👍 »)
- Statut de chaque demande : Demandé → En préparation → Publié

### Les commentaires (à ouvrir en février, après le lancement)
- Commentaires et questions sous chaque livre
- Bouton « Cette page t'a aidé? 👍 👎 »
- Bouton « Signaler une erreur dans le résumé »
- **Modération avant publication** (il y a des mineurs sur le site), plus un filtre anti-spam
- Surnom seulement, sans nom complet ni photo (Loi 25)
- Règles de conduite courtes et visibles

---

## 7. Le légal et l'argent

- **Loi 25 :** politique de confidentialité, le minimum de données possible, statistiques sans témoins. Consentement d'un parent pour les moins de 14 ans si on collecte leurs données.
- **Droit d'auteur :** citations courtes seulement, jamais de chapitres copiés.
- Mention « Site indépendant, non affilié aux cégeps ni au ministère de l'Éducation ».
- **Impôts :** garder tous les reçus et déclarer les revenus. Pas de TPS/TVQ à percevoir sous 30 000 $ par année.
- Pas besoin d'immatriculer une entreprise pour commencer (environ 40 $ au Registraire des entreprises si on veut un nom commercial officiel plus tard).

### La checklist légale et accessibilité (à vérifier avant le lancement)
Inspirée d'une liste de 20 points envoyée par le fondateur, adaptée à Glose :

**Au lancement (site gratuit) :**
- [ ] Mentions légales (qui publie le site, comment le joindre)
- [ ] Politique de confidentialité (Loi 25)
- [ ] Zéro donnée inutile : on ne demande que ce qui sert vraiment
- [ ] Témoins (cookies) : on n'en utilise pas, donc pas de bandeau nécessaire. Si on en ajoute un jour : politique + bandeau + consentement.
- [ ] Audit des outils tiers (statistiques, formulaires, polices) : savoir quelles données ils reçoivent
- [ ] Consentement d'un parent pour les moins de 14 ans si on collecte leurs données
- [ ] Possibilité de demander la suppression de ses données (et lien de désinscription si on envoie des courriels)
- [ ] Zéro faux avis, zéro chiffre inventé, zéro promesse non prouvée (« 100 % de réussite », etc.)
- [ ] Droits sur les polices et les images (licences libres ou achetées, jamais d'images prises au hasard sur Google)
- [ ] Accessibilité : texte alternatif sur les images, contraste suffisant des couleurs, navigation au clavier

**Quand la version payante arrive :**
- [ ] Conditions générales d'utilisation et de vente
- [ ] Politique de remboursement
- [ ] Zéro frais caché, prix clair avant le paiement
- [ ] Zéro piège : annulation de l'abonnement aussi facile que l'inscription

### Le budget prévu
| Période | Dépenses | Total |
|---|---|---|
| Décembre et janvier | Domaine (environ 13 $ CA) + abonnement IA (environ 30 $ par mois) | environ 50 à 80 $ |
| De février à avril | Abonnement IA, au besoin | environ 0 à 90 $ |
| Réserve | Pub TikTok si une vidéo marche, outils pour la version payante | le reste |

---

## 8. La concurrence (vérifiée le 2 décembre 2026)

| Ce qui existe | Pourquoi ce n'est pas un concurrent direct |
|---|---|
| Alloprof | Des fiches sur les notions, pas de résumés d'œuvres |
| CCDMD (EUF) | De la méthode, pas d'œuvres |
| Studocu | Des notes d'étudiants, qualité inégale, souvent payant |
| Sites de France (Sherpas, lesresumes.com…) | Presque jamais les œuvres québécoises |
| Érudit, BAnQ | Des articles universitaires, trop complexes pour les élèves |

➡️ **Il n'y a pas de site simple pour les élèves sur les œuvres du cégep et du secondaire au Québec.**

---

## 9. Les pièges à éviter
1. Vouloir trop de livres au lancement : 4 excellents valent mieux que 30 moyens.
2. Publier sans vérifier : une seule erreur et la crédibilité y passe.
3. Abandonner après 1 mois : le SEO prend 3 à 6 mois, c'est TikTok qui amène du monde au début.
4. Négliger ses propres cours : 5 à 10 h par semaine, pas plus.
