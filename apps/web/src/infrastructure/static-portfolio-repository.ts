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
    },
    {
      slug: 'compagnie-meridian',
      period: '2018 — 2023',
      organisation: 'Compagnie Meridian',
      title: 'Ingénieur logiciel senior',
      summary:
        "Conception d'un moteur de tarification événementiel, de la modélisation du domaine jusqu'à l'exploitation.",
    },
    {
      slug: 'studio-ferrite',
      period: '2013 — 2018',
      organisation: 'Studio Ferrite',
      title: 'Développeur full-stack',
      summary:
        "Premiers produits web de bout en bout, de l'atelier de cadrage à la maintenance. Goût durable pour les petites équipes.",
    },
  ],
  posts: [
    {
      slug: 'frontiere-avant-domaine',
      date: '12 NOV 2026',
      topic: 'Architecture',
      title: 'Pourquoi je dessine toujours la frontière avant le domaine',
      summary:
        "Une frontière nette se corrige en une soirée, un domaine mal découpé en un trimestre. Retour sur trois refontes où l'ordre a tout changé.",
      readingMinutes: 7,
    },
    {
      slug: 'tests-qui-font-peur',
      date: '03 SEP 2026',
      topic: 'Tests',
      title: 'Des tests qui font peur, et pourquoi on les garde',
      summary:
        "Un bon test échoue bruyamment et dit pourquoi. Ma méthode pour écrire ceux que l'équipe n'ose plus supprimer.",
      readingMinutes: 5,
    },
    {
      slug: 'journal-des-decisions',
      date: '20 MAI 2026',
      topic: 'Carnet',
      title: 'Noter les décisions : le journal qui évite les débats en boucle',
      summary:
        "Comment une page par décision d'architecture a remplacé trois réunions mensuelles, et ce qu'il faut y écrire.",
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
      stack: ['NestJS', 'PostgreSQL', 'React'],
    },
    {
      slug: 'cadran',
      code: 'LOG_002',
      year: '2023',
      title: 'Cadran, moteur de tarification',
      summary:
        'Calcul de prix par règles composables, rejouable à n’importe quelle date pour auditer chaque décision.',
      stack: ['TypeScript', 'Event sourcing'],
    },
    {
      slug: 'almanach',
      code: 'LOG_003',
      year: '2021',
      title: 'Almanach, base de connaissances',
      summary:
        "Outil interne d'archivage des décisions d'architecture, relu et indexé par les équipes chaque semaine.",
      stack: ['Markdown', 'Recherche plein texte'],
    },
  ],
  skillGroups: [
    {
      slug: 'architecture',
      label: 'Architecture',
      skills: [
        { name: 'Domain-driven design', level: 5 },
        { name: 'Architecture hexagonale', level: 5 },
        { name: 'Événements de domaine', level: 4 },
      ],
    },
    {
      slug: 'developpement',
      label: 'Développement',
      skills: [
        { name: 'TypeScript', level: 5 },
        { name: 'NestJS', level: 4 },
        { name: 'React', level: 4 },
        { name: 'PostgreSQL', level: 3 },
      ],
    },
    {
      slug: 'pratiques',
      label: 'Pratiques',
      skills: [
        { name: 'Développement piloté par les tests', level: 5 },
        { name: 'Revue de code', level: 4 },
        { name: 'Mentorat', level: 4 },
      ],
    },
  ],
  contact: {
    email: 'bonjour@l1f3.example',
    availability: 'Ouvert aux missions de conseil à partir du printemps prochain.',
  },
};

export class StaticPortfolioRepository implements PortfolioRepository {
  load(): Portfolio {
    return fictionalPortfolio;
  }
}
