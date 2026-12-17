export const projects = [
  {
    title: 'FastNShare',
    type: 'Projet personnel',
    description:
      "Transfert de fichiers par code, sans compte. L'expéditeur dépose ses fichiers et transmet un code de 8 caractères ; le destinataire récupère un ZIP, téléchargeable une seule fois pendant 7 jours. Les fichiers sont envoyés en flux vers un stockage compatible S3.",
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Vitest', 'Playwright', 'GitHub Actions'],
    repo: 'https://github.com/Y0AZ/FastNShare',
    demo: 'https://fastshare-one.vercel.app'
  },
  {
    title: "Gestion d'emploi du temps",
    type: 'Projet universitaire en équipe',
    description:
      'Application de gestion des cours, des enseignants, des salles et des créneaux, avec vue calendrier et export PDF. Modélisation UML et MCD, API REST en Spring Boot, tests avec JUnit et Postman.',
    stack: ['Java', 'Spring Boot', 'Maven', 'PostgreSQL', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JUnit', 'Postman'],
    repo: 'https://github.com/Y0AZ/TimeTableManagement'
  }
]
