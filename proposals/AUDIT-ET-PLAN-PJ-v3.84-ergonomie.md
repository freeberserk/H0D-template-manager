# Audit et proposition de refonte ergonomique — PJ Horizon Zero Dawn

**Statut : proposition non canonique — BAC-à-SABLES uniquement.**

## Périmètre et versions vérifiées

- Source de référence : `data/templates/H0D_Actor-template-PJ-v3.83.json`, identifiant CSB `uympqkQiS6MHHmIx`, version technique `2730116411`.
- Module courant : H0D Template Manager `1.7.44` (Foundry `14`, Custom System Builder minimum déclaré `6.0.2`, runtime aperçu `6.1.2` dans les captures de console du projet).
- La v3.75 existe déjà et doit rester un **fichier historique inchangé**. Elle ne sert pas de base à une nouvelle installation, car l'ancien mécanisme de sélection d20 / Faire 10 / Faire 20 a provoqué une régression documentée des jets.
- Livrable de prévalidation : `proposals/H0D_Actor-template-PJ-v3.84-ergonomie-BAC.json` ; version technique `2730116412`, même identifiant CSB. Ce JSON complet est destiné à un monde BAC avec sauvegarde préalable. **Il n'est pas ajouté au registre actif, ni diffusé sur une Release.**

## Inventaire technique vérifié sur le JSON réel v3.83

| Objet | Inventaire | Observation |
|---|---:|---|
| Composants CSB | 840 | Labels 560 ; panels 77 ; tables 39 ; 4 tabs ; un tabbedPanel ; 14 itemContainers ; 2 dynamicTables |
| Clés de composants | 419 | 419 uniques ; aucune collision de clés détectée |
| Propriétés contenant des formules CSB | 410 | Valeurs, formules et expressions de messages incluses : ce chiffre désigne des propriétés, pas des formules indépendantes |
| Labels comportant un `rollMessage` | 67 | Messages CSB et scripts `%{...}%` inclus |
| Conteneurs d'items | 14 | Préserver les IDs, les filtres et les `rowLayout` |
| Tableaux dynamiques | 2 | `H0D_Connaissances_Table` et `H0D_Skill_Progression` |
| Composants `editRole:4` | 33 | Restrictions déclarées pour les champs MJ ; efficacité des permissions à tester en jeu |

### Onglets canoniques conservés sans changement

1. `H0D_Personnage_Tab` — Personnage.
2. `H0D_Equipement_Tab` — Compétences & progression.
3. `H0D_Notes_Tab` — Inventaire & monture.
4. `H0D_Technique_Tab` — Technique.

**Attention :** la discordance entre nom des clés et intitulé des onglets est intentionnellement préservée.

### Dépendances importantes

- **Bandeau en début de corps de fiche :** un label `h0d-pj-status-banner` réutilise `H0D_PV_Actuels`, `H0D_PV_Max_Calc`, `H0D_Defense_Totale_Calc`, `H0D_Initiative`, `H0D_Point_Action_Depense`, `H0D_Point_Action_Max_Calc`, `H0D_Focus_Niveau`. Aucune duplication de valeur enregistrée. Il n'est pas actuellement configuré comme bandeau sticky ; aucune hypothèse de support sticky par CSB n'est utilisée.
- **Personnage :** identité, attaque rapide liée au conteneur `H0D_Quick_Attacks_Container`, quatre actions de Focus, sauvegardes, compétences rapides, attributs et repos déjà ordonnés selon l'objectif.
- **Compétences :** jets d20 directs conservés ; la sélection Faire 10 / Faire 20 n'est pas intégrée au clic. Les 8 Artisanats et la table Connaissances ont fait l'objet de changements ultérieurs à la v3.75. Ne pas restaurer des anciens messages de jet à partir du fichier historique.
- **Progression :** le bouton `H0D_Classe_Valider_Niveau` appelle `globalThis.H0DLevelUp.run(actor, cls)` ; le moteur se trouve dans `scripts/h0d-level-up.js`. L'historique `H0D_Skill_Progression` est une source de données sensible.
- **Inventaire :** `H0D_Quick_Attacks_Container`, `H0D_DonsTalents_Container`, `H0D_Dons_Container`, `H0D_Talents_Container`, `H0D_Armes_Container`, `H0D_Armures_Container`, `H0D_Inventaire_Container`, `H0D_Munitions_Container`, `H0D_Ressources_Container`, et cinq conteneurs `H0D_Monture_*` (Armes, Armures, Inventaire, Munitions, Ressources). Les conteneurs conservent leurs filtres d'identifiants de templates Items.
- **Monture :** panneau principal repliable et fermé par défaut ; cinq sous-catégories visibles sans second repli, conformément à la v3.83.
- **Technique :** 33 composants de données sont configurés avec `editRole:4`, notamment `H0D_Focus_Niveau`, `H0D_PV_Ajustement`, bonus divers, rangs de classe et lignes d'historique. Deux commandes sensibles `H0D_Classe_Synchroniser_Historique` et `H0D_Classe_Annuler_Dernier_Niveau` ont `role:4`. Cette observation statique **ne vaut pas test effectif de contrôle d'accès joueur**.

