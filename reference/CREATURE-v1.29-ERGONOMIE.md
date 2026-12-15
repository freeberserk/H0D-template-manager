# Proposition Créature / PNJ v1.29 — fiche orientée combat

Base : Template Manager 1.7.47, template Créature v1.28, PJ v3.86.
Branche indépendante de H0D-01B. Le registre actif, module.json et main restent inchangés : cette proposition ne constitue pas encore une release ni une migration.

## Organisation

- Bandeau permanent PV actuels/max, DEF, initiative, vitesse, menace.
- Combat : PV actuels éditables, action d'ajustement des PV existante, DD effectif, jets des six caractéristiques (modificateurs affichés), trois sauvegardes, initiative, perception et détection. Armes et attaques directement accessibles, munitions, capacités, aptitudes, états élémentaires, mutations et résistances dans des panneaux repliables.
- Profil : identité, faction, scores SRD selon la condition existante, notes/comportement/tactique.
- Équipement : armures, objets et ressources. Armes et munitions sont dans Combat, sans duplication de conteneur.
- Technique : modificateurs éditables, valeurs de base, sauvegardes et sens.

Le style réutilise les classes CSS éprouvées de la fiche PJ. Les champs et leurs droits restent identiques ; les nouveaux libellés de présentation ne portent aucune clé de donnée. Le template conserve son ID H0DCreatActor001 et les 146 composants nommés (y compris les 21 actions/jets, les tables dynamiques, les six conteneurs et leurs colonnes). Les interfaces communes, les images, le header, les dimensions, les flags, les données embarquées et les propriétés hors body ne sont pas modifiés. Le panneau de calculs masqués est conservé sur Combat. Aucune nouvelle capacité mécanique ni automatisation.

## Validation réelle obligatoire sur une copie de monde

1. Sauvegarder la copie, noter les données de Kael et d'une créature (PV blessés, états, équipements, quantités, propriétés de profil, valeurs calculées, notes).
2. Installer le candidat uniquement par une procédure contrôlée de mise à jour du template (après intégration au registre de la branche et validation). Ne pas créer un deuxième template et ne pas importer le JSON comme un Actor de jeu.
3. Vérifier le bandeau dans les quatre onglets, redimensionnement, défilement, lisibilité, panneaux et champs conditionnels SRD.
4. Comparer les six modificateurs, DEF, PV, INIT, vitesse, détection et DD effectif avant/après. Tester les six jets, les sauvegardes, initiative, perception et aptitude.
5. Tester une attaque de PNJ, une attaque naturelle de créature, dégâts, critique, sélection/consommation des munitions, recharge et temps de recharge lorsque présents. Tester l'activation d'un modificateur et d'une armure.
6. Modifier les PV courants, activer un état et vérifier l'interface commune avec Tooltip et barres. Vérifier le résultat d'Ajuster PV au maximum lorsqu'il est visible.
7. Vérifier que les stocks et équipements restent intacts, ainsi que l'accès aux objets et ressources. Tester les Builders et la récupération Loot sur un nouvel Actor et sur un Actor existant synchronisé.
8. Vérifier que les scores SRD et le niveau des PNJ restent disponibles selon les mêmes conditions ; vérifier les notes et les droits d'édition.
9. F12 : aucune nouvelle erreur. Réouverture après actualisation et test des panneaux repliés.
10. Aucun déploiement sur le monde de campagne sans validation et sauvegarde.

Les tests statiques préservent les composants et les propriétés mais ne prouvent ni le rendu réel, ni l'exécution CSB, ni la persistance des données après synchronisation. Les sections PNJ/créature conditionnelles supplémentaires, le template Machine et les changements de mécanique restent hors de ce lot.


## Retour MJ sur BAC local — 15/12/2026
Maela : ergonomie générale appréciée et jugée lisible par le MJ ; demande de ne pas replier par défaut les catégories du premier onglet. Révision du candidat : six panneaux Combat ouverts par défaut, neuf autres inchangés, tous restent repliables. Version interne 3034657912 (précédente 3034657911), nom v1.29 inchangé car non publiée. Tests statiques actualisés. La nouvelle révision doit être testée dans Foundry ; ne pas assimiler l'avis ergonomique sur le premier candidat à une recette fonctionnelle complète. Pas de synchronisation automatique.
