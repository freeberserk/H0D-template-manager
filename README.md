## v1.7.47 — PJ v3.86 : compétences rapides entre attaques et Focus

- Déplacement du seul bloc Compétences rapides immédiatement après Attaques rapides et avant Focus.
- JSON candidat promu à l'identique ; identifiant CSB, formules, jets, droits, données et autres blocs préservés.
- Publication directe autorisée par le MJ le 11 décembre 2026 sans nouveau test BAC ; contrôle statique intégral et CI requis. Ne constitue pas une validation réelle Foundry de cette version.
- Le problème de lecture de l'historique pour Mauvaise nuit reste hors périmètre. Versions précédentes conservées ; aucune synchronisation automatique des fiches de campagne.

---

## v1.7.46 — PJ v3.85 : caractéristiques sous l'identité, repos toujours visible

- Promotion à l'identique du JSON validé en BAC par le MJ le 11 décembre 2026.
- Bloc Caractéristiques déplacé immédiatement sous Identité du personnage ; suppression des deux replis Caractéristiques détaillées et Repos et récupération, titres graphiques internes conservés.
- Identifiant CSB, formules, jets, permissions, données et autres onglets inchangés. Historique conservé, aucune synchronisation automatique des fiches de campagne.
- Test de comparaison intégrale et contrôle du registre canonique.

---

## v1.7.45 — PJ v3.84 : panneaux techniques repliés par défaut

- Promotion du JSON testé en BAC, validé par le MJ le 11 décembre 2026.
- Seuls les deux panneaux techniques déjà repliables démarrent fermés ; ID CSB, formules, jets, permissions, conteneurs et données inchangés.
- PJ v3.83 et toutes les versions historiques conservées ; aucune synchronisation automatique des fiches de campagne.
- Tests statiques de non-régression et contrôle du registre canonique.

---

## v1.7.44 — PJ v3.83 : monture sans panneaux repliables imbriqués

- Le panneau principal « Monture / machine — chargement » reste repliable et fermé par défaut.
- Les catégories internes Armes, Armures, Objets, Munitions et Ressources transportés sont désormais toutes directement visibles lorsque la monture est dépliée, sans sous-panneaux repliables ni bandeaux de repli intermédiaires.
- Les titres, les conteneurs d'objets, les transferts, les filtres, les calculs de charge, les caractéristiques et les jets restent strictement inchangés.
- Seules les propriétés `collapsible` et `defaultCollapsed` des cinq panneaux internes sont normalisées à `false`. Test statique ciblé : `tests/pj-v3-83-mount-collapse.mjs`.
- À tester sur une copie de fiche dans BAC-à-SABLES (Foundry v14 / CSB) avant synchronisation de la campagne.

## v1.7.43 — PJ v3.82 : jets d'Artisanat et de Connaissances (BAC)

- Les huit boutons d'Artisanat reprennent les paramètres de chat des compétences fonctionnelles ; leurs formules et bonus sont conservés.
- Connaissances : conversions numériques explicites des rangs, bonus d'origine et divers (défaut neutre 0 déjà défini par le template) ; calcul du total dans le contexte de la ligne du jet, détail du bonus d'origine et des bonus automatiques.
- Aucune migration des données personnelles, aucun changement des autres jets ou templates. Validation Foundry v14 / CSB 6.1.2 en BAC obligatoire avant production.

## v1.7.42 — Tableau de bord de maintenance progressive (proposition BAC)

- Conserve la **barre d'actions permanente** mais remplace la lecture figée des résultats par des catégories repliables, ordonnées automatiquement par le dernier audit : templates, fiches/compendiums, H0D Catalogue, équipements historiques, héritage. Les anomalies remontent en tête ; les catégories devenues conformes sont repliées et déplacées en bas, sans masquer leurs informations.
- Après **Audit monde**, affiche un état des lieux des problèmes connus par l'audit ; les avertissements Catalogue restent séparés des écarts de structure CSB et des équipements historiques.
- Toutes les opérations du manager disposent d'un **verrou anti-concurrence** avec un bandeau visible « en cours », le nom de l'étape, puis pour les longs traitements un compteur de progression (fiches, templates, armes/armures, actualisation Catalogue). Ne bloque pas la fenêtre et n'invente pas de pourcentage.
- Après l'opération, le bandeau conserve **un bilan lisible** : traitement réussi/échoué, chiffres effectivement traités, nombre de signalements en moins/restants **si un nouvel audit a bien été effectué**. Annulation et erreur sont distinguées d'une réparation réussie.
- **Installer / mettre à jour** ne réécrit plus indistinctement les 12 templates : seuls les templates absents ou non canoniques sont candidats ; audit silencieux automatique comme avant, avec mise à jour de l'ordre des sections.
- La vérification des formules CSB en console reste un contrôle manuel séparé : l'audit d'intégrité n'exécute pas math.js/CSB.
- Aucun changement de système de jets, de données d'Actor/Item, de migration sûre, de champs Catalogue ou de sauvegarde. Version candidate basée sur la branche de la PR #32 (Arme v3.0). **Tests réels BAC avant fusion/publication**.

## v1.7.41 — Arme v3.0 : correction des conditions de visibilité des traits (BAC)

- Retour BAC du 22 novembre : ouverture de l'Arc lourd amélioré d'Aloy sous CSB 6.1.2 provoque `SyntaxError: Unexpected operator { (char 2)` pour les conditions `H0D_Arme_Traits_Table.*.H0D_Arme_Trait_Valeur.visibilityFormula` et `H0D_Arme_Trait_Parametre.visibilityFormula`.
- Nouveau template **H0D_Arme v3.0** : sur les trois colonnes conditionnelles de la table de traits (`Perso`, `Valeur`, `Parametre`), suppression **uniquement** des délimiteurs `${...}$`, conservant exactement les prédicats `sameRow`, `equalText` et `switchCase`.
- Ni paramètres de dégâts, ni portée, ni cooldown, ni caractéristiques, ni contenu des traits, ni sauvegarde d'Items existants ne sont modifiés par ce patch. Identifiant CSB du template stable ; version canonique incrémentée.
- Les autres champs de visibilité hors table et les templates Armure/Objet/Machine ne sont pas modifiés : leur comportement devra être observé séparément si de nouvelles erreurs surviennent.
- Tests structurels GitHub et test réel BAC requis ; ne pas synchroniser les armes du monde tant qu'une fiche test ne s'ouvre pas sans erreurs ciblées et que les conditions de visibilité des trois champs n'ont pas été vérifiées.

## v1.7.40 — PJ v3.81 : types numériques sécurisés dans les tableaux d'équipement (BAC)

- Corrige quatre expressions de lecture dans le raccourci des armes et l'inventaire d'armures : portée (allonge), cooldown, bonus DEF actif et seuil de FOR du trait Lourd. CSB 6.1.2 pouvait recevoir `undefined` ou une chaîne dans ses opérations numériques (`addScalar` / `larger`).
- Utilise `fallback(...,0)` uniquement sur les valeurs de calcul manquantes, puis `number(...)` pour les champs numériques exprimés en chaînes ; conserve les valeurs présentes et leurs effets, y compris le trait Lourd et le bonus d'amélioration de DEF.
- Ne change ni les jets d20, ni les mécaniques d'attaques, dégâts, PA, repos, équipement, ni les données existantes des PJ. Template CSB PJ v3.81 (identifiant stable, version unique incrémentée) ; anciens templates conservés.
- Test statique avec émulation ciblée ; **la validation réelle dans BAC-à-SABLES sur Foundry v14 / CSB 6.1.2 est obligatoire** avant synchronisation des PJ et du monde de campagne. Voir `VALIDATION.txt`.

## v1.7.39 — Hotfix PJ v3.80 : compétences de nouveau au clic d20

- Les versions v3.75 à v3.79 avaient introduit un sélecteur de mode dans les 23 jets de compétence et Focus, bloquant les clics constatés dans BAC.
- Le template PJ v3.80 rétablit **exactement** les 22 rollMessages d20 directs de la v3.74, plus un jet Focus direct. Il retire provisoirement le dialogue Faire 10 / Faire 20 des boutons pour privilégier des jets fiables.
- Huit boutons Artisanat récupèrent l'icône de dé `dice-d20`.
- Les autres fonctions et le bandeau horizontal restent inchangés.
- Le Template Manager 1.7.39 installe le PJ 3.80 ; il faut le tester sur un PJ en BAC avant synchronisation globale. Voir `VALIDATION.txt`.

