// Mock data pour l'application mobile de développeur freelance
export const projectsData = [
  {
    id: 1,
    name: 'Application E-commerce',
    client: 'BoutiqueEnLigne SAS',
    status: 'Terminé',
    progress: 100,
    technologies: ['React Native', 'Node.js', 'MongoDB'],
    description: 'Conversion d'un site e-commerce en application mobile avec intégration de paiement et notifications push.'
  },
  {
    id: 2,
    name: 'Application Bancaire',
    client: 'FinTech Solutions',
    status: 'En cours',
    progress: 75,
    technologies: ['Flutter', 'Firebase', 'Kotlin'],
    description: 'Développement d'une application sécurisée avec authentification à deux facteurs et traitement de transactions.'
  },
  {
    id: 3,
    name: 'Application de Livraison',
    client: 'Rapido Services',
    status: 'En cours',
    progress: 45,
    technologies: ['React Native', 'Express', 'PostgreSQL'],
    description: 'Application de suivi en temps réel avec géolocalisation et système de notification.'
  },
  {
    id: 4,
    name: 'Réseau Social Mobile',
    client: 'ConnectMe Ltd',
    status: 'Planification',
    progress: 20,
    technologies: ['Swift', 'Django', 'AWS'],
    description: 'Plateforme sociale native avec partage de contenus multimédias et chat en direct.'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Sophie Martin',
    company: 'BoutiqueEnLigne SAS',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    comment: 'Notre application e-commerce a dépassé toutes nos attentes. Les ventes mobiles ont augmenté de 150% dès le premier mois !',
    rating: 5
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    company: 'FinTech Solutions',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
    comment: 'Un développeur exceptionnel qui comprend parfaitement les exigences de sécurité du secteur financier.',
    rating: 5
  },
  {
    id: 3,
    name: 'Claire Lefort',
    company: 'Rapido Services',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    comment: 'La rapidité de développement et la qualité du code nous ont impressionnés. Notre application fonctionne parfaitement.',
    rating: 4.8
  }
];

export const skills = [
  { name: 'React Native', level: 95 },
  { name: 'Flutter', level: 90 },
  { name: 'Swift (iOS)', level: 85 },
  { name: 'Kotlin (Android)', level: 85 },
  { name: 'Node.js', level: 90 },
  { name: 'Firebase', level: 85 },
  { name: 'UI/UX Mobile', level: 90 },
  { name: 'API RESTful', level: 95 },
  { name: 'GraphQL', level: 80 },
  { name: 'CI/CD Mobile', level: 85 }
];

export const services = [
  {
    id: 1,
    title: 'Développement Mobile',
    description: 'Création d'applications mobiles natives et hybrides pour iOS et Android avec une attention particulière à la performance.',
    icon: 'mobile'
  },
  {
    id: 2,
    title: 'Conversion Web vers Mobile',
    description: 'Transformation de sites web existants en applications mobiles performantes avec synchronisation des données.',
    icon: 'conversion'
  },
  {
    id: 3,
    title: 'Design UI/UX Mobile',
    description: 'Conception d'interfaces utilisateur intuitives et attrayantes optimisées pour l'expérience mobile.',
    icon: 'design'
  },
  {
    id: 4,
    title: 'API & Backend Mobile',
    description: 'Développement d'APIs robustes et évolutives spécialement conçues pour les applications mobiles.',
    icon: 'api'
  },
  {
    id: 5,
    title: 'Maintenance & Support',
    description: 'Services de maintenance continue, mises à jour et support technique pour garantir la pérennité de votre application.',
    icon: 'maintenance'
  },
  {
    id: 6,
    title: 'Conseil en Technologie Mobile',
    description: 'Accompagnement stratégique pour choisir les meilleures technologies adaptées à votre projet mobile.',
    icon: 'conseil'
  }
];

export const statsData = [
  { label: 'Projets Réalisés', value: 78 },
  { label: 'Clients Satisfaits', value: 65 },
  { label: 'Années d\'Expérience', value: 8 },
  { label: 'Technologies Maîtrisées', value: 16 }
];

export const processSteps = [
  {
    id: 1,
    title: 'Analyse des Besoins',
    description: 'Identification précise de vos objectifs et exigences pour l\'application mobile.',
    icon: 'analyse'
  },
  {
    id: 2,
    title: 'Design & Prototypage',
    description: 'Création de maquettes interactives et validation du design avant développement.',
    icon: 'design'
  },
  {
    id: 3,
    title: 'Développement',
    description: 'Codage de l\'application avec les meilleures pratiques et technologies adaptées.',
    icon: 'development'
  },
  {
    id: 4,
    title: 'Tests & Optimisation',
    description: 'Tests rigoureux sur différents appareils et optimisation des performances.',
    icon: 'testing'
  },
  {
    id: 5,
    title: 'Déploiement',
    description: 'Publication sur les stores et mise en place des stratégies de lancement.',
    icon: 'deployment'
  },
  {
    id: 6,
    title: 'Support & Évolution',
    description: 'Maintenance continue et évolutions selon les retours utilisateurs.',
    icon: 'support'
  }
];
