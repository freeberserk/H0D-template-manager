# Journal des changements — PJ v3.84 (proposition BAC, non publiée)

**Base** : PJ v3.83 (Template Manager v1.7.44).

## Implémenté

- `H0D_Technique_Tab` → `h0d-tech-edit-panel` : `defaultCollapsed: false` → `true`.
- `H0D_Technique_Tab` → `h0d-tech-progression-panel` : `defaultCollapsed: false` → `true`.
- Nom du template : `H0D_Actor-template-PJ v3.83` → `H0D_Actor-template-PJ v3.84`.
- `templateSystemUniqueVersion` : `2730116411` → `2730116412`.

## Garanti par comparaison JSON statique

- Même identifiant du template `uympqkQiS6MHHmIx`.
- Quatre onglets et clés originelles sans réorganisation.
- 419 clés, 410 expressions contenant des formules et 67 `rollMessage` identiques.
- 14 `itemContainer` et leurs filtres d'Items inchangés.
- Deux `dynamicTable` avec leurs clés et permissions inchangées.
- Scripts / macros / calculs / données / nombres de composants inchangés.
- Aucun changement des jets d20, du Focus, des repos, de la charge, du passage de niveau ou des options Faire 10 / Faire 20.

## Validation

- Vérification GitHub Actions : `node tests/pj-v3-84-ergonomie-proposal.mjs`.
- Test réel Foundry v14 / Custom System Builder : **à effectuer sur BAC-à-SABLES**.
- Tant que non validé, le registre reste en PJ v3.83 et le module reste en 1.7.44, aucune fusion dans `main`.

Voir `AUDIT-ET-PLAN-PJ-v3.84-ergonomie.md` et `INVENTAIRE-TECHNIQUE-PJ-v3.83.json`.