## v1.7.38 — PJ v3.79 : jets de compétences et bandeau horizontal

- Corrige les 23 déclencheurs de jets de compétences, Artisanats, Connaissances, raccourcis et Focus : les deux saisies CSB (mode d20 / Faire 10 / Faire 20 et bonus/malus) sont désormais des prompts autonomes, avec des délimiteurs valides.
- Corrige la structure incorrecte des expressions historiques sans toucher aux calculs de total et aux cartes de jet.
- Regroupe PV / DEF / INIT / PA restantes / FOCUS dans un unique bandeau **horizontal**, en pleine largeur juste avant les onglets, avec repli automatique sur fenêtre étroite.
- Version canonique PJ v3.79, identifiant CSB inchangé, anciennes versions conservées. Installation via Template Manager v1.7.38.
- Contrôle statique dans GitHub Actions ; **test réel Foundry v14 + CSB 6.0.2 nécessaire** dans BAC-à-SABLES avant toute synchronisation des fiches en campagne. Voir `VALIDATION.txt`.

## v1.7.37 — PJ v3.78 : barème de repos proportionnel

- Mauvaise nuit : maximum du DV du **dernier niveau acquis** dans l'historique ; nuit normale : **1/3 des PV max** ; camp sûr : **1/2 des PV max** (fractions arrondies vers le bas) ; refuge véritable : PV restaurés au maximum.
- Aucun DV valide dans l'historique : aucun soin pour la mauvaise nuit, et avertissement explicite au joueur/MJ plutôt qu'un DV supposé.
- Boutons de repos, PV max, règles de progression, attaques, Focus et inventaire préservés. Le template PJ v3.78 est dans le registre canonique ; v3.77 conservée.
- **Installer** H0D Template Manager v1.7.37 puis **Installer/mettre à jour** le template PJ v3.78 dans le gestionnaire. Tester sur une copie BAC et sauvegarder avant toute synchronisation des personnages existants.
- Le barème peut faire récupérer davantage en mauvaise nuit qu'en nuit normale à bas niveau : non ajusté sans accord.

## v1.7.36 — PJ v3.77 : refonte ergonomique distribuée dans Foundry

- Fiche PJ v3.77 désormais **canonique** (registres/ZIP/Release) ; anciennes versions v3.74 et v3.75 conservées.
- Bandeau compact PV / DEF / Initiative / PA restantes / Focus ; raccourcis d'attaque et actions Focus prioritaires.
- Totaux cliquables des compétences, Artisanats et Connaissances placés près de leurs noms. Les modes d20, Faire 10 et Faire 20 de v3.75 restent disponibles dans la fenêtre de jet.
- Panneaux secondaires repliables ; monture refermée par défaut ; champs techniques réservés à l'édition MJ.
- **Installation :** mettre à jour H0D Template Manager v1.7.36 dans Foundry, installer le template PJ v3.77 avec le gestionnaire, puis tester le rendu et les permissions en BAC-à-SABLES. Synchroniser les Actors existants **uniquement après snapshot de sécurité** et confirmation des tests.
- Aucun changement des règles de PV, charge, repos, dépense de PA ni de progression. Voir `proposals/RAPPORT-PJ-v3.75-ergonomie.md` pour l'audit détaillé, les risques et les tests.

## v1.7.35 — Famille de munition Javelot distincte

- Modèles H0D_Arme **v2.9** et H0D_Objet **v3.0** : nouveau choix `Javelot` pour ne plus mélanger les javelots, les flèches et les billes de fronde.
- Identifiants de modèles inchangés. Nouvelle option uniquement : aucun champ, dégât, classe d'arme ou Actor existant n'est remplacé par l'installation.
- Le suivi de récupération après combat reconnaît aussi la famille `Javelot`, avec les taux déjà utilisés pour les autres projectiles, sans nouvelle probabilité.
- Après installation des nouveaux modèles, **migrer explicitement** les valeurs de l'arme Javelot de chasse et du lot de javelots sur les acteurs concernés, après sauvegarde. Le module ne migre pas automatiquement les inventaires.
- Les paramètres de la Fronde de chasse restent **inchangés**, car les versions Fer-Hom et Catalogue divergent et nécessitent une décision MJ.

## v1.7.34 — Fiche PJ v3.75 : jets uniformisés

- **Compétences, Artisanats et Connaissances** : clic sur « Total / jet » (ou le résultat du raccourci) → un seul dialogue CSB avec **Mode de test** (Lancer le d20 / Faire 10 / Faire 20) et **Bonus / malus situationnel** (signé, défaut 0).
- Le mode choisi détermine la base réellement évaluée : **1d20**, **10** ou **20**. Faire 10/20 n'effectue aucun jet de d20 et ne crée pas de 20 naturel. Le bonus/malus temporaire n'est **pas enregistré** sur la fiche.
- Suppression des **46 boutons** Faire 10 / Faire 20 dans les raccourcis, compétences principales, huit Artisanats et tableau dynamique des Connaissances. Les quatre en-têtes 10/20 des tableaux fixes sont également retirés pour laisser la colonne **Total / jet** accessible.
- Ajout d'un jet direct à la ligne **Focus** du tableau des compétences ; les actions de scan conservent leurs propres jets et formules.
- Cartes de chat existantes conservées, avec affichage du mode, de la base et du modificateur situationnel. Rappel des restrictions de Faire 10/20 sur la carte ; le MJ décide si les conditions sont réunies.
- Les formules de compétence, les rangs, les bonus d'origine, les dons, les équipements et les bonus divers existants sont conservés ; identifiant du template PJ inchangé (`uympqkQiS6MHHmIx`). Version CSB du template : **3.75**.
- Installation sur Foundry v14 / CSB 6.0.2 : effectuer un **Snapshot de sécurité**, installer le template, puis valider sur BAC-à-SABLES les jets avec un compte joueur (en particulier les lignes de Connaissances dynamiques et les modes Faire 10/20). Validation en jeu **non encore effectuée**.

---

## v1.7.33 — Jetons de Reconnaissance (type Ressource)

- Ajout du type `Jeton` au sélecteur `H0D_Ressource_Type` du template Ressource v2.6 (ID stable `H0DResTpl0000001`).
- Un jeton reste une Ressource empilable avec quantité et charge nulles ; son paiement est géré par H0D Loot, sans conversion automatique en matériaux.
- Aucun Item existant ni stock marchand n'est modifié automatiquement par l'installation. Vérifier le template dans Foundry v14 BAC-à-SABLES avant déploiement en campagne.

## v1.7.32 — Audit final et H0D Catalogue

La barre d'outils possède désormais un bouton distinct **Audit final**, situé après **Migrer données sûres**. Il est désactivé au lancement. Il devient disponible **uniquement après une synchronisation, réparation d'équipement ou migration sûre ayant réalisé au moins une modification**, et reste disponible après un rechargement du monde. Le clic lance un audit complet, puis propose facultativement l'**export du même rapport JSON**. Un « Refaire l'audit » classique ne consomme pas ce marqueur. L'installation des templates continue d'auditer silencieusement, sans demander de fichier.

**H0D Catalogue est une source de contrôle optionnelle**, non une deuxième installation de template. Lorsque le module est actif, son API `getDefinition()` permet de vérifier les Items créés par H0D Equipment Builder qui possèdent les flags `generated`, `catalogKey` et `sourceTemplateId`. Aucun matching par nom n'est effectué. La section « H0D Catalogue — équipements » distingue les références exactes, les écarts et les cas exclus.

Le bouton séparé **Actualiser depuis Catalogue** demande confirmation et détaille les propriétés ciblées. Il n'écrit que les champs mécaniques explicitement listés pour les armes et armures dont la référence est finalisée. Les fiches d'objets, ressources, stocks, les armes-machines et les références non validées restent en lecture seule ; aucune modification des équipements sans clé. Tous les champs individuels (PV/états, quantité, munitions restantes, emplacement, noms, bonus personnels, améliorations, traits) sont conservés. Sauvegarde interne avant écriture ; aucune exportation JSON automatique.

Les référentiels historiques armes et armures restent accessibles pour les équipements qui n'ont pas été créés par Equipment Builder. Une valeur de Catalogue qui entre en conflit avec une personnalisation mécanique parmi les champs allowlistés n'est remplacée **qu'après confirmation explicite** ; contrôle d'abord dans BAC-à-SABLES.

---

