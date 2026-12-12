COSYN Platform — Architecture générale

1. Présentation

COSYN est un écosystème numérique modulaire conçu pour rendre les services numériques essentiels plus accessibles à tous les Haïtiens.

Sa mission est de faciliter l'accès à l'information et de connecter les personnes, les entreprises et les connaissances au sein d'un même écosystème.

COSYN regroupe plusieurs applications indépendantes qui fonctionnent ensemble à travers une infrastructure commune.

2. Principes fondamentaux

L'architecture de COSYN repose sur les principes suivants :

- Modularité : chaque application possède ses propres fonctionnalités et son propre frontend.
- Centralisation : les applications partagent une infrastructure backend et une base de données.
- Interopérabilité : les différents services peuvent communiquer entre eux.
- Sécurité : les données et les comptes des utilisateurs doivent être protégés.
- Évolutivité : l'architecture doit permettre d'ajouter de nouveaux services.
- Accessibilité : les services doivent être adaptés aux appareils et aux connexions disponibles en Haïti.

3. Organisation de l'écosystème

COSYN Platform comprend actuellement huit applications principales.

Application| Fonction principale
Portal| Point d'entrée de l'écosystème COSYN
Account| Gestion du Compte COSYN
Mail| Service de messagerie électronique
Market| Plateforme de commerce et de découverte de produits
Maps| Service de cartographie et de localisation
Search| Moteur de recherche
Encyclopedia| Accès aux connaissances et informations
Contributor| Espace des contributeurs

Chaque application possède son interface et ses fonctionnalités spécifiques.

4. Architecture technique

COSYN adopte une architecture modulaire avec une infrastructure backend commune.

Frontend

Le frontend est organisé dans le dossier "apps/".

Chaque application possède :

- Un fichier "index.html".
- Un dossier CSS.
- Un dossier JavaScript.
- Un dossier pour ses images et ressources.

Les ressources réutilisables sont centralisées dans "shared/".

Backend

Le backend est organisé dans "supabase/".

Il comprend :

- La configuration du projet.
- Les migrations de base de données.
- Les fonctions backend.
- Les modules partagés.
- Les données initiales.

Base de données

COSYN utilise une base de données centrale pour les différents services.

Les données doivent être organisées en tables et protégées par des règles d'accès adaptées.

Chaque application ne doit accéder qu'aux données nécessaires à ses fonctionnalités et aux autorisations de l'utilisateur.

Authentification

Le Compte COSYN constitue le système central d'identité des utilisateurs.

Il permet aux utilisateurs de disposer d'un compte commun pour accéder aux différents services COSYN.

Les applications doivent utiliser ce système d'authentification plutôt que créer chacune leur propre système de comptes.

Messagerie

Le service COSYN Mail utilise une architecture basée sur un fournisseur de messagerie (Mail Provider).

Cette séparation permet de gérer le service de messagerie sans rendre toute la plateforme dépendante de son implémentation interne.

5. Ressources partagées

Le dossier "shared/" centralise les ressources communes :

- CSS : styles réutilisables.
- JavaScript : fonctions et utilitaires communs.
- Components : composants d'interface réutilisables.
- Assets : ressources graphiques.
- Icons : icônes communes.

L'objectif est d'éviter les duplications et de maintenir une cohérence entre les applications.

6. Sécurité et protection des données

La sécurité doit être intégrée dès la conception.

Les principes à appliquer comprennent :

- Authentification centralisée.
- Autorisations basées sur les rôles et les permissions.
- Protection des données personnelles.
- Politiques de sécurité au niveau des lignes de la base de données (RLS).
- Validation des données côté frontend et backend.
- Protection des secrets et clés privées.
- Vérification des accès aux fonctions backend.

Les clés secrètes ne doivent jamais être exposées dans le frontend.

7. Communication entre applications

Les applications COSYN doivent pouvoir communiquer à travers des interfaces et des services backend communs.

La communication doit respecter les responsabilités de chaque module.

Une modification dans une application ne doit pas provoquer inutilement des dysfonctionnements dans les autres.

8. Documentation et tests

Le dossier "docs/" contient la documentation technique et les décisions architecturales.

Le dossier "tests/" accueille les tests frontend et backend.

Chaque nouvelle fonctionnalité importante doit être documentée et testée avant son intégration définitive.

9. Évolution de la plateforme

L'architecture doit permettre l'intégration progressive de nouveaux services sans nécessiter la reconstruction complète de COSYN.

Les futures applications devront respecter les principes architecturaux définis dans ce document.

10. Vision à long terme

COSYN ambitionne de devenir un écosystème numérique intégré permettant aux utilisateurs d'accéder à plusieurs services à partir d'un seul environnement et d'un Compte COSYN.

COSYN — Un écosystème numérique conçu pour rendre les services numériques plus accessibles à tous les Haïtiens.