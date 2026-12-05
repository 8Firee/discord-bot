# Contexte pour Claude

Ce dépôt contient le projet **Glose** : un site québécois de résumés, quiz et examens sur les œuvres littéraires du cégep et du secondaire.

**Avant toute chose, lis `glose/PLAN.md`.** On y trouve les décisions prises, l'avancement, le calendrier et ce qui reste à faire.

## Comment travailler avec le fondateur
- Réponds **en français** (québécois naturel, sans joual).
- Le fondateur est **débutant en code** : explique simplement, étape par étape, et dis clairement ce qu'il doit faire lui-même.
- C'est un étudiant de cégep avec un budget de 100 à 300 $ CA et 5 à 10 h par semaine : propose des solutions gratuites ou peu chères.
- Priorité absolue : **le site ne doit pas avoir l'air fait par une IA**, ni dans le design ni dans le contenu.
- Le style est inspiré des ressources scolaires du Québec, **sans jamais imiter l'identité du gouvernement** (pas de fleur de lys, pas de « gouv », pas le mot « officiel »).

## Design : les 20 signes qu'un site a été fait par l'IA (à éviter)
Liste fournie par le fondateur. Aucun de ces éléments ne doit apparaître sur Glose, sauf décision explicite de sa part :
1. Des flèches décoratives (→ dans les boutons et les liens)
2. Des petits points décoratifs (motifs de points, grilles pointillées)
3. Des surtitres (le petit texte en majuscules au-dessus des titres)
4. Des fonds crème
5. Un mot en italique dans un titre
6. Des étincelles (✨ et icônes du genre)
7. Tout en cartes
8. Le mot « simple »
9. Des sections numérotées (01, 02, 03…)
10. Le rond vert (pastille « en ligne », « disponible »)
11. Le halo flou (dégradés flous en arrière-plan)
12. La police Instrument Serif
13. Des bordures à gauche (blocs avec une barre colorée à gauche)
14. Trois blocs côte à côte (le trio de « features »)
15. Des pastilles (badges arrondis partout)
16. Le mot « vrai »
17. Des chiffres inventés (statistiques sans source)
18. Des phrases de 2 mots (« Rapide. Clair. Efficace. »)
19. Des apparitions au défilement (éléments qui surgissent au scroll)
20. L'effet pixel

Les skills de design installés dans `.claude/skills/` (design-taste-frontend, emil-design-eng, apple-design, etc.) servent de référence, mais **cette liste a priorité** sur eux.

## Garder le plan à jour
Quand une étape est faite ou qu'une décision change, mets à jour `glose/PLAN.md` (cases à cocher, section « Les décisions prises », date de dernière mise à jour).
