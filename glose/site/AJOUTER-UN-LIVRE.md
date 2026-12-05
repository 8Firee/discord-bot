# Ajouter ou modifier un livre sur Glose

Chaque œuvre est **un seul fichier texte** dans le dossier `src/content/oeuvres/`.
Le site crée la page tout seul à partir de ce fichier. Tu n'as pas besoin de toucher au code.

## Ajouter un livre

1. Copie le fichier `src/content/oeuvres/la-derniere-classe.md`.
2. Renomme la copie avec le titre du livre, en minuscules, sans accents et avec des tirets.
   Exemple : `l-enfant-de-noe.md`. Ce nom devient l'adresse de la page (`glose.ca/oeuvres/l-enfant-de-noe/`).
3. Remplis le fichier en suivant les deux parties ci-dessous.
4. Demande à Claude de vérifier que le site se construit et de sauvegarder sur GitHub.

## Partie 1 : la fiche (en haut, entre les deux lignes `---`)

| Champ | Ce que tu écris | Exemple |
|---|---|---|
| `titre` | Le titre de l'œuvre | `L'enfant de Noé` |
| `auteur` | Prénom et nom | `Éric-Emmanuel Schmitt` |
| `annee` | L'année de publication (un nombre) | `2004` |
| `genre` | Roman, nouvelle, pièce de théâtre, poésie… | `Roman` |
| `courant` | Le courant littéraire | `Littérature contemporaine` |
| `recueil` | Facultatif : le recueil, si c'est une nouvelle ou un poème | `Contes du lundi` |
| `cours` | Les cours où l'œuvre est étudiée, entre crochets | `['Français 102']` |
| `niveau` | `cegep` ou `secondaire` | `cegep` |
| `description` | Une phrase pour Google (environ 150 caractères) | |
| `lecture` | Le temps pour lire l'œuvre | `Environ 3 heures` |
| `brouillon` | `true` tant que ce n'est pas vérifié avec le livre, `false` quand c'est prêt | `true` |
| `quiz` | Les questions du quiz (voir plus bas) | |

⚠️ Si un texte contient une apostrophe ou deux-points, mets-le entre guillemets doubles : `titre: "L'enfant de Noé"`.

### Le quiz

Chaque question suit ce modèle. Les tirets et les espaces au début des lignes sont importants.

```yaml
quiz:
  - question: Qui raconte l'histoire?
    choix:
      - Première réponse possible
      - Deuxième réponse possible
      - Troisième réponse possible
    reponse: 1
    explication: Pourquoi c'est la bonne réponse.
```

**Attention :** `reponse` compte à partir de **0**. La première réponse, c'est `0`, la deuxième, c'est `1`, etc.

## Partie 2 : le contenu (après la deuxième ligne `---`)

Chaque section commence par `## ` suivi du titre. Le sommaire de la page se crée tout seul.
Garde ces sections, dans cet ordre :

1. `## Résumé en 5 minutes`
2. `## Résumé détaillé` (avec des sous-titres `### ` pour chaque partie ou chapitre)
3. `## Personnages`
4. `## Thèmes`
5. `## Procédés d'écriture`
6. `## Citations à connaître`
7. `## Contexte`
8. `## Pistes pour la dissertation`

Pour mettre en forme :
- `**texte**` met le texte en **gras**
- `*texte*` met le texte en *italique* (pour les titres d'œuvres)
- Une ligne qui commence par `> ` devient une citation
- Une ligne qui commence par `- ` devient un élément de liste

## Avant de passer `brouillon` à `false`

- [ ] Tout est vérifié avec le livre en main (noms, événements, ordre)
- [ ] Chaque citation est exacte, avec le numéro de page et l'édition
- [ ] Le texte est réécrit avec ta voix
- [ ] Aucun des 20 signes d'un texte d'IA (voir `CLAUDE.md` à la racine du dépôt)