## Plan de changement (bénéfice / risque)

| Priorité | Élément | Proposition | Gain | Risque | Test |
|---|---|---|---|---|---|
| P0, préserver | Actions de compétences | Aucune modification | Éviter la régression des jets | Nul par diff | Jet d20, Artisanats, Connaissances |
| P0, préserver | Conteneurs / transferts | Aucune modification | Préserver l'inventaire actif | Nul par diff | Déplacer des objets, charges |
| P0, préserver | En-tête et quatre onglets | Conserver | Accès rapide déjà acquis | Nul par diff | Affichage et ordre |
| P1, implémenté | Panneau technique MJ `h0d-tech-edit-panel` | `defaultCollapsed: true` | Réduction du bruit visuel | Faible, le repli existe déjà | Ouvrir, fermer, éditer en MJ |
| P1, implémenté | Panneau technique `h0d-tech-progression-panel` | `defaultCollapsed: true` | Réduction des risques de clic accidentel, sans prétendre interdire l'édition | Faible | Ouvrir l'historique et tester permissions |
| P2, différé | Compétences / Faire 10 et Faire 20 | Conception séparée des jets directs | Préserve l'accès aux options de règles | Élevé : régression déjà observée | Prototype isolé en CSB |
| P2, différé | Affichage sticky du bandeau | Étude uniquement | Garder les stats visibles au défilement | Compatibilité et scrolling non établis | Test CSS sur monde BAC |
| P2, différé | Sécurité technique | Test effectif des permissions | Empêcher l'édition par joueur | Permission réelle non prouvée | MJ / propriétaire / lecteur |

## Modifications de la proposition PJ v3.84

1. Fermer par défaut le panneau déjà repliable `h0d-tech-edit-panel`.
2. Fermer par défaut le panneau déjà repliable `h0d-tech-progression-panel`.
3. Mettre à jour uniquement le nom du template et `templateSystemUniqueVersion` pour séparer explicitement le livrable de la v3.83.

**Aucune formule, clé, donnée, composant, CSS, script, permission, action, lien de conteneur ou règle de jeu ne change.**

## Divergences fonctionnelles examinées mais non modifiées

