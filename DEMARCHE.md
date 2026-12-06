# La démarche derrière *Chroniques de Wraeclast*

Ce document raconte comment le site a été construit : l'objectif, les règles, la méthode de recherche, les outils, les problèmes rencontrés et les limites qui restent. Le projet a été mené en décembre 2026 par un joueur, en collaboration avec l'IA **Claude** (Anthropic).

---

## 1. L'objectif

Rassembler en un seul endroit, **en français**, toute l'histoire du monde de *Path of Exile* 1 et 2 :

- une **frise chronologique** des origines jusqu'à PoE2, ligues comprises ;
- une **carte** de Wraeclast ;
- des **fiches de personnages** ;
- la **campagne** des deux jeux, racontée acte par acte comme une histoire ;
- une page qui sépare clairement **les faits**, **les déductions** et **les contradictions** entre sources.

## 2. Les règles posées dès le départ

1. **Être factuel, ne rien inventer.** Tout ce qui est écrit doit venir d'une source (texte du jeu ou wiki).
2. **Séparer faits et déductions.** Une déduction ou une incohérence n'est jamais présentée comme un fait : elle va dans l'onglet « Notes & incohérences », et une petite pastille (**!** pour une incohérence, **?** pour une déduction) la signale à côté de l'élément concerné.
3. **Tout lire**, pas seulement les pages principales : les ligues, les objets, les zones, les dialogues.
4. **L'IA ne suit pas aveuglément** : elle donne son avis sur les propositions, dit ce qui est utile, inutile ou coûteux, et propose mieux si elle voit mieux.
5. **Ne rien installer** sur l'ordinateur : le site est du HTML, du CSS et du JavaScript simples, sans aucune dépendance. Les scripts de recherche n'utilisent que Python, déjà présent.

## 3. Les sources

