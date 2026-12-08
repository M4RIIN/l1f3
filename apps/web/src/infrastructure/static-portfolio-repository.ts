import { PortfolioRepository } from '../application/ports/portfolio-repository';
import { Portfolio } from '../domain/portfolio';

const fictionalPortfolio: Portfolio = {
  identity: {
    handle: 'L1F3',
    firstName: 'Marin',
    role: 'Architecte logiciel',
    tagline: 'Je dessine des logiciels comme on dessinait l’an 2000 en 1965 : en grand, à la règle, avec un optimisme têtu.',
    introduction:
      "Quatorze ans à démonter des systèmes qui devaient « tenir cinq ans » et tenaient dix. J'aime les frontières nettes, les tests qui font peur et les noms de variables que l'on comprend à minuit. Ce site range mon parcours, mes chantiers et mes notes.",
    facts: [
      { value: '14 ans', label: 'à dessiner des systèmes' },
      { value: '27', label: 'systèmes livrés en production' },
      { value: '3', label: 'équipes montées de zéro' },
    ],
  },
  experiences: [
    {
      period: '2023 — aujourd’hui',
      organisation: 'Atelier Halcyon',
      title: 'Architecte principal',
      summary:
        "Refonte d'une plateforme de logistique en domaines autonomes. Réduction de moitié du délai entre une idée et sa mise en production.",
    },
    {
      period: '2018 — 2023',
      organisation: 'Compagnie Meridian',
      title: 'Ingénieur logiciel senior',
      summary:
        "Conception d'un moteur de tarification événementiel, de la modélisation du domaine jusqu'à l'exploitation.",
    },
    {
      period: '2013 — 2018',
      organisation: 'Studio Ferrite',
      title: 'Développeur full-stack',
      summary:
        "Premiers produits web de bout en bout, de l'atelier de cadrage à la maintenance. Goût durable pour les petites équipes.",
    },
  ],
  projects: [
    {
      code: 'LOG_001',
      year: '2025',
      title: 'Vigie, tour de contrôle logistique',
      summary:
        'Suivi de flotte en temps réel pour quarante entrepôts, bâti sur une architecture hexagonale et des événements de domaine.',
      stack: ['NestJS', 'PostgreSQL', 'React'],
    },
    {
      code: 'LOG_002',
      year: '2023',
      title: 'Cadran, moteur de tarification',
      summary:
        'Calcul de prix par règles composables, rejouable à n’importe quelle date pour auditer chaque décision.',
      stack: ['TypeScript', 'Event sourcing'],
    },
    {
      code: 'LOG_003',
      year: '2021',
      title: 'Almanach, base de connaissances',
      summary:
        "Outil interne d'archivage des décisions d'architecture, relu et indexé par les équipes chaque semaine.",
      stack: ['Markdown', 'Recherche plein texte'],
    },
  ],
  skillGroups: [
    { label: 'Architecture', items: ['Domain-driven design', 'Architecture hexagonale', 'Événements de domaine'] },
    { label: 'Développement', items: ['TypeScript', 'NestJS', 'React', 'PostgreSQL'] },
    { label: 'Pratiques', items: ['Développement piloté par les tests', 'Revue de code', 'Mentorat'] },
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