| Sujet / clé | Valeur source v3.83 | Règle de référence disponible | État et risques |
|---|---|---|---|
| Repos mauvaise nuit — `H0D_Repos_Danger_Gain_Calc` | DV max de la **classe du dernier niveau** extraite de `H0D_Skill_Progression` (10/8/6 ; défaut 0) | Canon récent de campagne | Correspondance statique ; tester historique multiclasse, absence de ligne et plafonnement des PV. Aucun changement. |
| Repos normal — `H0D_Repos_Normal_Gain_Calc` | `floor(H0D_PV_Max_Calc / 3)` | 1/3 PV max | Conforme statiquement ; test Foundry nécessaire. |
| Camp sûr — `H0D_Repos_CampSur_Gain_Calc` | `floor(H0D_PV_Max_Calc / 2)` | 1/2 PV max | Conforme statiquement ; test Foundry nécessaire. |
| Refuge — `H0D_Repos_Refuge` | Script rétablit les PV au maximum | PV maximum | Conforme statiquement ; test Foundry nécessaire. |
| Charge — `H0D_Charge_Max_Calc` | `max(4, 6 + H0D_FOR_MOD)` | Texte source : « 6 + mod. FOR (minimum 4) » | Texte et formule actuellement concordants. Les erreurs CSB de calcul Item observées antérieurement restent à recontrôler indépendamment ; aucune correction. |
| PA — `H0D_Point_Action_Depense` | Champ numérique actuel utilisé comme réserve restante. Maximum : `5 + floor(H0D_PJ_Niveau_Calc / 2)` | Canon PA : 5 + ½ niveau | Le nom historique est ambigu mais ne doit pas changer. Une action de récupération met à jour la réserve. Le débit automatique à chaque jet n'est pas démontré : ne pas le supposer. |
| Niveaux — `H0D_Classe_Valider_Niveau` | `globalThis.H0DLevelUp.run` | Dépendance interne du module | Code référencé et présent, exécution et prérequis à tester en BAC. Aucun changement. |
| Faire 10 / Faire 20 | Pas de choix intégré dans les jets directs actuels | Options de campagne préservées | Éviter de réintroduire l'ancienne formule dans un bouton fonctionnel. Prototype séparé à valider avant adoption. |

## Risques résiduels et validation Foundry

Les comparaisons de JSON démontrent l'intégrité de la structure **mais pas l'exécution réelle dans CSB**. La version v3.84 demeure non validée en jeu.

Tests BAC-à-SABLES à exécuter :

1. Sauvegarder le monde et le template PJ actif. Ne pas appliquer la proposition directement aux personnages de production.
2. Importer le JSON complet v3.84 sur un template de test et confirmer les quatre onglets, les cinq valeurs du bandeau et le bouton « Jet d20 libre ».
3. En tant que joueur, lancer Perception, un autre jet de compétence, un Artisanat, une Connaissance, une attaque, un dégât, les sauvegardes et les quatre actions du Focus. Vérifier messages et résultats.
4. Vérifier la lisibilité et l'ordre du bandeau à petite et grande largeur. Ne pas attendre de position sticky.
5. Avec une fiche de test équipée, vérifier munition, armes actives, charge personnelle, ressources et transfert PJ ↔ Monture ; ouvrir/fermer la Monture.
6. Dans l'onglet Technique, vérifier que les deux panneaux ciblés sont repliés à l'ouverture, et qu'ils sont dépliables.
7. Utiliser un compte joueur non MJ : vérifier que les **33 champs déclarés protégés** ne sont pas modifiables ; essayer aussi les commandes d'historique sensibles (sans déclencher de modification en production).
8. Sur une copie de personnage, tester un repos normal et une récupération ; contrôler l'historique de progression et une montée de niveau via `H0DLevelUp`.
9. Examiner la console CSB et documenter toute erreur de calcul. Ne pas confondre un test statique réussi avec la validation en jeu.

**Statuts :** changement JSON = implémenté ; intégrité statique = vérifiée par test Node ; compatibilité comportementale Foundry/CSB = à tester ; fonctionnalités nouvelles à risque = bloquées/différées jusqu'à validation.

## Livraison et publication

- Proposition JSON complète : `proposals/H0D_Actor-template-PJ-v3.84-ergonomie-BAC.json`.
- Inventaire détaillé : `proposals/INVENTAIRE-TECHNIQUE-PJ-v3.83.json` (toutes les clés, formules, actions, conteneurs et chemins des composants).
- Journal : `proposals/CHANGELOG-PJ-v3.84-ergonomie-BAC.md`.
- Test : `tests/pj-v3-84-ergonomie-proposal.mjs`.
- Ce travail ne change ni `module.json`, ni `data/templates/index.json`, ni le script de registre. **Aucune fusion dans `main` ni Release n'est autorisée avant validation utilisateur et BAC.**