## v1.7.31 — Audit automatique après installation canonique

Désormais, les actions **Installer/mettre à jour** (tous les templates) et **Mettre à jour** (un seul template) relancent immédiatement l'audit complet du monde après l'écriture, actualisent les compteurs et les candidats à migration sûre, et ne proposent **aucun export du rapport**.

Les mises à jour restent distinctes de **Synchroniser le monde** : aucune valeur de PJ, de créature ou de machine n'est écrasée par une migration automatique. Si le premier audit interne n'existe pas encore, il est sauvegardé dans les flags des fiches (sans fichier JSON). Le bouton manuel **Audit monde / Refaire l'audit** conserve sa fenêtre de proposition d'export.

En cas d'échec d'audit, la mise à jour n'est pas annulée : le manager signale l'échec et invite à relancer l'audit manuellement. Tests automatisés présents ; validation BAC en Foundry v14 à effectuer.

---

## v1.7.30 — Template Actor Conteneur v1.0

- Ajout du nouveau template canonique **H0D_Actor-template-conteneur v1.0** (ID stable `H0DContActor0001`) au registre du Template Manager, à son installation, à ses audits et à la synchronisation des Actors.
- Fiche CSB indépendante des PJ, créatures et machines ; champs **Fonction du conteneur** (Butin / Marchand / Réserve), propriétaire narratif, état d'accès narratif et description.
- Token lié par défaut à l'Actor afin de préparer un coffre réutilisable. **Aucune propriété d'encombrement**, aucun objet automatiquement injecté et aucune modification des fiches existantes.
- **Limite de cette étape** : ce template est une base de données et d'interface. Les fonctions de récupération et d'achat des coffres seront apportées ensuite par H0D Loot ; les modes et états restent informatifs tant qu'ils ne sont pas pris en charge par ce module.
- Création de nouvelles fiches et comportement du template CSB à tester dans Foundry v14. Les contrôles de schéma et de registre sont automatisés.

## v1.7.29 — Audit, sauvegardes internes et diagnostics
- Le premier audit enregistre silencieusement un état initial des fiches H0D gérées dans des flags séparés des cycles de maintenance, sans export JSON. Cet état reste disponible après reconnexion ; les compendiums ne sont pas inclus dans cet état initial.
- « Snapshot de sécurité » est le seul déclencheur d'export JSON de sauvegarde.
- « Restaurer données » propose le dernier cycle de maintenance ou l'état initial du premier audit.
- Audit plus rapide : composants de templates analysés une fois par famille, et non par fiche.
- Comparaison structurelle des barres Actor, insensible à l'ordre des propriétés JSON ; le rapport indique les clés réellement divergentes.
- Export du rapport d'audit uniquement sur validation explicite de la fenêtre.
- « Synchroniser le monde » reste accessible ; les actions de réparation/migration sont conditionnées aux candidats du dernier audit.
- Validation en jeu sur Foundry requise, notamment sur les performances et les opérations de restauration.

## v1.7.28 — Snapshot avant audit et vérification du manager

- L’audit global exporte un snapshot JSON avant de calculer son rapport (y compris audit final). Si le snapshot échoue, l’audit est annulé.
- La barre d’actions place « Snapshot de sécurité » avant « Audit monde ».
- « Synchroniser le monde » conserve le dernier cycle restaurable lorsque la sélection ne contient aucun document.
- Tests automatisés renforcés pour l’ordre snapshot/audit, la synchronisation et la sauvegarde interne. Validation en serveur Foundry à réaliser séparément.

# H0D Template Manager — v1.7.47

## v1.7.26 — Bonus des Dons sur les Artisanats

- Template **Don/Talent v2.6** : portée « un artisanat » ou « tous les artisanats », choix parmi les huit spécialités, bonus fixe ou dépendant des niveaux de classe. La case « Actif » contrôle le bonus.
- Template **PJ v3.74** : les huit totaux d'Artisanat ajoutent les bonus des Dons actifs, ciblés ou globaux, sans modifier les rangs, les bonus d'origine ni les autres compétences.
- Les Connaissances conservent leur tableau dynamique et leur mécanisme de bonus ciblés préexistant.
- Les identifiants des templates restent stables ; mise à jour des templates et migration sûre des versions conseillées après installation.

## v1.7.25 — Cartes d'attaque unifiées

Le moteur **H0D — Attaques** utilise désormais la même famille de cartes de chat que les attaques lancées depuis les fiches PJ : `h0d-chat-card h0d-chat-attack`.

Le rendu est commun aux trois types d'Actor :
- PJ : `h0d-chat-pj`
- Créature / PNJ / Faction : `h0d-chat-creature`
- Machine : `h0d-chat-machine`

La carte principale affiche le même squelette : **arme**, attaquant/cible, **Résultat**, **Verdict**, **Dégâts**, effet éventuel, métadonnées puis un bloc **Détails du jet** repliable. Le vieux bloc clair en styles inline est supprimé.

Le message privé de **détail MJ** (DEF / marge / verdict) utilise lui aussi une carte H0D moderne au lieu d'un simple bloc HTML.

### Ancienne macro « H0D — Attaques ennemi »

L'ancienne macro officielle v1.1 contenait encore une copie complète du vieux moteur, donc elle pouvait continuer à afficher l'ancien rendu même après mise à jour du Template Manager.

À partir de 1.7.25, le manager détecte précisément cette macro par sa signature `H0D — ATTAQUES ENNEMI v1.1`, sauvegarde son ancien code dans ses flags, puis remplace sa commande par :

`game.h0dTemplateManager.openAttacks();`

Le **même bouton de hotbar** reste donc utilisable, mais il appelle désormais le moteur commun. Une macro personnelle qui ne porte pas la signature legacy officielle n'est pas réécrite.

## v1.7.24 — Interface Actor commune

Les trois templates Actor exposent désormais la même interface calculée dans `system.attributeBar` :

| Interface | Sens | PJ | Créature / PNJ | Machine |
| --- | --- | --- | --- | --- |
| `H0D_Health` | PV actuels / max | `H0D_PV_Actuels` / `H0D_PV_Max_Calc` | `H0D_Creature_PV_Actuels` / `H0D_Creature_PV_Max_Calc` | `H0D_Machine_PV_Actuels` / `H0D_Machine_PV_Max_Calc` |
| `H0D_Defense` | DEF finale | `H0D_Defense_Totale_Calc` | `H0D_Creature_DEF_Total_Calc` | `H0D_Machine_DEF_Total_Calc` |
| `H0D_Perception` | PER effective | `H0D_Skill_Perception_Total` | `H0D_Creature_Perception` | `H0D_Machine_Perception_Effective_Calc` |
| `H0D_Detection` | DET passive | `10 + H0D_Skill_Perception_Total` | `H0D_Creature_Detection_Calc` | `H0D_Machine_Detection_Calc` |

Versions canoniques : **PJ v3.73**, **Créature / PNJ v1.28**, **Machine v3.18**.

Important : le PJ possède déjà un `system.props.H0D_Defense` qui représente son bonus de défense de classe. Il n'est pas modifié. La nouvelle DEF commune est `system.attributeBar.H0D_Defense`, dans un namespace distinct.

### Consommateurs

- **H0D — Attaques** lit désormais `H0D_Defense` en priorité ; cela corrige notamment les PNJ dont `H0D_Creature_DEF_Total_Calc` n'était pas matérialisé dans `system.props` et affichait `NON COMPARÉ`.
- L'API Template Manager expose `commonStat(actor,key)`, `commonHealth(actor)` et `commonStats(actor)`.
- **H0D Token Tooltip 0.3.0** consomme la même interface pour PV / DEF / PER / DET.

### Migration / sécurité

- Les anciennes fiches passent par une migration de version sûre pour recevoir les nouvelles `attributeBar`.
- L'audit ajoute `common-interface-missing` si un Actor n'expose pas les quatre passerelles attendues.
- Un Actor déjà à la bonne version mais dont l'interface commune est incomplète devient candidat `commonInterfaceCandidates` et peut être réparé par **Migrer données sûres**.
- Les sauvegardes internes conservent maintenant aussi `system.attributeBar` pour permettre un rollback complet du cycle.
- Les anciens champs métier restent la source des calculs ; aucune formule de combat existante n'est remplacée.
- Pendant la transition, le moteur commun garde des fallbacks robustes, y compris un recalcul direct de DEF Créature / Machine / PJ lorsque les champs `...Total_Calc` ne sont pas matérialisés.
## v1.7.23 — Récupération simple des munitions après combat

