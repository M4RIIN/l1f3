import { PortfolioRepository } from '../application/ports/portfolio-repository';
import { Portfolio } from '../domain/portfolio';

const fictionalPortfolio: Portfolio = {
  identity: {
    handle: 'L1F3',
    firstName: 'Marin',
    role: 'Architecte logiciel',
    tagline: 'Je dessine des logiciels comme on dessinait l’an 2000 en 1965 : en grand, à la règle, avec un optimisme têtu.',
    introduction:
      "Quatorze ans à démonter des systèmes qui devaient « tenir cinq ans » et tenaient dix. J'aime les frontières nettes, les tests qui font peur et les noms de variables que l'on comprend à minuit. Ce site range mon parcours, mes notes et mes projets.",
    biography: [
      'Architecte logiciel depuis quatorze ans, je travaille là où un système a grandi plus vite que ses équipes : plateformes logistiques, moteurs de tarification, outils internes.',
      'Je dessine d’abord les frontières, j’écris les tests qui font peur, puis je laisse le domaine émerger. Je préfère les petites équipes, les décisions écrites et les noms qui se comprennent à minuit.',
    ],
    facts: [
      { value: '14 ans', label: 'à dessiner des systèmes' },
      { value: '27', label: 'systèmes livrés en production' },
      { value: '3', label: 'équipes montées de zéro' },
    ],
  },
  experiences: [
    {
      slug: 'atelier-halcyon',
      period: '2023 — aujourd’hui',
      organisation: 'Atelier Halcyon',
      title: 'Architecte principal',
      summary:
        "Refonte d'une plateforme de logistique en domaines autonomes. Réduction de moitié du délai entre une idée et sa mise en production.",
      insights: [
        {
          heading: 'Contexte',
          text: 'Une plateforme logistique monolithique, trente équipes qui se marchent dessus et des livraisons mensuelles redoutées.',
        },
        {
          heading: 'Missions',
          text: "Découpage en domaines autonomes, contrats d'événements entre équipes, comité d'architecture hebdomadaire de quarante minutes, pas une de plus.",
        },
        {
          heading: 'Résultat',
          text: 'Délai entre une idée et la production divisé par deux, et un incident majeur au lieu de sept sur l’année suivante.',
        },
      ],
      stack: ['DDD', 'NestJS', 'PostgreSQL', 'Kafka'],
    },
    {
      slug: 'compagnie-meridian',
      period: '2018 — 2023',
      organisation: 'Compagnie Meridian',
      title: 'Ingénieur logiciel senior',
      summary:
        "Conception d'un moteur de tarification événementiel, de la modélisation du domaine jusqu'à l'exploitation.",
      insights: [
        {
          heading: 'Contexte',
          text: 'Des tarifs événementiels calculés dans des tableurs, impossibles à rejouer ni à expliquer à un client mécontent.',
        },
        {
          heading: 'Missions',
          text: 'Modélisation du domaine avec les équipes métier, moteur de règles composables, journal d’événements rejouable à toute date.',
        },
        {
          heading: 'Résultat',
          text: 'Chaque prix devient auditable ; les litiges de facturation se règlent en quelques minutes au lieu de plusieurs jours.',
        },
      ],
      stack: ['TypeScript', 'Event sourcing', 'PostgreSQL'],
    },
    {
      slug: 'studio-ferrite',
      period: '2013 — 2018',
      organisation: 'Studio Ferrite',
      title: 'Développeur full-stack',
      summary:
        "Premiers produits web de bout en bout, de l'atelier de cadrage à la maintenance. Goût durable pour les petites équipes.",
      insights: [
        {
          heading: 'Contexte',
          text: 'Un studio de six personnes, des clients qui découvrent le web et des produits à livrer, du cadrage à la maintenance.',
        },
        {
          heading: 'Missions',
          text: 'Cadrage, conception, développement full-stack, déploiement puis support. Premiers tests automatisés, écrits avant l’heure.',
        },
        {
          heading: 'Résultat',
          text: 'Vingt-deux produits livrés, et un goût pour les petites équipes et les responsabilités partagées qui ne m’a plus quitté.',
        },
      ],
      stack: ['PHP', 'JavaScript', 'MySQL'],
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
      slug: 'vigie',
      code: 'LOG_001',
      year: '2025',
      title: 'Vigie, tour de contrôle logistique',
      summary:
        'Suivi de flotte en temps réel pour quarante entrepôts, bâti sur une architecture hexagonale et des événements de domaine.',
      insights: [
        {
          heading: 'Contexte',
          text: 'Quarante entrepôts, des flottes suivies sur des écrans différents et aucune vue commune pour réagir à un retard.',
        },
        {
          heading: 'Architecture',
          text: 'Cœur hexagonal en NestJS, événements de domaine publiés depuis PostgreSQL, interface React alimentée en temps réel.',
        },
        {
          heading: 'Résultat',
          text: 'Un écran unique pour toute la flotte ; les retards sont repérés avant que le client n’appelle.',
        },
      ],
      stack: ['NestJS', 'PostgreSQL', 'React'],
    },
    {
      slug: 'cadran',
      code: 'LOG_002',
      year: '2023',
      title: 'Cadran, moteur de tarification',
      summary:
        'Calcul de prix par règles composables, rejouable à n’importe quelle date pour auditer chaque décision.',
      insights: [
        {
          heading: 'Contexte',
          text: 'Les règles de prix changeaient chaque saison, sans historique : impossible de justifier un tarif passé.',
        },
        {
          heading: 'Architecture',
          text: 'Règles composables en TypeScript, journal d’événements en ajout seul, relecture à n’importe quelle date.',
        },
        {
          heading: 'Résultat',
          text: 'Chaque décision de prix est rejouée à l’identique ; un audit se fait en quelques minutes.',
        },
      ],
      stack: ['TypeScript', 'Event sourcing'],
    },
    {
      slug: 'almanach',
      code: 'LOG_003',
      year: '2021',
      title: 'Almanach, base de connaissances',
      summary:
        "Outil interne d'archivage des décisions d'architecture, relu et indexé par les équipes chaque semaine.",
      insights: [
        {
          heading: 'Contexte',
          text: 'Les décisions d’architecture vivaient dans des mails et des mémoires, et se perdaient à chaque départ.',
        },
        {
          heading: 'Architecture',
          text: 'Pages Markdown versionnées avec le code, index de recherche plein texte reconstruit à chaque fusion.',
        },
        {
          heading: 'Résultat',
          text: 'Relu chaque semaine par les équipes ; les mêmes débats ne reviennent plus.',
        },
      ],
      stack: ['Markdown', 'Recherche plein texte'],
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
    location: 'Paris · missions à distance acceptées',
    topics: ['Audit d’architecture', 'Refonte en domaines autonomes', 'Formation et mentorat d’équipe'],
  },
};

export class StaticPortfolioRepository implements PortfolioRepository {
  load(): Portfolio {
    return fictionalPortfolio;
  }
}
