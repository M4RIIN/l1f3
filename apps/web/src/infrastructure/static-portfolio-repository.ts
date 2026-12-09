import { PortfolioRepository } from '../application/ports/portfolio-repository';
import { Portfolio } from '../domain/portfolio';

const fictionalPortfolio: Portfolio = {
  identity: {
    handle: 'L1F3',
    firstName: 'Nicolas',
    role: 'Architecte logiciel',
    tagline: 'Je dessine des logiciels par frontières nettes : architecture hexagonale, domaine d’abord, plugins ensuite.',
    introduction:
      "Développeur et architecte logiciel à Toulouse, chez Keleo. J'aime apprendre, partager et construire des systèmes modulaires, du frontend au backend. Ce site range mon parcours, mes notes et mes projets.",
    biography: [
      'Développeur et architecte logiciel à Toulouse, chez Keleo, le sens du numérique. Je travaille du frontend au backend, avec un goût marqué pour l’architecture hexagonale et le Domain-Driven Design.',
      'Formé à l’IN’TECH Sud (2018–2023) après un DUT Génie électrique et informatique industrielle, certifié Cisco DevNet Associate. De nature sociable, j’aime apprendre et développer au maximum mes connaissances.',
    ],
    facts: [
      { value: 'Toulouse', label: 'et périphérie' },
      { value: 'Keleo', label: 'le sens du numérique' },
      { value: 'DevNet', label: 'Associate, Cisco, 2023' },
    ],
  },
  experiences: [
    {
      slug: 'keleo',
      period: 'Aujourd’hui',
      organisation: 'Keleo — Le sens du numérique',
      title: 'Architecte logiciel et développeur',
      summary:
        'Conception et développement de produits web du frontend au backend, avec une architecture hexagonale et du Domain-Driven Design.',
      insights: [
        {
          heading: 'Contexte',
          text: 'Une société de services du numérique à Toulouse, des produits web sur mesure pour des clients variés.',
        },
        {
          heading: 'Missions',
          text: 'Conception d’architecture, développement frontend et backend, systèmes modulaires à base de plugins.',
        },
      ],
      stack: ['TypeScript', 'DDD', 'Architecture hexagonale'],
    },
    {
      slug: 'intech-sud',
      period: '2018 — 2023',
      organisation: 'IN’TECH Sud (groupe AEN)',
      title: 'Formation en informatique',
      summary: 'Cursus en informatique mené en parallèle de projets web réels pour des clients, en équipe.',
      insights: [
        {
          heading: 'Projets',
          text: 'UPSA Calendar, Check Eat et Really Würth, réalisés en équipe pendant la formation.',
        },
        {
          heading: 'Certification',
          text: 'Cisco DevNet Associate, obtenue en janvier 2023.',
        },
      ],
      stack: ['C#', 'Web', 'Cisco DevNet'],
    },
    {
      slug: 'iut-geii-toulouse',
      period: '2016 — 2018',
      organisation: 'IUT GEII Toulouse',
      title: 'DUT Génie électrique et informatique industrielle',
      summary: 'Diplôme universitaire de technologie obtenu en juillet 2018, base technique avant la spécialisation logicielle.',
      insights: [
        {
          heading: 'Apport',
          text: 'Une culture électronique et informatique industrielle, qui nourrit l’attention portée aux systèmes concrets.',
        },
      ],
      stack: ['Électronique', 'Informatique industrielle'],
    },
  ],
  journal: [
    {
      slug: 'jour-1-naufrage',
      date: 'JOUR 1',
      publishedOn: '2026-12-08',
      topic: 'Survie',
      title: 'Jour 1 : échoué sur un code qui se dégrade tout seul',
      summary:
        "Journal de survie d'un développeur qui découvre la conception, l'architecture et l'entropie logicielle. Ce que j'ai appris, noté à chaud.",
      chapters: [
        {
          heading: 'Naufrage',
          paragraphs: [
            "Jour 1. Je suis échoué sur un dépôt que je n'ai pas écrit. Rien de dramatique en apparence : les tests passent, la production tient. Mais chaque fois que je touche une ligne, trois autres bougent. J'ai compris tout de suite que je n'avais pas un problème de code, j'avais un problème de forme.",
            "Je note ici ce que j'ai appris, comme on tient un journal de survie : pour ne pas refaire les mêmes erreurs demain.",
          ],
        },
        {
          heading: 'Conception : décider avant de taper',
          paragraphs: [
            "Première leçon : concevoir, ce n'est pas dessiner de jolis schémas, c'est choisir ce qui aura le droit de changer ensemble. Un module qui change pour deux raisons différentes est un module mal découpé.",
            "J'ai appris à me poser une seule question avant d'écrire une fonction : qui va me demander de la modifier ? Si la réponse contient deux personnes différentes, je coupe.",
          ],
        },
        {
          heading: 'Architecture : protéger le centre',
          paragraphs: [
            "Deuxième leçon : l'architecture, c'est le sens des dépendances. Le métier au centre, qui ne connaît ni la base de données, ni le framework, ni l'écran. Tout ce qui est instable (HTTP, SQL, interface) pointe vers lui, jamais l'inverse.",
            "Le jour où j'ai changé de base de données sans toucher une règle métier, j'ai su que l'effort de départ valait la peine. Je ne l'ai pas encore vécu sur ce dépôt-ci. C'est précisément ce que je veux lui apprendre à faire.",
          ],
        },
        {
          heading: 'Entropie : le désordre est le défaut',
          paragraphs: [
            "Troisième leçon, la plus rude : un logiciel ne reste pas en l'état. Laissé à lui-même, il se désorganise. Chaque raccourci « temporaire », chaque exception ajoutée en urgence, chaque nom approximatif augmente le désordre, et le coût de la prochaine modification avec.",
            "L'entropie n'est pas un accident, c'est la pente naturelle. Rester propre demande de l'énergie, et cette énergie doit être dépensée en continu, pas en grand nettoyage tous les deux ans.",
          ],
        },
        {
          heading: 'Ce que je garde pour demain',
          paragraphs: [
            "Laisser chaque fichier un peu plus propre que je ne l'ai trouvé. Écrire le test avant de réparer. Noter chaque décision d'architecture, avec ses options écartées.",
            "Fin du jour 1. Le feu prend, le dépôt tient encore. Demain, je commence par les dépendances.",
          ],
        },
      ],
      tags: ['conception', 'architecture', 'entropie'],
      readingMinutes: 6,
    },
    {
      slug: 'frontiere-avant-domaine',
      date: '12 NOV 2026',
      publishedOn: '2026-11-12',
      topic: 'Architecture',
      title: 'Pourquoi je dessine toujours la frontière avant le domaine',
      summary:
        "Une frontière nette se corrige en une soirée, un domaine mal découpé en un trimestre. Retour sur trois refontes où l'ordre a tout changé.",
      chapters: [
        {
          heading: 'Constat',
          paragraphs: [
            'Les refontes qui échouent commencent presque toujours par le modèle de données, alors que les dépendances décident de tout le reste.',
          ],
        },
        {
          heading: 'Méthode',
          paragraphs: [
            'Je trace d’abord les ports : ce qui entre, ce qui sort. Le domaine se découvre ensuite, à l’abri, sans base ni framework.',
          ],
        },
        {
          heading: 'À retenir',
          paragraphs: ['Une frontière nette se corrige en une soirée. Un domaine mal découpé coûte un trimestre.'],
        },
      ],
      tags: ['hexagonal', 'DDD'],
      readingMinutes: 7,
    },
    {
      slug: 'tests-qui-font-peur',
      date: '03 SEP 2026',
      publishedOn: '2026-09-03',
      topic: 'Tests',
      title: 'Des tests qui font peur, et pourquoi on les garde',
      summary:
        "Un bon test échoue bruyamment et dit pourquoi. Ma méthode pour écrire ceux que l'équipe n'ose plus supprimer.",
      chapters: [
        {
          heading: 'Constat',
          paragraphs: ['Un test qui ne fait jamais peur finit désactivé. Celui qui échoue sans dire pourquoi finit supprimé.'],
        },
        {
          heading: 'Méthode',
          paragraphs: [
            'Un comportement par test, un nom qui se lit comme une phrase, aucun double de ce que l’on possède. On écrit l’échec d’abord.',
          ],
        },
        {
          heading: 'À retenir',
          paragraphs: ['Un bon test échoue bruyamment, et son message suffit à localiser la faute.'],
        },
      ],
      tags: ['TDD', 'Vitest'],
      readingMinutes: 5,
    },
    {
      slug: 'journal-des-decisions',
      date: '20 MAI 2026',
      publishedOn: '2026-05-20',
      topic: 'Carnet',
      title: 'Noter les décisions : le journal qui évite les débats en boucle',
      summary:
        "Comment une page par décision d'architecture a remplacé trois réunions mensuelles, et ce qu'il faut y écrire.",
      chapters: [
        {
          heading: 'Constat',
          paragraphs: [
            'Trois réunions mensuelles revenaient sur les mêmes choix, faute de trace écrite de ce qui avait été décidé, et pourquoi.',
          ],
        },
        {
          heading: 'Méthode',
          paragraphs: [
            'Une page par décision : contexte, options écartées, choix, conséquences. Dix lignes, datées, rangées dans le dépôt.',
          ],
        },
        {
          heading: 'À retenir',
          paragraphs: ['On débat une fois ; ensuite, on relit.'],
        },
      ],
      tags: ['ADR', 'équipe'],
      readingMinutes: 4,
    },
  ],
  projects: [
    {
      slug: 'kube',
      code: 'PRJ_001',
      year: '2026',
      title: "Kube, intranet modulaire à plugins",
      summary:
        "Intranet d’équipe extensible : discussions, messagerie en temps réel et plugins React installables à chaud, sur une architecture hexagonale et du Domain-Driven Design.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "Kube est un intranet interne qui doit grandir par fonctionnalités indépendantes plutôt que par un monolithe de plus. Il réunit les comptes internes, les discussions d’équipe, le suivi des merge requests et des pipelines GitLab, la messagerie privée et de groupe en temps réel, le suivi des temps et la vie d’entreprise (propositions, votes, décisions).",
            "Le fil conducteur : chaque besoin nouveau doit pouvoir arriver sans toucher au noyau, ni redéployer l’application.",
          ],
        },
        {
          heading: "Système multi-plugins",
          paragraphs: [
            "Un plugin est un bundle : un module ES, ses éventuels morceaux de code, ses images et un manifest.json. Il est publié sur le registre de packages GitLab, enregistré par un administrateur depuis la page d’administration, puis téléchargé, servi et chargé dans le navigateur à l’exécution. Ajouter, mettre à jour ou retirer un plugin ne demande aucun redéploiement.",
            "Chaque membre active ou non les plugins pour lui-même. Les canaux distinguent les plugins officiels, les bêtas (publiées à chaque fusion dans develop) et les plugins tiers, qui exigent une confirmation explicite à l’installation. Un plugin ne peut ni usurper l’identifiant d’un plugin officiel ni écraser un plugin venu d’un autre dépôt.",
            "Les plugins sont des projets autonomes : Kanban (tableaux d’équipe), Musique (playlist et écoute collective), Periscopik (staffing). Kube Connect, un projet indépendant du hub, porte le contrat, le SDK et l’outil de construction commun.",
          ],
        },
        {
          heading: "Architecture hexagonale et DDD",
          paragraphs: [
            "Le backend NestJS est découpé en contextes métier : identité et accès, suivi des temps, plugins, messagerie, équipes, canvas collaboratif, vie d’entreprise, launchpad. Chaque contexte possède ses tables, et les références entre contextes sont des identifiants, sans repository partagé.",
            "Les dépendances pointent vers le domaine : HTTP, Prisma et npm passent par des adaptateurs, la couche application orchestre des cas d’usage à travers des ports explicites, et le domaine porte les règles. Une vérification automatique analyse les imports et refuse toute dépendance du noyau vers un framework ou entre contextes.",
          ],
        },
        {
          heading: "Sécurité et exploitation",
          paragraphs: [
            "Mots de passe hachés avec Argon2id, sessions dont seule l’empreinte est stockée, jeton CSRF, limitation des tentatives de connexion et vérification de l’origine des mutations. Les jetons GitLab sont chiffrés.",
            "La pile se lance en une commande avec Docker Compose. Chaque fusion publie les images dans le registre de conteneurs, avec les canaux latest, bêta et version.",
          ],
        },
      ],
      stack: ["NestJS", "React", "PostgreSQL", "Prisma", "Architecture hexagonale", "DDD", "Plugins", "Docker"],
    },
    {
      slug: 'epicc',
      code: 'PRJ_002',
      year: '2026',
      title: "EPICC, vitrine statique",
      summary:
        "Site vitrine statique de l’agence EPICC : accueil et fiches projets, lisible même sans JavaScript, optimisé pour le référencement.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "EPICC (epiccommunication.fr) présente son offre et ses réalisations : Amafolia, Viandes des Sommets, Origin et Les Trois Sœurs. Le besoin : un site rapide, durable, simple à héberger et à faire évoluer.",
          ],
        },
        {
          heading: "Réalisation",
          paragraphs: [
            "Le build produit du HTML, du CSS, des images WebP et un petit script pour l’animation du manifeste et la préparation du message de contact. Les pages se lisent et se parcourent aussi sans JavaScript.",
            "Le contenu (projets, offres, mentions légales, réseaux sociaux) vit dans des fichiers dédiés, séparés des composants de la vitrine : modifier un texte ne touche pas au code d’affichage. Le formulaire de contact passe par Web3Forms et les publications Instagram par un widget.",
          ],
        },
        {
          heading: "SEO et publication",
          paragraphs: [
            "URL canoniques, partage social et données structurées sont dérivés de l’adresse publique fournie au build. Des tests de bout en bout vérifient notamment le SEO de l’accueil, la navigation mobile et les fiches projets.",
            "Le dossier produit suffit pour un hébergement statique. Le déploiement est prévu sur IONOS, avec redirection HTTPS et cache des fichiers, ou sur GitHub Pages via GitHub Actions, avec vérifications automatiques avant publication.",
          ],
        },
      ],
      stack: ["HTML", "CSS", "WebP", "Playwright", "GitHub Actions", "SEO"],
    },
    {
      slug: 'doublem',
      code: 'PRJ_003',
      year: '2026',
      title: "DoubleM, application à deux",
      summary:
        "Application mobile pour partager messages, notes, calendrier, jeux, quiz et restaurants dans un espace à deux, avec une API Hono et un accès IA par MCP.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "DoubleM est un espace privé pour deux personnes : messages, notes, courses, calendrier, jeux, quiz, restaurants et films au même endroit. L’accueil est un tableau de bord compact : prochain rendez-vous, compteurs, actions rapides et reprise de la dernière note ou de la partie en cours. Les photos de profil restent uniquement sur chaque appareil.",
          ],
        },
        {
          heading: "Application mobile",
          paragraphs: [
            "Application Expo (React Native) avec Expo Router. Le code est séparé en domaine, application, infrastructure et présentation. Quatre thèmes fixes, notifications push, widgets iOS, agenda avec packs de dates (fêtes, jours fériés) et filtres, carte des restaurants.",
          ],
        },
        {
          heading: "API et DDD",
          paragraphs: [
            "L’API Hono en TypeScript suit la même séparation : domaine, cas d’usage et ports, adaptateurs HTTP, PostgreSQL transactionnel et notifications via un outbox relationnel. Les mutations utilisent une révision d’espace pour refuser les écrasements concurrents.",
            "Les modifications venues de l’IA passent par un agrégat de domaine qui porte les règles des notes, dossiers, quiz, événements, restaurants et films ; les cas d’usage ne modifient jamais les données directement.",
          ],
        },
        {
          heading: "Connexion Google et MCP",
          paragraphs: [
            "Connexion Google et association des comptes existants. Un serveur MCP expose à des assistants IA, en lecture comme en écriture, des outils de dossiers, de recherche globale et d’aperçu de l’espace.",
          ],
        },
      ],
      stack: ["Expo", "React Native", "Hono", "PostgreSQL", "DDD", "MCP"],
    },
    {
      slug: 'project-orcon',
      code: 'PRJ_004',
      year: '2026',
      title: "Project Orcon, surveillance d’erreurs navigateur",
      summary:
        "Parcours complet de suivi d’erreurs : un SDK navigateur capture les incidents, une API Hono les conserve, un dashboard permet de les examiner.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "Comprendre ce qui casse côté navigateur, de bout en bout : une démo React déclenche de vrais incidents, le SDK les capture et les envoie, l’API les ingère, SQLite les conserve et le dashboard permet de les examiner. Six scénarios : exception dans un timer, rejet de promesse non géré, erreur de rendu React, vrai HTTP 500, panne réseau et refus métier explicite.",
          ],
        },
        {
          heading: "SDK navigateur",
          paragraphs: [
            "Paquet npm autonome en ESM avec déclarations TypeScript : capture des erreurs, transport HTTP, filtre beforeSend pour exclure un événement, et Error Boundary React fournie dans un export séparé.",
          ],
        },
        {
          heading: "Contrat d’ingestion",
          paragraphs: [
            "Un contrat versionné, partagé par le SDK et l’API, décrit chaque événement : empreinte, gravité, pile, page, session, requête HTTP, traces de navigation. Il est validé par des schémas. Une clé publique d’ingestion n’autorise jamais la lecture du dashboard, qui passe par un proxy serveur portant une clé de lecture.",
          ],
        },
        {
          heading: "Architecture",
          paragraphs: [
            "Monorepo Nx en DDD et architecture hexagonale. Trois contextes : capture, ingestion, investigation. Le domaine (événements, incidents, empreinte) ne dépend ni de Hono, ni de React, ni de SQLite ; les cas d’usage reçoivent dépôt, horloge et générateur d’identifiants par injection. Les règles de dépendance sont vérifiées par Nx et ESLint.",
          ],
        },
      ],
      stack: ["TypeScript", "Nx", "Hono", "React", "SQLite", "DDD"],
    },
    {
      slug: 'really-wurth',
      code: 'PRJ_005',
      year: '2020',
      title: "Really Würth",
      summary:
        "Plateforme web pour Würth France : les prescripteurs attribuent des badges OpenBadge aux élèves pour reconnaître leurs compétences comportementales.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "Würth France souhaitait valoriser les compétences comportementales des élèves, que les diplômes ne reflètent pas. Réponse : des badges numériques vérifiables au standard OpenBadge.",
          ],
        },
        {
          heading: "Réalisation",
          paragraphs: [
            "Plateforme web où les prescripteurs attribuent des badges aux élèves. Projet mené en équipe depuis janvier 2020, pendant ma formation à l’IN’TECH Sud.",
          ],
        },
      ],
      stack: ["OpenBadge", "Web"],
    },
    {
      slug: 'check-eat',
      code: 'PRJ_006',
      year: '2020',
      title: "Check Eat",
      summary:
        "Outils numériques de formation et de conformité sanitaire pour RestoProConsult, organisme de formation et de conseil culinaire.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "RestoProConsult forme et conseille des professionnels de la restauration. Le projet : numériser la formation et le suivi de la conformité aux règles d’hygiène alimentaire.",
          ],
        },
        {
          heading: "Réalisation",
          paragraphs: [
            "Outils numériques de formation et de conformité, conçus en équipe de février à juillet 2020.",
          ],
        },
      ],
      stack: ["Web", "Formation"],
    },
    {
      slug: 'upsa-calendar',
      code: 'PRJ_007',
      year: '2019',
      title: "UPSA Calendar",
      summary:
        "Application C# pour le groupe UPSA qui planifie automatiquement les réunions à partir des calendriers des participants.",
      chapters: [
        {
          heading: "Contexte",
          paragraphs: [
            "Trouver un créneau commun à plusieurs participants demande des échanges interminables. Le groupe UPSA voulait l’automatiser.",
          ],
        },
        {
          heading: "Réalisation",
          paragraphs: [
            "Application C# qui propose des créneaux d’après les calendriers des membres, récupérés via le portail Microsoft Azure. Développée en équipe de février à juillet 2019.",
          ],
        },
      ],
      stack: ["C#", "Microsoft Azure"],
    },
  ],
  skillGroups: [
    {
      slug: 'architecture',
      label: 'Architecture',
      skills: [
        { name: 'Domain-driven design', level: 5, note: 'Un langage commun avant tout modèle.', relatedTo: ['Modélisation de données'] },
        { name: 'Architecture hexagonale', level: 5, note: 'Ports et adaptateurs, depuis 2015.' },
        { name: 'Événements de domaine', level: 4, note: 'Journaux rejouables, audits faciles.' },
      ],
    },
    {
      slug: 'base-de-donnees',
      label: 'Base de données',
      skills: [
        { name: 'PostgreSQL', level: 3, note: 'Des requêtes lisibles, des index sobres.', relatedTo: ['NestJS'] },
        { name: 'SQL', level: 4, note: 'Des schémas clairs, des migrations sans surprise.', relatedTo: ['Java'] },
        { name: 'Modélisation de données', level: 4, note: 'Le modèle suit le domaine, pas l’inverse.' },
      ],
    },
    {
      slug: 'front',
      label: 'Front',
      skills: [
        { name: 'React', level: 4, note: 'Des interfaces sobres, des états simples.', relatedTo: ['TypeScript', 'HTML et CSS'] },
        { name: 'Angular', level: 3, note: 'Des composants typés, une structure imposée qui rassure.', relatedTo: ['TypeScript', 'React'] },
        { name: 'HTML et CSS', level: 4, note: 'Une mise en page propre, sans bibliothèque lourde.' },
        { name: 'Accessibilité', level: 3, note: 'Clavier, contrastes et lecteurs d’écran dès la conception.', relatedTo: ['HTML et CSS'] },
      ],
    },
    {
      slug: 'front-et-back',
      label: 'Front et back',
      hubless: true,
      skills: [
        { name: 'TypeScript', level: 5, note: 'Ma langue de travail depuis 2016, du navigateur au serveur.', relatedTo: ['React', 'Angular', 'NestJS', 'Node.js'] },
        { name: 'JavaScript', level: 5, note: 'Le même langage des deux côtés de l’API.', relatedTo: ['React', 'Angular', 'TypeScript', 'Node.js'] },
        { name: 'Node.js', level: 4, note: 'Le serveur en TypeScript, avec les mêmes types que le client.', relatedTo: ['JavaScript', 'NestJS'] },
      ],
    },
    {
      slug: 'back',
      label: 'Back',
      skills: [
        { name: 'NestJS', level: 4, note: 'Des modules propres, des tests rapides.', relatedTo: ['TypeScript', 'Node.js', 'API REST', 'Architecture hexagonale'] },
        { name: 'Java', level: 3, note: 'Des services robustes, typés et testables.', relatedTo: ['API REST'] },
        { name: 'Spring', level: 3, note: 'Injection de dépendances et services testables sur la JVM.', relatedTo: ['Java', 'API REST'] },
        { name: 'C#', level: 3, note: 'Appris à l’IN’TECH Sud, sur des projets clients.', relatedTo: ['API REST'] },
        { name: 'API REST', level: 4, note: 'Des contrats clairs entre le front et le back.' },
      ],
    },
    {
      slug: 'devops',
      label: 'DevOps',
      skills: [
        { name: 'Docker', level: 4, note: 'Des environnements identiques du poste à la production.', relatedTo: ['CI/CD'] },
        { name: 'Pipeline', level: 4, note: 'Build, tests et analyse enchaînés à chaque commit.', relatedTo: ['CI/CD'] },
        { name: 'CI/CD', level: 4, note: 'Livrer souvent, en petit, avec un retour rapide.' },
        { name: 'Git', level: 5, note: 'Un historique lisible, des commits atomiques.', relatedTo: ['CI/CD'] },
      ],
    },
    {
      slug: 'pratiques',
      label: 'Pratiques',
      skills: [
        { name: 'Développement piloté par les tests', level: 5, note: 'Écrire l’échec avant la solution.', relatedTo: ['Pipeline'] },
        { name: 'Revue de code', level: 4, note: 'Relire pour comprendre, pas pour juger.' },
        { name: 'Mentorat', level: 4, note: 'Trois équipes montées de zéro.' },
      ],
    },
  ],
  contact: {
    email: 'bonjour@l1f3.example',
    availability: 'Ouvert aux missions de conseil à partir du printemps prochain.',
    responseTime: 'Réponse sous 48 heures ouvrées',
    location: 'Toulouse et périphérie · missions à distance acceptées',
    topics: ['Audit d’architecture', 'Refonte en domaines autonomes', 'Formation et mentorat d’équipe'],
  },
};

export class StaticPortfolioRepository implements PortfolioRepository {
  load(): Portfolio {
    return fictionalPortfolio;
  }
}