Cette version ajoute une première automatisation volontairement simple de récupération des munitions physiques des PJ.

### Fonctionnement

- Au début d'un combat, le module mémorise silencieusement la quantité des Items Objet de munition possédés par les PJ engagés.
- Sont suivies en V1 les familles **Flèche**, **Carreau** et **Projectile / arme de jet**.
- À la fin du combat, si une quantité a diminué, le MJ reçoit automatiquement la fenêtre **Récupérer les munitions**.
- Le MJ choisit un seul contexte principal : **Faune**, **Faction** ou **Machines**.
- Pour chaque lot dépensé, le MJ indique combien étaient des munitions **renforcées** ; le reste est considéré standard.
- Chaque munition dépensée effectue individuellement un jet de récupération au d100.
- Les réussites sont directement remises dans `H0D_Objet_Quantite`, sans pouvoir dépasser le stock de début de combat.

| Contexte | Standard | Renforcée |
| --- | ---: | ---: |
| Faune | 75 % | 90 % |
| Faction | 60 % | 80 % |
| Machines | 25 % | 60 % |

Les bombes, cartouches, cellules et autres consommables non physiques ne sont pas concernés par cette V1.

### Anti-oubli

Si la fenêtre est fermée sans résoudre la récupération, l'opération reste enregistrée comme **en attente**. Elle est reproposée au prochain chargement du monde par le MJ responsable ou au démarrage du combat suivant.

API de secours : `game.h0dTemplateManager.recoverAmmo()`.

Cette première version suit les **Items Objet de munition** réellement utilisés dans le monde (`H0D_Objet_Munition_Active`, famille et `H0D_Objet_Quantite`) ; elle ne dépend pas du mode `Chargeur` des armes.
## v1.7.22 — Taille physique des Créatures / PNJ

Le template **Créature / PNJ v1.27** ajoute le champ `H0D_Creature_Taille` dans l'en-tête de fiche, indépendamment du niveau de Menace.

Tailles disponibles : **Infime, Minuscule, Très petite, Petite, Moyenne, Grande, Très grande, Gigantesque, Colossale**. La valeur par défaut est **Moyenne** afin de préserver les PNJ humanoïdes existants.

Le champ est une donnée de morphologie / empreinte et **ne modifie aucun calcul de DEF, d'attaque ou de dégâts** dans le template. L'empreinte Foundry de la faune générée est gérée par H0D Creature Builder 0.3.0+.

`H0D_Creature_Taille` est allowlisté comme ajout additif sûr : les anciennes fiches Créature/PNJ peuvent recevoir `Moyenne` lors de la migration de template sans altérer leurs autres valeurs. Les profils de faune générée sont ensuite synchronisés vers leur taille canonique par Creature Builder.
## v1.7.21 — Propagation sûre de la barre prototype H0D_Health

Le BAC de la v1.7.20 a confirmé que `system.attributeBar.H0D_Health` était bien installé dans les trois templates, mais a révélé que l'ancien `prototypeToken.bar1` était conservé lors d'une mise à jour d'un template déjà présent.

La v1.7.21 ferme cet angle mort sans changer les versions de structure PJ v3.72 / Créature v1.26 / Machine v3.17 :

- **Installer/mettre à jour** synchronise maintenant la barre 1 du prototype Token du template Actor ;
- l'audit marque un template comme incomplet si sa barre prototype diffère du JSON canonique ;
- les Actors existants avec une ancienne barre prototype apparaissent comme candidats de maintenance sûre ;
- **Migrer données sûres** peut corriger uniquement `prototypeToken.bar1.attribute`, même si la version CSB de la fiche est déjà canonique ;
- **Synchroniser le monde** applique également cette barre canonique aux Actors ;
- les sauvegardes internes conservent `prototypeToken.bar1` afin que la restauration du dernier cycle puisse l'annuler.

La valeur commune attendue reste `attributeBar.H0D_Health`. Aucune formule de PV et aucune propriété de gameplay n'est modifiée.
## v1.7.20 — Barre de santé commune CSB

Les trois templates Actor exposent désormais la même barre complexe CSB : **`H0D_Health`**.

| Template | Version | Value | Maximum |
| --- | --- | --- | --- |
| PJ | v3.72 | `H0D_PV_Actuels` | `H0D_PV_Max_Calc` |
| Créature / PNJ | v1.26 | `H0D_Creature_PV_Actuels` | `H0D_Creature_PV_Max_Calc` |
| Machine | v3.17 | `H0D_Machine_PV_Actuels` | `H0D_Machine_PV_Max_Calc` |

Dans les JSON CSB, les valeurs sont stockées comme formules `${...}$` avec `editable:false`. La barre 1 du prototype Token pointe également vers `attributeBar.H0D_Health`.

Aucune règle de PV n'est modifiée : la barre commune ne fait qu'exposer une passerelle homogène vers les calculs déjà existants. Les trois changements de templates sont des migrations **version seule** pour le Template Manager.
## v1.7.19 — Récupération sûre depuis backup pré-reload

Le dernier reliquat du BAC est désormais traitable sans deviner de données. Lorsqu'une fiche possède des champs manquants normalement exclus de l'allowlist, le manager peut les considérer comme sûrs uniquement si le backup historique `h0dSafeReloadBackupV2` appartient au **même UUID** et au **même template** et contient leur valeur exacte.

Les autres champs manquants restent soumis à l'allowlist additive habituelle et reçoivent uniquement leur valeur neutre canonique. La migration vérifie ensuite que toutes les valeurs récupérées ont été conservées.

Sur le snapshot BAC du 21/10, cela rend réparables les deux derniers warnings monde, **Griffes** et **Morsure** : leur catégorie `melee` et leur origine vide sont récupérées depuis le backup sûr ; les neuf autres champs manquants sont neutres et déjà allowlistés.

Les compendiums partagés restent volontairement hors migration automatique.

## v1.7.18 — Réaudit silencieux après maintenance

Après une synchronisation ou une réparation effective, le manager relance désormais automatiquement un **audit silencieux** : aucun dialogue, aucun export proposé, mais les cartes de synthèse et les boutons **Réparer équipements** / **Migrer données sûres** sont recalculés immédiatement.

Le bouton principal reste volontairement sur **Audit final recommandé** tant que le MJ n'a pas lancé lui-même le contrôle final. On sépare ainsi le réaudit technique utilisé par le moteur du véritable audit de fin de maintenance.

La migration sûre conserve son réaudit interne existant et son rapport reste utilisable immédiatement. Les actions annulées ou sans modification ne déclenchent aucun réaudit.

## v1.7.17 — Cycle de maintenance et audit final

Le gestionnaire suit désormais un flux explicite : **Snapshot de sécurité → Audit monde → maintenance → Audit final**.

- **Audit monde** devient l'entrée principale. Une fois terminé, il propose immédiatement d'exporter le rapport JSON déjà calculé ; aucun second audit n'est relancé pour cet export.
- Le bouton séparé **Exporter audit** est retiré de la barre. L'API `exportAudit` reste disponible pour compatibilité ; appelée seule, elle effectue toujours un audit frais avant export.
- Toute opération qui modifie réellement le monde invalide le dernier audit visible et transforme le bouton principal en **Audit final recommandé**.
- **Réparer équipements** et **Migrer données sûres** ne sont proposés qu'à partir d'un audit courant.
- **Exporter snapshot** devient **Snapshot de sécurité**. Il reste manuel et ne rend pas l'audit obsolète.
- **Restaurer dernier cycle** devient **Restaurer données** pour refléter précisément la restauration des `system.props` sauvegardées.
- Le bouton **Fermer** est retiré : la fermeture native de la fenêtre Foundry suffit.
- Le réaudit interne effectué après une migration reste un contrôle technique ; le manager conserve ensuite la possibilité d'exécuter un **audit final explicite**.

## v1.7.16 — Perception, détection passive et capteurs spécialisés

- Créature / PNJ v1.25 : Perception dédiée, jet actif, DET = 10 + PER, portée normale et sens spécial optionnel.
- Machine v3.16 : Perception de base, modificateur temporaire, PER effective, DET et portée normale.
- L'état Aveuglée applique -4 à la Perception machine.
- Les composants actifs peuvent contribuer à la Perception générale ; leur destruction ou détachement retire ce bonus.
- Pièce détachable v2.7 : capteurs spécialisés avec mode, cible, portée et bonus éventuel de PER générale.
- Le PJ reste volontairement en v3.71 : sa compétence Perception existante suffit.

