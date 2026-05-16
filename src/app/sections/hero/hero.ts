import { Component } from '@angular/core';

type Language = 'en' | 'de';
interface HeroContent {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  primaryButton: string;
  secondaryButton: string;
}

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  language: Language = 'en';

  content: Record<Language, HeroContent> = {
    en: {
      badge: 'M.Sc. Data Science · Software Engineer',
      title: 'Building reliable software and data-driven systems',
      highlight: 'from full-stack apps to AI workflows.',
      subtitle:
        'I am a Data Science graduate from TU Braunschweig with 4+ years of software engineering experience across TypeScript, Angular, React, Node.js, Python, databases, and machine learning systems.',
      primaryButton: 'View Projects',
      secondaryButton: 'Contact Me',
    },
    de: {
      badge: 'M.Sc. Data Science · Softwareentwickler',
      title: 'Ich entwickle zuverlässige Software und datengetriebene Systeme',
      highlight: 'von Full-Stack-Anwendungen bis zu KI-Workflows.',
      subtitle:
        'Ich bin Data-Science-Absolvent der TU Braunschweig mit über 4 Jahren Erfahrung in Softwareentwicklung, TypeScript, Angular, React, Node.js, Python, Datenbanken und Machine Learning.',
      primaryButton: 'Projekte ansehen',
      secondaryButton: 'Kontakt aufnehmen',
    },
  };

  get hero(): HeroContent {
    return this.content[this.language];
  }
}