- Les wikis communautaires [PoE Wiki](https://www.poewiki.net) et [PoE2 Wiki](https://www.poe2wiki.net), dans leur version **anglaise**, la plus complète. Ces wikis compilent les dialogues, les journaux de quête, les textes d'ambiance des objets et des zones.
- Quelques textes publiés par Grinding Gear Games (extraits de livres, newsletters), quand le wiki y renvoie.

## 4. La méthode de recherche

### 4.1 Premiers essais, et leur faiblesse

Au début, les pages étaient lues par un outil web qui renvoie **un résumé** de la page, pas la page entière. C'était rapide, mais on ne pouvait pas vérifier une citation mot à mot. Cette faiblesse a été reconnue lors d'un audit (voir §6).

### 4.2 Télécharger les textes bruts

Une IA ne peut pas tout garder en mémoire, et on ne sait pas ce qu'elle a oublié. La solution retenue :

- **télécharger le texte source exact** des pages (le « wikitexte ») sur le disque, avec de petits scripts Python qui interrogent l'API des wikis ;
- relire ou chercher dans ces fichiers **à chaque fois** qu'il faut vérifier quelque chose, au lieu de compter sur la mémoire.

Par respect pour les wikis, les requêtes sont lentes : pauses de 3 secondes, attente plus longue après un refus (erreur 429), paquets de 25 à 40 pages.

### 4.3 Ne rien manquer

- Les catégories des wikis ont été parcourues **sans limite de profondeur** : 2 016 pages pour PoE1, 1 668 pour PoE2.
- Un contrôle croisé a ajouté les pages qui citent des termes du site (1 444 pour PoE1, 544 pour PoE2).
- La **liste complète** des pages des deux wikis (19 886 et 6 220 pages) a été comparée à ce qui avait été lu. Les pages restantes ont été téléchargées, triées automatiquement selon leur contenu nouveau, et les plus riches ont été lues en entier.
- Les textes d'ambiance des objets ont été lus : 1 482 objets uniques de PoE1, 480 de PoE2, 467 cartes divinatoires.

### 4.4 Trier avant de lire

Beaucoup de pages contiennent surtout des statistiques et de la mécanique de jeu. Un script retire les tableaux, les statistiques et les historiques de versions, et garde le lore, les dialogues et les textes d'ambiance. Les fichiers bruts restent intacts pour pouvoir tout relire.

### 4.5 Partager la lecture entre plusieurs IA

La lecture a été découpée en **73 lots** :

- les pages les plus riches (quêtes, ligues, personnages) ont été lues directement par le modèle principal (Claude Opus) ;
- les zones et les pages de contrôle ont d'abord été lues par un modèle moins coûteux (Claude Sonnet), qui extrayait le lore et signalait les pages à relire en entier ;
- chaque point a ensuite été **vérifié dans les textes bruts** avant toute modification du site.

Toutes les notes de lecture, avec leurs citations, ont été rassemblées dans un fichier d'environ 2 000 lignes.

## 5. Traiter les incohérences

Quand deux sources se contredisent :

1. revérifier les textes bruts ;
2. chercher une version plus récente ;
3. préférer la version qui crée le moins d'autres incohérences ;
4. compter les pages qui soutiennent chaque version.

**Exemple** : « La Mhacha, l'une des Trois Sœurs, représente-t-elle la Lune ou la Terre ? » Une seule page du wiki PoE1 dit la Lune ; trois sources de PoE2, plus récentes, disent la Terre. Le site retient la Terre et explique la contradiction dans une note.

Le site compte aujourd'hui 56 notes (déductions et incohérences), chacune reliée aux événements ou aux étapes de campagne qu'elle concerne.

## 6. Audit et corrections

À mi-parcours, un **audit honnête** de la récupération des wikis a été demandé. Faiblesses reconnues et corrigées :

- la première phase reposait sur des résumés : les points importants ont été revérifiés dans les textes bruts ;
- une partie des lots n'avait été lue que par le modèle moins coûteux : quatre des lots les plus riches ont été contrôlés à la main. Le lore avait été conservé ; seuls des noms de monstres et de la mécanique manquaient ;
- un défaut du script de tri coupait **1 573 textes d'ambiance** à leur première ligne : ils ont été régénérés, puis le script a été corrigé ;
- les affirmations clés des 141 événements de la frise ont été recherchées dans les textes bruts. Quelques erreurs ont été corrigées, par exemple une version de la mort d'Ondar attribuée au mauvais livre.

**Leçon retenue** : mesurer avant d'agir. Un premier comptage annonçait 17 textes coupés ; il y en avait 1 573.

## 7. La campagne racontée comme une histoire

Pour chaque acte, un script rassemble automatiquement un « dossier » : journaux de quête, dialogues des personnages, textes trouvés dans les zones. Chaque acte est ensuite rédigé à partir de son dossier :

- zone par zone, en expliquant **pourquoi** l'exilé s'y rend ;
- chaque dialogue cité est **remis en contexte** (qui parle, quand, pourquoi) ;
- les formulations qui risquaient d'inventer quelque chose (une intention, un lieu, un ordre de passage) ont été neutralisées.

Résultat : 15 chapitres et 152 étapes (10 actes de PoE1, 4 actes de PoE2 et les Interludes).

## 8. Les choix de présentation

- **Fiabilité des dates** : chaque événement indique s'il a une date donnée par le jeu, une date approximative ou aucune date.
- **Ligues** : le jeu ne leur donne aucune date dans son calendrier (les dates ont même été retirées des « Lettres d'exil » en 2017, version 3.0.0). Avec la règle du « Day Zero », chaque ligue recommence à l'arrivée de l'exilé : elles sont placées « vers 1600 IC », avec leur année de sortie réelle pour les ranger entre elles.
- **Termes cliquables** : personnages, peuples, lieux et notions ouvrent une courte définition sans quitter la page.
- **Navigation** : sélecteur d'époques fixe en haut de la frise, liens entre événements qui se suivent, liens directs vers un événement ou une note.
- **Téléphone** : en-tête compact, onglets défilants, lecture adaptée aux petits écrans.

## 9. Les outils

- **Site** : HTML, CSS et JavaScript sans bibliothèque ; carte dessinée en SVG par le code.
- **Recherche** : scripts Python sans dépendance pour télécharger, trier, classer et comparer les pages.
- **IA** : Claude (Anthropic), via Claude Code, avec un navigateur intégré pour tester le site.
- **Suivi** : un fichier d'avancement relu à chaque reprise, pour ne pas perdre le fil quand la conversation avec l'IA est résumée automatiquement.
- **Hébergement** : GitHub Pages.

## 10. Les limites connues

- Le site s'appuie sur les wikis communautaires, qui peuvent eux-mêmes contenir des erreurs ou des interprétations ; le site signale celles qu'il a repérées.
- Toutes les phrases n'ont pas été revérifiées une par une : les affirmations clés l'ont été, ainsi que tout ce qui a été modifié.
- La campagne de PoE2 s'arrête aux Interludes : les actes 5 et 6 sortent avec la version 1.0 (annoncée pour le 11 décembre 2026).
- Le lore de certaines ligues (Sentinel, Delirium, Dawn of the Hunt) n'a pas pu être vérifié ; ces entrées se limitent à ce qui l'est.
- Une IA a écrit les textes : malgré les vérifications, des erreurs restent possibles. Les signalements sont bienvenus (onglet « Issues » du dépôt).