## v1.7.15 — Faire 10 / Faire 20

Le **PJ v3.71** ajoute deux commandes compactes à côté des compétences : **10** et **20**. Elles sont disponibles dans le tableau détaillé, pour les huit Artisanats, les Connaissances et les raccourcis de compétence de l’onglet Personnage.

Ces commandes ne lancent aucun dé : elles publient directement dans le chat **10 + bonus** ou **20 + bonus**. Le jet normal reste inchangé.

La fiche ne bloque pas artificiellement l’action : elle rappelle les conditions de d20 Modern et laisse le MJ confirmer si la situation permet réellement de faire 10 ou 20. Faire 20 indique aussi qu’il ne s’agit pas d’un 20 naturel.

Aucun nouveau champ de données n’est introduit. Après installation du template v3.71, les PJ existants sont des candidats **version seule** pour la migration sûre ; aucune valeur locale n’a à être reconstruite.

## v1.7.14 — Compétences PJ : Artisanat et Réparation séparés

Le **PJ v3.70** introduit la refonte validée des compétences. **Réparation** reste une compétence autonome ; **Artisanat** possède désormais huit spécialités indépendantes : Chimique, Électronique, Mécanique, Pharmaceutique, Structurel, Arts visuels, Écriture et Autre.

Les statuts de compétence de classe sont calculés depuis les classes possédées selon le mapping validé. Le Héros Dévoué ne reçoit plus Technologie automatiquement. « Artisanat — Autre » n’est jamais automatique.

La colonne **Orig.** stocke séparément le +1 permanent éventuellement acquis via occupation/origine. Elle est volontairement indépendante du statut de classe actuel : un multiclassage ultérieur ne crée donc jamais de +1 rétroactif. La case **M** continue de représenter une acquisition permanente du statut de compétence de classe.

La migration vers v3.70 ajoute uniquement les nouveaux champs manquants avec des valeurs neutres. Elle **ne transforme pas** les anciens rangs de Réparation en rangs d’Artisanat et **ne déduit pas** les bonus d’origine des prétirés ou des occupations : ces choix restent explicites.

**Test BAC conseillé :** installer le template v3.70 → Audit monde → snapshot → Migrer données sûres → nouvel audit. Vérifier ensuite un PJ de chaque classe, les plafonds/coûts de rangs, les huit Artisanats, les trois raccourcis de compétence et le passage de niveau/rollback.

## v1.7.13 — Correctif d’annulation de niveau

**Annuler le dernier niveau** restaure maintenant la table de progression à l’identique. Le module supprime d’abord la dynamicTable actuelle puis réinjecte la sauvegarde, ce qui empêche la dernière ligne de survivre au rollback par fusion d’objet Foundry/CSB.

Aucun template n’est modifié : après mise à jour du module sur le BAC, il suffit de refaire le test **niveau 2 → niveau 3 → Annuler le dernier niveau**. Le résultat attendu est exactement l’historique de deux lignes, sans suppression manuelle.

## v1.7.12 — Passage de niveau en un clic

Le **PJ v3.69** remplace le passage de niveau manuel par un flux court :

1. choisir la classe de héros du nouveau niveau ;
2. cliquer sur **VALIDER LE NIVEAU** ;
3. confirmer.

La fiche lance ensuite le DV et écrit automatiquement la nouvelle ligne dans `H0D_Skill_Progression`, en mémorisant le modificateur d’INT de ce niveau. Elle resynchronise les rangs de classe, renouvelle les points d’action, remet les dégâts non létaux à zéro et restaure les PV au maximum.

L’onglet **Technique** conserve l’historique détaillé et permet au MJ de corriger une ligne. Les compteurs de classes sont maintenant une synthèse technique, plus une saisie joueur. Un bouton permet de resynchroniser les rangs depuis l’historique et un autre de restaurer la sauvegarde précédant le dernier passage de niveau.

Les blessures graves et notes narratives ne sont pas supprimées par le soin complet.

**Test BAC conseillé :** utiliser une copie d’un PJ niveau 2, choisir une autre classe pour le niveau 3, valider, puis vérifier la ligne d’historique, les rangs de classe, le DV, les points de compétence, les PV, les PA et les calculs dérivés. Tester ensuite **Annuler le dernier niveau** sur cette copie.

La validation des migrations a aussi été affinée : les recalculs automatiques de CSB ne déclenchent plus de faux messages « valeurs locales modifiées ».

## v1.7.11 — Confort MJ et améliorations automatisées

Cette version cible directement les besoins remontés en partie :

- le **DD des capacités des PNJ/créatures** est visible dans le bloc Combat du template Créature v1.24 ; un rappel du DD conseillé par Menace est affiché à côté ;
- la macro **H0D — Attaques** garde les attaques des PJ publiques, mais les attaques de Créatures/PNJ/Factions et de Machines deviennent **entièrement privées MJ** ;
- les trois emplacements d'amélioration des **armes v2.8** et **armures v2.0** possèdent désormais un **Type** et une **Valeur** indépendants du Rang ;
- les bonus numériques compatibles sont appliqués automatiquement par le **PJ v3.68**. Pour les armes : Attaque / Dégâts. Pour les armures actives : DEF, Initiative, sauvegardes, Vitesse, PV max et compétences ;
- les champs numériques déjà présents sur les **Dons/Talents v2.5** étaient déjà agrégés par le PJ ; ils restent inchangés et sont maintenant couverts par un test de non-régression.

**Important pour les données existantes :** le manager ne tente pas de deviner un bonus à partir du nom ou du texte d'une amélioration. Après migration, les nouveaux champs commencent à **Type = Aucun** et **Valeur = 0**. Il suffit ensuite de renseigner, par exemple, `Bobine de tension · Rang 1 · Attaque · +1` ou `Plaques renforcées · Rang 1 · Défense · +1`.

Le migrateur corrige aussi le cas rencontré sur le serveur officiel : une fiche **ancienne + incomplète** est désormais traitée en **une seule passe** (reload de version, restauration des valeurs locales, puis ajout strictement allowlisté des nouveaux champs neutres).

**Ordre conseillé sur le BAC :** mettre à jour le module → installer les templates → Audit monde → snapshot → Migrer données sûres → nouvel audit → tester une attaque PJ, une attaque PNJ/Machine et une arme/armure améliorée.

## v1.7.10 — Dernière passe additive sûre du monde

Le migrateur `additive-safe` étend son allowlist aux champs manquants dont la valeur canonique par défaut est neutre, validés sur l'audit BAC post-1.7.8 : métadonnées d'objets, cible personnalisée des dons/talents, champs descriptifs d'armes/armures et emplacements d'amélioration.

Sur l'audit de référence, cette règle sélectionne exactement **50 fiches sur 52 warnings**. Les deux armes monde **Griffes** et **Morsure** restent volontairement exclues car leur catégorie et leur origine sont absentes et nécessitent un vrai choix de données.

La migration continue d'ajouter uniquement les clés allowlistées absentes, avec les valeurs par défaut lues depuis le template canonique, sans écraser les propriétés existantes. Sauvegarde interne, vérification post-écriture et rollback restent actifs.

## v1.7.9 — Affichage SRD des Pillards Rouges

Le template Créature **v1.23** rend le panneau des six scores de caractéristiques `FOR/DEX/CON/INT/SAG/CHA` visible aussi sur les **Pillards Rouges ordinaires** (en plus des Caravanes Libres et des PNJ héroïques). Il affiche les scores enregistrés par **Faction Builder v0.6.0**. Aucun champ ou formule de combat n'est modifié : PV, DEF, attaques, jets, sauvegardes et équipements conservent leurs comportements.

**Installation volontaire dans Foundry :** mettre à jour le Template Manager vers v1.7.9, installer le template Créature v1.23 puis **synchroniser les Actors** après snapshot de sécurité. Pas de migration automatique ; le nouveau catalogue Pillards Rouges est chargé séparément via Faction Builder v0.6.0.

## v1.7.8 — Migration additive directe et audit frais
Les migrations `additive-safe` sur une fiche déjà à la version canonique n'utilisent plus `reloadTemplate()`. CSB 6 ne recréant pas les propriétés absentes dans ce cas, le manager ajoute désormais directement et uniquement les clés allowlistées manquantes, avec les valeurs par défaut lues dans le template canonique.

