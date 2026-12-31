import type { ResumeConfig } from './types'

export const resumeConfig: ResumeConfig = {
  personal: {
    name: 'William Karcher',
    photoBackEmoji: '🦎',
    title: {
      fr: 'Chargé d’études naturaliste',
      en: 'Wildlife Survey Ecologist',
    },
    subtitle: {
      fr: 'Herpétologie · Entomofaune · Avifaune · Photographie naturaliste',
      en: 'Herpetology · Entomofauna · Ornithology · Wildlife Photography',
    },
    location: 'Châlons-en-Champagne, France',
  },
  seo: {
    title: 'William Karcher — Chargé d’études naturaliste',
    description: 'CV interactif de William Karcher, chargé d’études naturaliste spécialisé en herpétologie, entomofaune et avifaune.',
  },
  languages: {
    default: 'fr',
    available: ['fr', 'en'],
    labels: {
      fr: 'FR',
      en: 'EN',
    },
  },
  contact: [
    { type: 'linkedin', label: 'William Karcher', href: 'https://www.linkedin.com/in/william-karcher-7ab61623b/' },
    { type: 'website', label: 'iNaturalist', href: 'https://www.inaturalist.org/people/7484810' },
    { type: 'email', label: 'williamkarcher2002@yahoo.fr' },
    { type: 'phone', label: '06 15 70 07 57' },
    { type: 'location', label: 'Châlons-en-Champagne, France' },
  ],
  skills: [
    {
      title: { fr: 'Langues', en: 'Languages' },
      type: 'languages',
      items: [
        { name: { fr: 'Français', en: 'French' }, level: { fr: 'Langue maternelle', en: 'Native' } },
        { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Bilingue', en: 'Bilingual' } },
      ],
    },
    {
      title: { fr: 'Cartographie et SIG', en: 'Mapping and GIS' },
      type: 'badges',
      items: [
        { name: 'QGIS', color: '#589632' },
        { name: 'QField', color: '#589632' },
      ],
    },
    {
      title: { fr: 'Synthèse, rédaction et bibliographie', en: 'Reporting, Writing and Naturalist Databases' },
      type: 'badges',
      items: [
        { name: 'Microsoft Word', color: '#2B579A' },
        { name: 'GBIF', color: '#4B6B4B' },
        { name: 'Faune-France', color: '#D86A32' },
        { name: 'iNaturalist', color: '#74AC00' },
        { name: 'VNEI', color: '#8B654A' },
      ],
    },
    {
      title: { fr: 'Herpétologie', en: 'Herpetology' },
      type: 'badges',
      items: [
        { name: 'POPReptile', color: '#4C8060' },
        { name: 'POPAmphibien', color: '#4C8060' },
        { name: 'CMR', color: '#4C8060' },
      ],
    },
    {
      title: { fr: 'Expertise herpétologique', en: 'Herpetological Expertise' },
      type: 'text',
      items: [
        { name: { fr: 'Bonne connaissance de la faune herpétologique française', en: 'Good knowledge of French herpetofauna' } },
        { name: { fr: 'Bonne connaissance des aménagements et de la gestion des milieux favorables aux reptiles et aux amphibiens', en: 'Good knowledge of habitat management and habitat enhancements benefiting reptiles and amphibians' } },
      ],
    },
    {
      title: { fr: 'Entomologie', en: 'Entomology' },
      type: 'badges',
      items: [
        { name: { fr: 'Rhopalocères', en: 'Butterflies' }, color: '#D9A441' },
        { name: { fr: 'Orthoptères', en: 'Orthoptera' }, color: '#78934A' },
        { name: { fr: 'Odonates', en: 'Odonata' }, color: '#4B91A8' },
      ],
    },
    {
      title: { fr: 'Avifaune', en: 'Bird Surveys' },
      type: 'badges',
      items: [
        { name: 'IPA', color: '#477A9B' },
        { name: { fr: 'Comptages migratoires', en: 'Migration counts' }, color: '#477A9B' },
        { name: 'Wetland', color: '#477A9B' },
      ],
    },
    {
      title: { fr: 'Acoustique', en: 'Bioacoustics' },
      type: 'badges',
      items: [
        { name: 'Song Meter Micro 2 (SMM2)', color: '#806B9B' },
        { name: { fr: 'Analyse acoustique passive', en: 'Passive acoustic monitoring' }, color: '#806B9B' },
        { name: 'Audacity', color: '#2B6D8A' },
        { name: 'Chirpity', color: '#806B9B' },
      ],
    },
    {
      title: { fr: 'Mobilité', en: 'Mobility' },
      type: 'text',
      items: [
        { name: { fr: 'Permis B et véhicule 4x4', en: 'Category B driving licence and 4x4 vehicle' } },
      ],
    },
    {
      title: { fr: 'Qualités personnelles', en: 'Personal Qualities' },
      type: 'text',
      items: [
        { name: { fr: 'Autonomie, rigueur, curiosité, patience, ponctualité, écoute et discrétion', en: 'Autonomy, attention to detail, curiosity, patience, punctuality, attentive listening and discretion' } },
      ],
    },
  ],
  experiences: [
    {
      id: 'auddice-grand-est',
      company: { fr: 'Auddicé Grand-Est (51)', en: 'Auddicé Grand-Est (Marne, France)' },
      role: { fr: 'Chargé d’études faune', en: 'Wildlife Survey Ecologist' },
      type: { fr: 'CDI', en: 'Permanent position' },
      period: { fr: 'Juillet 2025 – Aujourd’hui', en: 'July 2025 – Present' },
      description: {
        fr: 'Réalisation d’inventaires naturalistes dans le cadre d’études d’impact, synthèse et rédaction de VNEI.',
        en: 'Carrying out wildlife surveys for environmental impact assessments, and preparing and writing ecological assessment reports.',
      },
      techs: ['QGIS', 'QField', 'Word'],
      isHighlighted: true,
      details: {
        context: {
          fr: 'Études naturalistes portant sur l’entomofaune, l’herpétofaune et l’avifaune.',
          en: 'Ecological studies focusing on entomofauna, herpetofauna and birds.',
        },
        tasks: {
          fr: [
            'Réalisation d’inventaires d’études d’impact : entomofaune, herpétofaune et avifaune',
            'Synthèse et rédaction des Volets Naturels des Études d’Impact (VNEI)',
            'Création, amélioration et standardisation de méthodes d’inventaires',
          ],
          en: [
            'Conducting wildlife surveys for environmental impact assessments, covering entomofauna, herpetofauna and birds',
            'Compiling findings and writing ecological sections of environmental impact assessments',
            'Creating, improving and standardising survey methods',
          ],
        },
        env: {
          fr: 'Inventaires naturalistes / SIG / synthèse bibliographique / rédaction de VNEI',
          en: 'Wildlife surveys / GIS / literature reviews / ecological impact assessment reporting',
        },
      },
    },
    {
      id: 'cpie-pays-oise',
      company: { fr: 'CPIE des Pays de l’Oise (60)', en: 'CPIE des Pays de l’Oise (Oise, France)' },
      role: { fr: 'Stagiaire chargé de missions herpétologiques', en: 'Herpetology Project Officer Intern' },
      type: { fr: 'Stage', en: 'Internship' },
      period: { fr: 'Mars 2025 – Juin 2025', en: 'March 2025 – June 2025' },
      description: {
        fr: 'Participation aux inventaires standardisés des reptiles et des amphibiens et formulation de suggestions d’actions de gestion.',
        en: 'Taking part in standardised reptile and amphibian surveys and suggesting habitat management actions.',
      },
      techs: ['POPReptile', 'POPAmphibien'],
      details: {
        context: {
          fr: 'Stage consacré aux missions de connaissance et de suivi des populations de reptiles et d’amphibiens.',
          en: 'Internship focused on surveying and monitoring reptile and amphibian populations.',
        },
        tasks: {
          fr: [
            'Réalisation d’inventaires POPReptile',
            'Réalisation d’inventaires POPAmphibien',
            'Formulation de suggestions d’actions de gestion',
          ],
          en: [
            'Carrying out POPReptile monitoring surveys',
            'Carrying out POPAmphibien monitoring surveys',
            'Suggesting habitat management actions',
          ],
        },
        env: {
          fr: 'Protocoles POPReptile et POPAmphibien / inventaires de terrain',
          en: 'POPReptile and POPAmphibien protocols / field surveys',
        },
      },
    },
    {
      id: 'natagora-couleuvre-helvetique',
      company: { fr: 'Natagora – Belgique', en: 'Natagora – Belgium' },
      role: { fr: 'Stagiaire – Étude sur la Couleuvre helvétique', en: 'Intern – Grass Snake Study' },
      type: { fr: 'Stage', en: 'Internship' },
      period: { fr: 'Avril 2024 – Août 2024', en: 'April 2024 – August 2024' },
      description: {
        fr: 'Recherche et étude de sites de ponte de la Couleuvre helvétique et participation à un protocole de capture-marquage-recapture.',
        en: 'Researching and studying grass snake egg-laying sites and taking part in a capture-mark-recapture protocol.',
      },
      techs: ['CMR'],
      details: {
        context: {
          fr: 'Étude consacrée à l’écologie de la reproduction de la Couleuvre helvétique.',
          en: 'Study focusing on the reproductive ecology of the grass snake.',
        },
        tasks: {
          fr: [
            'Recherche et étude des sites de ponte',
            'Participation à un protocole de capture-marquage-recapture (CMR)',
          ],
          en: [
            'Searching for and studying egg-laying sites',
            'Taking part in a capture-mark-recapture (CMR) protocol',
          ],
        },
        env: {
          fr: 'Prospections herpétologiques / recherche de sites de ponte / CMR',
          en: 'Herpetological field surveys / egg-laying site searches / capture-mark-recapture',
        },
      },
    },
  ],
  education: [
    {
      school: { fr: 'OPIE', en: 'OPIE' },
      degree: { fr: 'Formation Orthoptères niveau 1', en: 'Orthoptera Identification – Level 1' },
      specialty: {
        fr: 'Utilisation des clés d’identification des genres et espèces, vocabulaire anatomique et méthodes d’inventaires.',
        en: 'Use of identification keys for genera and species, anatomical vocabulary and survey methods.',
      },
      period: '2026',
    },
    {
      school: { fr: 'Olivier Swift', en: 'Olivier Swift' },
      degree: { fr: 'Identification acoustique et visuelle des Grenouilles vertes (Pelophylax)', en: 'Acoustic and Visual Identification of Green Frogs (Pelophylax)' },
      specialty: {
        fr: 'Identification acoustique, identification en main, taxonomie et biologie des espèces.',
        en: 'Acoustic identification, in-hand identification, taxonomy and species biology.',
      },
      period: '2026',
    },
    {
      school: { fr: 'Université Catholique de l’Ouest – Angers', en: 'Catholic University of the West – Angers' },
      degree: { fr: 'Licence professionnelle Métiers de la Gestion et de la Protection de l’Environnement', en: 'Professional Bachelor’s Degree in Environmental Management and Protection' },
      period: '2024 - 2025',
    },
    {
      school: { fr: 'Institut Supérieur de l’Environnement – Versailles', en: 'Higher Institute of the Environment – Versailles' },
      degree: { fr: '3e année de Bachelor d’Environnement', en: 'Third Year of the Bachelor’s Degree in Environmental Studies' },
      period: '2023 - 2024',
    },
    {
      school: { fr: 'IUT de Saint-Brieuc (22)', en: 'Saint-Brieuc University Institute of Technology (France)' },
      degree: { fr: 'Licence professionnelle Management de l’Innovation de la Production et de la Sécurité alimentaire', en: 'Professional Bachelor’s Degree in Production Innovation Management and Food Safety' },
      period: '2022 - 2023',
    },
    {
      school: { fr: 'IUT Thionville-Yutz', en: 'Thionville-Yutz University Institute of Technology' },
      degree: { fr: 'DUT Génie Biologique', en: 'University Diploma of Technology in Biological Engineering' },
      specialty: {
        fr: 'Option Industries Agroalimentaires et Biologiques',
        en: 'Food and Biological Industries specialisation',
      },
      period: '2021 - 2023',
    },
    {
      school: { fr: 'Lycée Louis Bertrand', en: 'Lycée Louis Bertrand' },
      degree: { fr: 'Baccalauréat STL – Sciences et Technologies de Laboratoire', en: 'STL Baccalaureate – Laboratory Sciences and Technologies' },
      specialty: {
        fr: 'Option Biotechnologies – Mention Bien',
        en: 'Biotechnology specialisation – With Honours',
      },
      period: '2020',
    },
  ],
  projects: [
    {
      id: 'voyage-herpetologique-vietnam',
      title: { fr: 'Voyage herpétologique au Vietnam', en: 'Herpetological Trip to Vietnam' },
      description: {
        fr: 'Voyage naturaliste de 20 jours en 2026 consacré à la découverte et à l’observation de la biodiversité herpétologique vietnamienne.',
        en: 'A 20-day naturalist trip in 2026 focused on discovering and observing the herpetological diversity of Vietnam.',
      },
      techs: [],
    },
  ],
  hobbies: [
    {
      title: { fr: 'Photographie naturaliste et macro', en: 'Wildlife and Macro Photography' },
      details: [
        { fr: 'Photographie de la faune et de la biodiversité', en: 'Wildlife and biodiversity photography' },
      ],
    },
    {
      title: { fr: 'Herpétologie', en: 'Herpetology' },
      details: [
        { fr: 'Création et suivi d’un site POPReptile dans la Marne (51) en 2026', en: 'Setting up and monitoring a POPReptile survey site in Marne, France, in 2026' },
        { fr: 'Prospections régulières sur le temps libre : amélioration des connaissances locales et actualisation de données anciennes', en: 'Regular surveys in personal time to improve local knowledge and update historical records' },
        { fr: 'Bénévolat pour une étude par capture-marquage-recapture de la Vipère d’Orsini (1 semaine, 2026, CEN PACA)', en: 'One week of volunteer capture-mark-recapture work on Orsini’s viper (2026, CEN PACA)' },
        { fr: 'Participation aux congrès de la SHF (2024, 2025 et 2026)', en: 'Attendance at SHF conferences (2024, 2025 and 2026)' },
      ],
    },
    {
      title: { fr: 'Entomologie', en: 'Entomology' },
      details: [
        { fr: 'Prospections régulières de rhopalocères, orthoptères et odonates sur le temps libre', en: 'Regular personal surveys of butterflies, orthopterans and odonates' },
        { fr: 'Amélioration des connaissances locales et actualisation de données anciennes', en: 'Improving local knowledge and updating historical records' },
        { fr: 'Participation aux 24h de la biodiversité 2026 dans la Marne', en: 'Participation in the 2026 24 Hours of Biodiversity event in Marne, France' },
        { fr: 'Renfort aux prospections pour l’ABC des Canaux de Moselle Sud', en: 'Supporting surveys for the Atlas of Municipal Biodiversity (ABC) of the Southern Moselle Canals' },
      ],
    },
    {
      title: { fr: 'Avifaune', en: 'Birdwatching and Bird Surveys' },
      details: [
        { fr: 'Prospections locales au lac du Der et dans les étangs alentours (51)', en: 'Local surveys at Lac du Der and surrounding ponds (Marne, France)' },
        { fr: 'Pose d’enregistreur SMM2 et analyse acoustique passive des cris d’oiseaux migrateurs nocturnes', en: 'Deployment of an SMM2 recorder and passive acoustic analysis of nocturnal migratory bird calls' },
        { fr: 'Comptages Wetland (2026)', en: 'Wetland counts (2026)' },
        { fr: 'Comptage de migration à l’Angibourgère (49) en 2024', en: 'Migration count at Angibourgère (Maine-et-Loire, France) in 2024' },
      ],
    },
    {
      title: { fr: 'Vie associative et partage de données', en: 'Volunteering and Citizen Science' },
      details: [
        { fr: 'Membre du groupe jeune LPO Champagne-Ardenne (2026)', en: 'Member of the LPO Champagne-Ardenne youth group (2026)' },
        { fr: 'Membre du groupe jeune Anjou (49) (2024–2025)', en: 'Member of the Anjou youth group (Maine-et-Loire, France) (2024–2025)' },
        { fr: 'Participation à des sorties naturalistes avec la LPO, le ReNArd, le CEN et le groupe Bourdons Grand-Est', en: 'Participation in naturalist outings with LPO, ReNArd, CEN and the Grand-Est Bumblebee Group' },
        { fr: 'Transmission de données naturalistes sur iNaturalist et Faune-France', en: 'Sharing wildlife observations through iNaturalist and Faune-France' },
      ],
    },
  ],
  theme: {
    preset: 'warm',
  },
  labels: {
    sections: {
      contact: { fr: 'CONTACT', en: 'CONTACT' },
      skills: { fr: 'COMPÉTENCES', en: 'SKILLS' },
      experience: { fr: 'EXPÉRIENCES PROFESSIONNELLES', en: 'PROFESSIONAL EXPERIENCE' },
      education: { fr: 'FORMATION', en: 'EDUCATION' },
      projects: { fr: 'PROJETS', en: 'PROJECTS' },
      hobbies: { fr: 'IMPLICATIONS ET CENTRES D’INTÉRÊT', en: 'FIELD INVOLVEMENT AND INTERESTS' },
    },
    experience: {
      mainTasks: { fr: 'Missions principales :', en: 'Main responsibilities:' },
      moreTasks: { fr: 'autres missions...', en: 'more responsibilities...' },
      training: { fr: 'Formations :', en: 'Training:' },
      techEnv: { fr: 'Environnement technique :', en: 'Technical environment:' },
      technologies: { fr: 'Outils et méthodes', en: 'Tools and methods' },
    },
    actions: {
      clickHint: { fr: 'Cliquez sur les expériences pour voir plus de détails', en: 'Click on experiences to see more details' },
      switchTheme: { fr: 'Changer le thème', en: 'Switch theme' },
      downloadPdf: { fr: 'Télécharger le PDF', en: 'Download PDF' },
    },
  },
}
