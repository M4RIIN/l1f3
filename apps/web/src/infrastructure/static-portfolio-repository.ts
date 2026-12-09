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
      year: '—',
      title: 'Kube, plateforme multi-plugins',
      summary:
        "Plateforme extensible par plugins, bâtie sur une architecture hexagonale et du Domain-Driven Design.",
      insights: [
        {
          heading: 'Architecture',
          text: "Un cœur de domaine isolé par ports et adaptateurs ; chaque fonctionnalité s’ajoute sous forme de plugin sans toucher au noyau.",
        },
        {
          heading: 'Principes',
          text: "Architecture hexagonale, Domain-Driven Design et système multi-plugins pour faire évoluer le produit par extension.",
        },
      ],
      stack: ['Architecture hexagonale', 'DDD', 'Plugins'],
    },
    {
      slug: 'really-wurth',
      code: 'PRJ_002',
      year: '2020',
      title: 'Really Würth',
      summary:
        "Plateforme web pour Würth France : les prescripteurs attribuent des badges OpenBadge aux élèves pour reconnaître leurs compétences comportementales.",
      insights: [
        {
          heading: 'Contexte',
          text: "Valoriser les compétences comportementales des élèves par des badges numériques vérifiables.",
        },
        {
          heading: 'Réalisation',
          text: "Plateforme web de remise de badges OpenBadge, conçue en équipe depuis janvier 2020.",
        },
      ],
      stack: ['OpenBadge', 'Web'],
    },
    {
      slug: 'check-eat',
      code: 'PRJ_003',
      year: '2020',
      title: 'Check Eat',
      summary:
        "Outils numériques de formation et de conformité sanitaire pour RestoProConsult, organisme de formation et de conseil culinaire.",
      insights: [
        {
          heading: 'Contexte',
          text: "Former des professionnels de la restauration et suivre la conformité aux règles d’hygiène alimentaire.",
        },
        {
          heading: 'Réalisation',
          text: "Outils numériques de formation et de conformité, conçus en équipe de février à juillet 2020.",
        },
      ],
      stack: ['Web', 'Formation'],
    },
    {
      slug: 'upsa-calendar',
      code: 'PRJ_004',
      year: '2019',
      title: 'UPSA Calendar',
      summary:
        "Application C# pour le groupe UPSA qui planifie automatiquement les réunions à partir des calendriers des participants.",
      insights: [
        {
          heading: 'Contexte',
          text: "Trouver un créneau commun à plusieurs participants sans échanges de mails.",
        },
        {
          heading: 'Réalisation',
          text: "Application C# qui propose des créneaux d’après les calendriers récupérés via le portail Microsoft Azure, développée en équipe de février à juillet 2019.",
        },
      ],
      stack: ['C#', 'Microsoft Azure'],
    },
  ],
  skillGroups: [
    {
      slug: 'architecture',
      label: 'Architecture',
      skills: [
        { name: 'Domain-driven design', level: 5, note: 'Un langage commun avant tout modèle.' },
        { name: 'Architecture hexagonale', level: 5, note: 'Ports et adaptateurs, depuis 2015.' },
        { name: 'Événements de domaine', level: 4, note: 'Journaux rejouables, audits faciles.' },
      ],
    },
    {
      slug: 'developpement',
      label: 'Développement',
      skills: [
        { name: 'TypeScript', level: 5, note: 'Ma langue de travail depuis 2016.' },
        { name: 'NestJS', level: 4, note: 'Des modules propres, des tests rapides.' },
        { name: 'React', level: 4, note: 'Des interfaces sobres, des états simples.' },
        { name: 'PostgreSQL', level: 3, note: 'Des requêtes lisibles, des index sobres.' },
      ],
    },
    {
      slug: 'pratiques',
      label: 'Pratiques',
      skills: [
        { name: 'Développement piloté par les tests', level: 5, note: 'Écrire l’échec avant la solution.' },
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