Chaque fiche reçoit toujours une sauvegarde interne avant tentative. Les propriétés existantes sont vérifiées après écriture et un échec déclenche un rollback exact des `system.props` capturées avant l'opération. Les vraies migrations de version continuent d'utiliser `reloadTemplate()`.

**Exporter audit** exécute désormais systématiquement un nouvel audit avant de générer le JSON, au lieu de pouvoir réexporter un audit mémorisé.

## v1.7.7 — Correction du dialogue de fin de migration
La fenêtre de bilan utilise désormais l'API Foundry v14 adaptée aux dialogues informatifs à bouton unique. Si le bouton **Migrer données sûres** est encore visible à partir d'un audit ancien alors qu'il n'existe plus de candidat réel, une fenêtre l'indique explicitement et force un réaudit de l'interface.

Aucun périmètre de migration, template ou calcul n'est modifié.

## v1.7.6 — Bilan explicite de migration
Après **Migrer données sûres**, le Template Manager exécute le réaudit puis ouvre une fenêtre de résultat persistante. Elle indique clairement si la migration a réussi ou demande une vérification, avec le nombre de fiches migrées, les erreurs, les candidats sûrs encore présents et les warnings du monde restants.

Le toast de fin est également plus explicite. Aucun template, calcul, référentiel ou périmètre de migration n'est modifié par cette version.

## v1.7.5 — Migration sûre des champs additifs déjà en version canonique
Le bouton **Migrer données sûres** détecte désormais les armes et armures auxquelles il manque uniquement des champs d'amélioration explicitement autorisés, même lorsque leur `templateSystemUniqueVersion` est déjà canonique. Ce cas apparaissait dans les audits comme `missingOnly` et échappait auparavant à la migration.

La migration conserve les propriétés locales existantes, les dynamicTables et les propriétés legacy, crée une sauvegarde interne avant chaque fiche, puis vérifie après `reloadTemplate()` que les champs attendus ont réellement été ajoutés. Un échec est isolé et n'est pas retenté en boucle. Le triage d'audit classe désormais correctement ces fiches en **Ajout sûr**.

**BAC / production :** mettre à jour le module, lancer **Audit monde**, exporter un snapshot de sécurité, lancer **Migrer données sûres**, puis relancer l'audit. Les autres `missingOnly`, les mixes non autorisés, les armes-machines et les compendiums restent exclus. Aucun template, calcul d'attaque ou règle de jeu n'est modifié.

## v1.7.4 — Scores SRD visibles pour le Conseil héroïque
Le template Créature **v1.22** étend uniquement le panneau des scores SRD aux **PNJ héroïques** (flag de données `H0D_Creature_Statut_PNJ = Héroïque`) en plus des Caravanes Libres ordinaires. Le libellé affiche **PNJ Héroïque · Niveau 4 · Menace / CR 4** au lieu de présenter le Conseil comme ordinaire.

Les six dés de caractéristiques, champs MOD, formules d'attaque, PV, DEF, sauvegardes, inventaire et template PJ restent inchangés. Installe le template v1.22 puis synchronise les Actors via le Template Manager après snapshot du monde. Cette modification est liée au **Faction Builder v0.4.0**, qui crée/adopte les neuf membres du Conseil en tant que PNJ uniques.

## v1.7.3 — Affichage du niveau PNJ distinct de la Menace / CR
Le template Créature **v1.21** complète le panneau spécifique aux **Caravanes Libres** : l'indication **PNJ ORDINAIRE · NIVEAU N · MENACE / CR M** affiche les deux informations séparément. Pour les profils ordinaires SRD de CR 1–4, le Faction Builder v0.3.2 utilise **niveau PNJ = CR + 1**. Le bonus +1 aux caractéristiques est donc gagné dès **Menace 3 / niveau 4**. Le panneau Scores SRD et les dés cliquables des versions précédentes ne changent pas.

Aucune modification des autres créatures, des calculs de combat, des sauvegardes, de la macro H0D — Attaques ni du template PJ. Mettre à jour le Template Manager, installer le template Créature v1.21 dans le monde, puis **synchroniser les Actors** après snapshot. Harmoniser ensuite les Caravanes déjà générées avec le bouton dédié du Faction Builder v0.3.2.

## v1.7.2 — Scores de caractéristiques pour les Caravanes Libres
Le template Créature **v1.20** ajoute un petit panneau **« SCORES SRD · CARAVANES LIBRES »**, visible uniquement sur ces membres de faction. Il affiche les valeurs brutes FOR/DEX/CON/INT/SAG/CHA, telles que **15/14/13/12/10/8** (réparties selon le métier), distinctes des modificateurs déjà éditables et des dés de jet livrés en v1.19. Les scores sont calculés/générés par **H0D Faction Builder v0.3.1**, qui synchronise aussi le modificateur quand un score est édité dans la fiche. La formule de modificateur est la même que sur les PJ : floor((score−10)/2).

**Installation :** mettre à jour le Template Manager 1.7.2 et le Faction Builder 0.3.1 ; **exporter un snapshot du monde** puis **installer le template Créature v1.20 et synchroniser les Actors** dans le Template Manager. Lancer ensuite le Faction Builder et sélectionner **« Corriger vers les scores SRD »** pour convertir les Caravanes générées par v0.2.1 ou v0.3.0, si leurs valeurs ne sont pas personnalisées.

Aucune modification aux six anciens champs numériques MOD, aux dés, aux créatures non Caravanes, à la fiche PJ ou au moteur H0D — Attaques.

## v1.7.1 — Jets de caractéristiques des Créatures et Factions

Le template Créature passe en **v1.19**, en conservant son identifiant et ses formules de combat. Une deuxième ligne discrète sous les champs FOR, DEX, CON, INT, SAG et CHA propose **Jet FOR / Jet DEX / ...** avec le dé cliquable, exactement comme les jets **1d20 + modificateur** du SRD / des fiches PJ H0D.

**Installation :** après la mise à jour du module, aller dans H0D — Template Manager, installer / mettre à jour le template Créature v1.19, exporter un snapshot de sécurité, puis synchroniser **Actors** pour actualiser les fiches existantes. Le gestionnaire ne synchronise pas automatiquement les fiches. Leurs statistiques, capacités et équipements ne sont pas réinitialisés par l'ajout de boutons.

Les nouveaux modificateurs des **14 Caravanes Libres** et la migration prudente des fiches déjà générées sont livrés séparément par H0D Faction Builder v0.3.0. Le Creature Builder ne change pas.

## v1.7.0 — H0D — Attaques (macro universelle, sans risque sur l'ancienne)

Nouveau moteur séparé `scripts/h0d-attacks.js` dérivé **directement de la macro « H0D — Attaques ennemi » v1.1 exportée du monde Foundry**. À l'ouverture du monde, le Template Manager crée seulement si absente la macro **H0D — Attaques**, qui lance `game.h0dTemplateManager.openAttacks();`. **La macro « H0D — Attaques ennemi » existante est conservée, jamais renommée, effacée ou mise à jour**. Une éventuelle macro déjà nommée « H0D — Attaques » est elle aussi laissée intacte.

Prise en charge : Machines (comme v1.1), Créatures et membres de factions/PNJ (comme v1.1), **PJ** (nouveau : attaque BBA + caractéristique + taille + encombrement + bonus équipement/dons/talents/arme, dégâts avec bonus propres au PJ selon le template PJ v3.67). La détection des PJ n'altère pas les deux branches historiques. Sélectionner **un token**, cibler éventuellement **un token**. Le lanceur utilise le même sélecteur d'armes, le modificateur situationnel, le chat public et le détail privé MJ.

**Important :** comme l'ancienne macro v1.1, ce lanceur **n'applique pas automatiquement les dégâts aux cibles** et **ne consomme pas automatiquement les munitions**. Il ne remplace pas les boutons d'attaque de la fiche CSB ni leurs éventuelles fonctions de consommation/critique. Le fonctionnement des cooldowns est celui de v1.1. Seules les **armes embarquées** sont actuellement proposées, pas les capacités textuelles non converties en Items d'arme. Le résultat doit être testé dans un monde BAC (Machine, PNJ, Créature, PJ) avant de remplacer la macro de raccourci utilisée en séance.

## v1.6.8 — Carte d’attaque PJ corrigée

La mise en page du résumé des attaques est stabilisée : les libellés gardent une largeur suffisante même lorsqu’une arme possède un **Effet** très long. Les calculs restent inchangés.

## v1.6.7 — Historique de progression PJ corrigé

La fiche PJ canonique passe en **v3.67**.

L’historique par niveau visible par les joueurs utilise maintenant des tables CSB natives, avec huit colonnes correctement alignées. Les anciennes données de niveau restent reconnues même si leur valeur est stockée sous forme de texte. L’édition reste réservée à l’onglet **Technique**.

## v1.6.6 — Correction du template Créature

Le template Créature passe en **v1.18**.

Trois formules de visibilité incompatibles avec **Custom System Builder 6.0.2** ont été corrigées. Le cas le plus visible concernait les Actors de type **Faction**, qui pouvaient être générés mais dont la fiche refusait de s’ouvrir avec l’erreur `Unexpected operator { (char 2)`.

## v1.6.5 — Progression technique réservée au MJ

La fiche PJ canonique passe en **v3.66**.

La table de progression par niveau est désormais éditable uniquement dans l’onglet **Technique**. La vue joueur conserve un historique calculé en lecture seule. Le bloc **Détail technique** et la **Synthèse de progression** sont également clarifiés avec des libellés explicites.

## v1.6.4 — Barre d’actions réorganisée

Les commandes opérationnelles sont maintenant affichées en premier, puis **Audit monde**, **Exporter audit** et **Exporter snapshot** juste avant **Restaurer dernier cycle**.

## v1.6.3 — Paramètres techniques réservés au MJ

La fiche PJ canonique passe en **v3.65**.

Les corrections manuelles visibles dans les onglets joueur deviennent des valeurs **en lecture seule**. Leur édition est centralisée dans **Technique → Paramètres MJ — Ajustements manuels** : Accès Focus, DEF divers, sauvegardes divers, bonus divers des compétences, ajustement des points de compétence et ajustement des PV max.

Les champs de jeu et de progression normaux restent éditables par les joueurs : caractéristiques, rangs, classes, progression par niveau, PV actuels, points d’action, notes, raccourcis, inventaire et monture.

Aucune formule de calcul ni règle de jeu n’est modifiée.

## v1.6.2 — Correction du bloc Focus PJ

La fiche PJ canonique passe en **v3.64**.

- le bloc **FOCUS** de l’onglet Personnage conserve les quatre actions : Scan rapide, Scan complet, Scan concentré et Marquer une pièce ;
- **Accès** et le **bonus Focus total** restent visibles dans ce bloc ;
- **Rangs**, **Classe / occupation**, **bonus automatique**, **Divers** et **Total** sont désormais gérés dans une ligne **Focus** de la table détaillée des compétences ;
- aucun jet Focus générique n’est ajouté dans la table des compétences : les jets restent exclusivement dans le bloc FOCUS ;
- le champ **Accès Focus** est conservé pour un futur branchement mécanique.

## v1.6.1 — Simplification de la fiche PJ

La fiche PJ canonique passe en **v3.63**. Cette passe vise uniquement l'ergonomie et le nettoyage :

- suppression de **Rite accompli** ;
- suppression de la case **Bonus situationnel** sous les sauvegardes, qui n'alimentait aucun calcul ;
- le bloc **Focus** conserve ses valeurs de compétence et uniquement les trois jets de scan (rapide, complet, concentré) ;
- retrait du jet **Marquer une pièce** de ce bloc ;
- ajout d'un avertissement visuel en tête de l'onglet **Technique** ;
- retrait du champ legacy visible **ANCIEN CHAMP DONS / TALENTS**.

Les anciennes propriétés présentes sur les personnages ne sont pas supprimées de force lors de la migration : elles peuvent rester comme données legacy invisibles. Les calculs de sauvegarde, de rangs et de bonus Focus sont inchangés.

## Essai v1.2.2 — détails de jets compacts

Cette passe conserve le moteur de jets de la 1.2.1 et réduit uniquement le rendu des attaques : le volet **Détails du jet** explique désormais le calcul du résultat au lieu de recopier les propriétés de l’arme. Les trois templates Actor deviennent **PJ v3.60**, **Créature v1.16** et **Machine v3.11**.

## Essai v1.2.1 — cartes de jets H0D

Cette branche part strictement de la base stable **v1.2.0** et ne modifie pas la logique de sécurisation, d’audit, de snapshot ou de migration. Elle ajoute uniquement la nouvelle présentation des jets dans le chat et met à jour les trois templates Actor qui émettent ces jets : **PJ v3.59**, **Créature v1.15**, **Machine v3.10**.

Les cartes partagent désormais le même langage visuel Horizon : résultat prioritaire, type de jet clairement identifié, bonus visibles, puis détail repliable. Les calculs d’attaque, ciblage, DEF privée MJ, munitions, critiques, cooldowns et formules existantes sont conservés.

Gestionnaire de templates pour **Foundry VTT 14 + Custom System Builder 6.0.2+**.

## Accès

Dans les contrôles de scène **Tokens**, bouton bouclier : **H0D — Template Manager**.

Il s'agit d'une vraie application Foundry (`ApplicationV2`) : **aucune macro de lancement n'est créée**.

## Barre d'actions

Le menu suit le cycle de maintenance recommandé :

- **Audit monde** / **Refaire l'audit** / **Audit final recommandé** selon l'état du monde ;
- **Snapshot de sécurité** ;
- **Installer/mettre à jour** ;
- **Synchroniser le monde** ;
- **Réparer équipements** — activé après audit lorsqu'un écart mécanique réparable est détecté ;
- **Migrer données sûres** — activé après audit pour les candidats autorisés ;
- **Restaurer données** — restauration des propriétés sauvegardées lors du dernier cycle.

L'export du rapport n'est plus une action permanente de la barre : il est proposé à la fin de chaque audit et utilise exactement le rapport qui vient d'être calculé.

## Sécurité

Aucune migration au démarrage. Le premier **Audit monde** crée un état initial interne des fiches gérées, sans téléchargement. Le bouton **Snapshot de sécurité** est le seul export JSON de sauvegarde. Installation, synchronisation et réparation ne déclenchent pas de snapshot externe automatique. Les documents synchronisés/réparés conservent jusqu'à 5 sauvegardes internes par fiche.

Un audit est toujours en lecture seule. Lorsqu'une opération écrit réellement dans le monde, le bouton principal devient **Audit final recommandé**. Après synchronisation ou réparation, un réaudit silencieux remet immédiatement à jour les diagnostics nécessaires aux actions suivantes sans afficher de dialogue ni proposer d'export. L'export proposé à la fin d'un audit explicite ne relance pas le diagnostic.


## Migration contrôlée v1.2.0 stable

La v1.2.0 fige le périmètre de sécurité validé sur le BAC : seuls les documents **strictement `staleOnly`** des familles **Actor PJ**, **Armure/Bouclier**, **Don/Talent**, **Arme**, **Objet** et **Pièce détachable** sont candidats. Les `missingOnly`, les cas mixtes, les armes-machines et les compendiums restent exclus.

Le changement porte sur l'exécution : après chaque `reloadTemplate()`, le manager **recollecte entièrement les candidats depuis l'état courant du monde** au lieu de continuer à parcourir une liste figée. Cette stratégie vise le comportement observé sur le BAC en v1.1.2, où 7 des 35 candidats restants avaient migré puis les Items embarqués suivants restaient inchangés. Elle protège contre les reconstructions de collections d'Embedded Items effectuées par CSB pendant un reload.

Chaque document est toujours ré-résolu par UUID avant et après migration, reçoit une sauvegarde interne, et ses valeurs locales existantes (dynamicTables et propriétés legacy comprises) sont restaurées puis vérifiées. La boucle dispose d'une limite dure et mémorise les candidats en erreur afin d'éviter toute répétition infinie. Le rapport immédiat expose aussi le nombre de candidats restant après le cycle.


## Statut v1.2.0 — stable serveur principal

Cette version est la base **stable / production** destinée au serveur officiel. Elle fige les mécanismes validés sur le BAC : audit, sauvegardes internes, réparateur d’équipements et migration `staleOnly`. Aucun traitement automatique des `missingOnly` ou `mixed` n’est ajouté en 1.2.0. Les expérimentations suivantes reprennent en branche 1.2.1+ sur le BAC.

Le bouton **Migrer versions sûres** est désormais regroupé dans la barre d’actions supérieure, à côté de **Réparer équipements**, afin que toutes les opérations de maintenance soient au même endroit.

## Templates actifs

3 Actors + 8 Items. `H0D_Trait v2.6` n'est plus dans le catalogue actif ; sa suppression n'est proposée que si aucune utilisation n'est détectée.

## Fiche PJ Horizon light

La fiche PJ **v3.58** repart directement de l’export `v3.57_update` remanié dans Foundry et conserve les mécaniques existantes. La disposition manuelle devient la base canonique :

- `Personnage` conserve la disposition CSB manuellement ajustée par le MJ.
- `Inventaire & monture` utilise de vraies tables CSB 2×2 : **Armes | Armures**, puis **Objets | Munitions** ; **Ressources** restent en pleine largeur.
- le chargement Monture/Machine reprend le même 2×2 et place **Ressources transportées** en pleine largeur dessous.
- les listes d'Items sont réellement compactées : seules les informations utiles à la gestion courante restent dans la vue d'inventaire.
- `H0D_Arme_Active` garde sa clé stable mais représente désormais explicitement **En main** ; les Attaques rapides affichent les armes en main stockées sur le PJ.
- ranger une arme sur la monture retire automatiquement ses états `En main` et `Équipée` ; les autres équipements stockés cessent également d'être actifs.

Aucune donnée d'arme n'est dupliquée : `Équipée`, `En main`, le stockage PJ/Monture et les munitions restent des propriétés des Items existants.

## Migrations déjà intégrées

- Armure : Traits simplifiés, résistances migrées vers Ignifugé / Anti-froid / Anti-choc / Anti-acide, Lourd et Renforcé ; Isolé reste descriptif.
- Arme Machine : le mode Spéciale impose un cooldown minimum de 1 round.
- Arme : Anti-blindage raccordé à la DEF effective adverse et Portée spéciale corrigée.
- Tous les composants de templates sont en `size: auto`.

## Conformité des armes

Le manager conserve le contrôle des armes issu des tests v0.5.2 et ajoute la **Hache de chasse** au catalogue de noms de référence (21 entrées). Les mécaniques des armes restent lues depuis les compendiums déjà validés (`Arme` et `Item (Partagé)`). Les PNJ et armes hors référentiel sont laissés intacts. Le bouton unique **Réparer équipements** traite les différences mécaniques explicites des armes, armures et boucliers référencés.


## Correctif v1.0.10 — traits d’armes

La réparation des armures/boucliers est conservée telle qu’elle a été validée sur le BAC (11/11 conformes après réparation). Pour les armes, le diagnostic v1.0.9 a montré que CSB 6 stocke les dynamicTable runtime comme des objets indexés avec `$deleted: false`. La v1.0.10 réinjecte donc les traits dans ce format natif. Ce correctif cible le dernier écart observé : la Hache de chasse gardait une ligne vide au lieu du trait `OUTIL`.

## Conformité armures & boucliers — v1.0.10

Le classeur `reference/template_arme.xlsx` est embarqué avec un référentiel JSON dérivé de l’onglet **Bouclier + Armures**. Les 7 références sont auditées uniquement sur les Actors utilisant le template PJ.

- comparaison mécanique : type, zone, DEF, charge, mobilité, résistances élémentaires et traits lorsque l’Excel permet un mapping non ambigu ;
- comparaison narrative séparée : origine et description ;
- les équipements inconnus restent `unreferenced` et ne sont jamais modifiés ;
- les lignes Excel ambiguës (notamment plusieurs traits avec une valeur/paramètre scalaire) sont signalées et **ne servent pas à une réparation** ;
- v1.0.10 répare les armures/boucliers référencés avec remplacement exact des lignes de traits gérées, sans dupliquer les dynamicTables.


## Armures / boucliers — v1.0.10

La référence embarquée contient 8 équipements issus de l’onglet `Bouclier + Armures`. Le champ `Malus/bonus mobilité` est comparé à `H0D_Armure_Malus`. `MAX DEX` et la colonne texte `Résitances` sont conservés dans le rapport comme informations de référence, mais ne sont pas appliqués au document tant que le template Armure v1.8 ne fournit pas de propriété dédiée. Les résistances Feu/Gel/Choc/Acide et les traits explicitement mappés restent contrôlés mécaniquement. La réparation est active via le bouton unique en barre supérieure ; les traits locaux hors référentiel sont conservés et ignorés par la comparaison canonique.


## Diagnostic v1.0.9 — traits d’armes

La v1.0.9 ajoute au rapport d’audit un bloc `weaponReference.traitDiagnostics` et, sur les armes concernées, un bloc `traitDiagnostic`. Ces données sont strictement en lecture seule et servent à comparer la structure runtime CSB d’une dynamicTable valide avec celle de la Hache de chasse. Pour ce test, il suffit d’installer la v1.0.9 puis d’exporter un audit ; il n’est pas nécessaire de lancer une réparation.


## Diagnostic conservé — traits d’armes

Le bloc `weaponReference.traitDiagnostics` reste présent pour contrôler le format runtime des dynamicTable après réparation.


## Intégrité Machines v2 — v1.3.0

La fiche Machine conserve les clés historiques de PV pour compatibilité, mais `H0D_Machine_PV_Actuels`
représente désormais l'**Intégrité actuelle**. Le maximum reste :

`Base d'Intégrité (corps) + PV max des pièces cochées Compte dans l'Intégrité`.

La destruction d'une pièce ne fait plus diminuer le maximum. Les champs de pièce ajoutés sont :
`H0D_Composant_Zone` et `H0D_Composant_Protection_Corps`.

Le calcul des dégâts, du corps protégé/exposé et de l'overkill est délégué à
**H0D Machine Health Manager v0.2.1+**.

### API Builder

`game.modules.get("h0d-template-manager").api.getTemplate("actor-machine")`
renvoie le template canonique installé. La clé de la pièce détachable est `item-piece`.


## Cartes de jets — standard v1.4.0
- Attaque : Résultat, Verdict, Cible, Dégâts, Effet éventuel, Détails.
- Compétence / Aptitude : Résultat, Détails ; aucun verdict.
- Sauvegarde : Résultat, Détails ; aucun verdict.
- Focus : Résultat + informations d’action, Détails.
- DEF / marge : message privé MJ uniquement.
Après installation des templates canoniques, utiliser « Migrer les versions sûres » pour PJ, créatures/factions et machines staleOnly.


### Correctif 1.4.1 — dégâts Machine

Les attaques Machine lancent désormais leur formule de dégâts et affichent le total dans la carte.
Exemple : `2d6+1` avec un résultat de 9 devient `Dégâts  9 — Contondant`.
La formule `2d6+1` reste consultable dans `Détails du jet`.


## Fiche PJ — v1.5.0

La page Personnage est réorganisée pour privilégier les actions utilisées en partie :

1. identité / caractéristiques ;
2. **attaques rapides** ;
3. combat / sauvegardes / actions héroïques ;
4. **repos / récupération** ;
5. **compétences rapides** ;
6. Focus.

Les compétences rapides contiennent toujours **Perception**, plus trois emplacements librement
configurables parmi les huit autres compétences principales. Les compétences complètes et leurs
rangs/bonus restent gérés dans l'onglet correspondant.


## Menu v1.5.1

Le menu suit désormais le flux recommandé : audit → export audit → snapshot → installation/mise à jour → synchronisation → réparation des équipements → migration sûre → restauration → fermeture.


## v1.6.0 — Emplacements d’amélioration d’équipement

Les templates **H0D_Arme v2.7** et **H0D_Armure v1.9** disposent désormais de trois emplacements fixes d’amélioration.

Chaque emplacement stocke quatre propriétés indépendantes : **Installée**, **Nom**, **Rang** et **Effet / notes**. Les champs n’appliquent aucun bonus mécanique de façon implicite. Cette séparation permet de noter immédiatement les fabrications installées tout en gardant la porte ouverte à une future implémentation par ItemContainer qui pourra porter elle-même bonus d’attaque, dégâts, DEF ou autres effets.

### Migration depuis Arme v2.6 / Armure v1.8

Après **Installer/mettre à jour**, lancer un nouvel **Audit monde**, puis **Migrer versions sûres**.

La 1.6.0 autorise explicitement ce seul cas de migration « version + champs manquants » : les 12 nouveaux champs d’amélioration d’une arme ou d’une armure. Le template est rechargé, les nouveaux champs prennent leurs valeurs par défaut, puis toutes les propriétés locales historiques sont réinjectées et vérifiées. Les autres mixes restent exclus.
