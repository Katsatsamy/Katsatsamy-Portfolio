import { useEffect, useState, type CSSProperties } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  Download,
  Globe2,
  GraduationCap,
  MapPin,
  Menu,
  Phone,
  Server,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

type ProjectCategory = 'Tous' | 'Front-end' | 'Back-end' | 'Mobile'
type ProjectVisualType = 'editor' | 'election' | 'hotel' | 'ticket' | 'restaurant'
type Language = 'fr' | 'en'

const englishTranslations: Record<string, string> = {
  'Projets': 'Projects',
  'Profil': 'Profile',
  'Parcours': 'Journey',
  'Tous': 'All',
  'Éditeur Word & Excel en ligne': 'Online Word & Excel editor',
  '2026 — En cours': '2026 — Ongoing',
  'Un environnement d’édition riche pensé pour créer, importer et exporter des documents Word directement dans le navigateur.': 'A rich editing environment designed to create, import and export Word documents directly in the browser.',
  'Développement de l’éditeur de texte et contribution au moteur Excel avec le parsing et la sérialisation OOXML en TypeScript.': 'Development of the text editor and contribution to the Excel engine through OOXML parsing and serialization in TypeScript.',
  'Plateforme de gestion d’élections': 'Election management platform',
  'Une application mobile et web qui centralise candidats, électeurs et résultats en temps réel pour les élections à Madagascar.': 'A mobile and web application that centralizes candidates, voters and real-time election results in Madagascar.',
  'Responsable back-end : conception de l’API REST Spring Boot et gestion de la base PostgreSQL au sein d’une équipe de six.': 'Back-end lead: designed the Spring Boot REST API and managed the PostgreSQL database within a six-person team.',
  'Hôtel': 'Hotel',
  'Site de réservation en ligne': 'Online booking website',
  'Un site de présentation clair avec un parcours de réservation intégré pour simplifier la préparation d’un séjour.': 'A clear showcase website with an integrated booking flow that makes planning a stay simple.',
  'Conception de l’interface et intégration du système de réservation.': 'Interface design and booking system integration.',
  'Plateforme d’achat et de réservation': 'Purchase and booking platform',
  'Une expérience web pour rechercher, acheter et réserver des tickets avec un suivi complet des commandes.': 'A web experience for finding, purchasing and booking tickets with full order tracking.',
  'Gestion des utilisateurs, des sessions et des commandes en base de données.': 'Management of users, sessions and orders in the database.',
  'Outil de gestion opérationnelle': 'Operations management tool',
  'Une application Java pour piloter les commandes, les menus, les tables et la facturation au même endroit.': 'A Java application for managing orders, menus, tables and billing in one place.',
  'Conception du schéma relationnel et développement de la logique métier.': 'Relational schema design and business logic development.',
  'Des fondations fiables, pensées pour évoluer sans perdre en clarté.': 'Reliable foundations designed to scale without losing clarity.',
  'Des interfaces fluides qui traduisent la complexité en expériences simples.': 'Fluid interfaces that turn complexity into simple experiences.',
  'Data & outils': 'Data & tools',
  'Des données structurées et un workflow propre, de la branche au déploiement.': 'Structured data and a clean workflow, from branch to deployment.',
  '2023 — Aujourd’hui': '2023 — Present',
  'Licence Informatique': 'Bachelor’s degree in Computer Science',
  'Haute École d’Informatique · Antananarivo': 'Haute École d’Informatique · Antananarivo',
  'Troisième année en cours — spécialisation développement Full Stack.': 'Third year in progress — specializing in Full Stack development.',
  'PACES · Médecine générale': 'PACES · General Medicine',
  'Faculté de Médecine · Mahajanga': 'Faculty of Medicine · Mahajanga',
  'Un parcours qui a renforcé ma rigueur, mon endurance et ma capacité d’apprentissage.': 'A journey that strengthened my discipline, endurance and ability to learn.',
  'Baccalauréat Série D': 'Scientific Baccalaureate · Series D',
  'Lycée Catholique Lucien Botovasoa': 'Lucien Botovasoa Catholic High School',
  'Obtenu avec mention Bien.': 'Graduated with honors.',
  'Enregistré': 'Saved',
  'Fichier': 'File',
  'Édition': 'Edit',
  'Insertion': 'Insert',
  'Propriétés': 'Properties',
  'Construire le futur du document.': 'Building the future of documents.',
  'Résultats en direct': 'Live results',
  'synchronisation active': 'active synchronization',
  'Participation': 'Turnout',
  'Temps réel': 'Real time',
  'API connectée': 'API connected',
  'ÉVADEZ-VOUS': 'ESCAPE',
  'Votre séjour commence ici.': 'Your stay starts here.',
  'ARRIVÉE': 'CHECK-IN',
  'DÉPART': 'CHECK-OUT',
  'Réserver': 'Book now',
  'ADMISSION GÉNÉRALE': 'GENERAL ADMISSION',
  'Bonjour Emilien': 'Hello Emilien',
  'Plats': 'Dishes',
  'Boissons': 'Drinks',
  'COMMANDE': 'ORDER',
  'Finaliser': 'Complete',
  'Mon rôle': 'My role',
  'Navigation': 'Navigation',
  'Me contacter': 'Contact me',
  'Développeur Full Stack': 'Full Stack Developer',
  'Disponible pour de nouvelles opportunités': 'Available for new opportunities',
  'Je transforme des besoins concrets en applications robustes, utiles et bien pensées — de l’API jusqu’à l’interface.': 'I turn concrete needs into robust, useful and thoughtfully designed applications — from API to interface.',
  'Explorer mes projets': 'Explore my work',
  'Télécharger mon CV': 'Download my résumé',
  'prêt à construire': 'ready to build',
  'Informatique en cours': 'Computer Science in progress',
  'Technologies pratiquées': 'Technologies used',
  'Projets sélectionnés': 'Selected projects',
  'Technologies maîtrisées': 'Technologies',
  'Projets sélectionnés — section': 'Selected projects',
  'Des projets qui répondent à de vrais usages, construits en autonomie ou au sein d’équipes pluridisciplinaires.': 'Projects built around real needs, independently or within multidisciplinary teams.',
  'Filtrer les projets': 'Filter projects',
  'Je choisis les bons outils pour créer des systèmes clairs, efficaces et agréables à faire évoluer.': 'I choose the right tools to create systems that are clear, efficient and easy to evolve.',
  'Le besoin avant la solution.': 'The need before the solution.',
  'Une architecture lisible.': 'A readable architecture.',
  'Simple, robuste, testable.': 'Simple, robust, testable.',
  'Avec l’équipe et les retours.': 'With the team and feedback.',
  'Comprendre': 'Understand',
  'Structurer': 'Structure',
  'Construire': 'Build',
  'Itérer': 'Iterate',
  'À propos': 'About me',
  'Développeur Full Stack passionné et orienté back-end, j’aime relever des défis techniques concrets et apprendre rapidement les technologies nécessaires pour les résoudre.': 'A passionate Full Stack developer focused on back-end, I enjoy tackling concrete technical challenges and quickly learning the technologies needed to solve them.',
  'Mon parcours m’a appris à m’adapter, à écouter et à avancer avec méthode. Je donne le meilleur de moi-même quand le produit a un impact réel et que l’équipe partage l’envie de bien faire.': 'My journey taught me to adapt, listen and move forward methodically. I do my best work when the product has a real impact and the team shares the desire to build it well.',
  'Esprit d’équipe': 'Team player',
  'Adaptation rapide': 'Fast learner',
  'Sociable & communicant': 'Sociable & communicative',
  'Ambitieux & curieux': 'Ambitious & curious',
  'Langues': 'Languages',
  'Français': 'French',
  'Courant': 'Fluent',
  'Intermédiaire technique': 'Technical intermediate',
  'Malgache': 'Malagasy',
  'Langue maternelle': 'Native language',
  'Hors du code': 'Beyond code',
  'Culture japonaise': 'Japanese culture',
  'Jeux vidéo': 'Video games',
  'Un parcours guidé par la curiosité, la rigueur et l’envie de construire.': 'A journey guided by curiosity, discipline and the desire to build.',
  'En cours': 'Ongoing',
  'Un projet en tête ?': 'Have a project in mind?',
  'Une opportunité, une idée ou simplement envie d’échanger ? Ma boîte mail est ouverte.': 'An opportunity, an idea or simply want to talk? My inbox is open.',
  'Conçu et développé avec soin à Antananarivo.': 'Designed and developed with care in Antananarivo.',
  'Retour en haut': 'Back to top',
}

function translate(text: string, language: Language) {
  return language === 'en' ? englishTranslations[text] ?? text : text
}

function GitHubIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.24c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.39.96.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.4-2.72 5.38-5.3 5.67.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  )
}

function LinkedInIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M5.34 3.75a2.09 2.09 0 1 1-4.18 0 2.09 2.09 0 0 1 4.18 0ZM1.52 7.12h3.46V22H1.52V7.12Zm5.92 0h3.32v2.03h.05c.46-.88 1.59-1.8 3.28-1.8 3.5 0 4.15 2.3 4.15 5.3V22h-3.46v-8.29c0-1.98-.04-4.52-2.76-4.52-2.76 0-3.18 2.15-3.18 4.37V22H7.44V7.12Z" transform="translate(2)" />
    </svg>
  )
}

function LanguageSwitcher({
  language,
  onChange,
  className = '',
}: {
  language: Language
  onChange: (language: Language) => void
  className?: string
}) {
  return (
    <div className={`language-switcher ${className}`} aria-label={language === 'fr' ? 'Choisir la langue' : 'Choose language'}>
      {(['fr', 'en'] as Language[]).map((item) => (
        <button
          type="button"
          key={item}
          className={language === item ? 'active' : ''}
          onClick={() => onChange(item)}
          aria-pressed={language === item}
          lang={item}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

type Project = {
  id: string
  index: string
  name: string
  subtitle: string
  year: string
  description: string
  contribution: string
  technologies: string[]
  categories: Exclude<ProjectCategory, 'Tous'>[]
  visual: ProjectVisualType
  accent: string
  featured?: boolean
}

const navItems = [
  { label: 'Projets', href: '#projets' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Profil', href: '#profil' },
  { label: 'Parcours', href: '#parcours' },
]

const projects: Project[] = [
  {
    id: 'everabyte',
    index: '01',
    name: 'Everabyte',
    subtitle: 'Éditeur Word & Excel en ligne',
    year: '2026 — En cours',
    description:
      'Un environnement d’édition riche pensé pour créer, importer et exporter des documents Word directement dans le navigateur.',
    contribution:
      'Développement de l’éditeur de texte et contribution au moteur Excel avec le parsing et la sérialisation OOXML en TypeScript.',
    technologies: ['React', 'TypeScript', 'Tiptap', 'docx.js', 'Paged.js'],
    categories: ['Front-end'],
    visual: 'editor',
    accent: '#c9ff5c',
    featured: true,
  },
  {
    id: 'fidio',
    index: '02',
    name: 'Fidio',
    subtitle: 'Plateforme de gestion d’élections',
    year: '2026',
    description:
      'Une application mobile et web qui centralise candidats, électeurs et résultats en temps réel pour les élections à Madagascar.',
    contribution:
      'Responsable back-end : conception de l’API REST Spring Boot et gestion de la base PostgreSQL au sein d’une équipe de six.',
    technologies: ['Spring Boot', 'React Native', 'React Admin', 'PostgreSQL', 'Neon'],
    categories: ['Front-end', 'Back-end', 'Mobile'],
    visual: 'election',
    accent: '#8da2ff',
    featured: true,
  },
  {
    id: 'hotel',
    index: '03',
    name: 'Hôtel',
    subtitle: 'Site de réservation en ligne',
    year: '2023',
    description:
      'Un site de présentation clair avec un parcours de réservation intégré pour simplifier la préparation d’un séjour.',
    contribution: 'Conception de l’interface et intégration du système de réservation.',
    technologies: ['HTML', 'CSS'],
    categories: ['Front-end'],
    visual: 'hotel',
    accent: '#ffb56b',
  },
  {
    id: 'tickets',
    index: '04',
    name: 'Ticket',
    subtitle: 'Plateforme d’achat et de réservation',
    year: '2023',
    description:
      'Une expérience web pour rechercher, acheter et réserver des tickets avec un suivi complet des commandes.',
    contribution: 'Gestion des utilisateurs, des sessions et des commandes en base de données.',
    technologies: ['JavaScript', 'HTML/CSS', 'SQL'],
    categories: ['Front-end', 'Back-end'],
    visual: 'ticket',
    accent: '#ff7a90',
  },
  {
    id: 'restaurant',
    index: '05',
    name: 'Restaurant',
    subtitle: 'Outil de gestion opérationnelle',
    year: '2023',
    description:
      'Une application Java pour piloter les commandes, les menus, les tables et la facturation au même endroit.',
    contribution: 'Conception du schéma relationnel et développement de la logique métier.',
    technologies: ['Java', 'SQL'],
    categories: ['Back-end'],
    visual: 'restaurant',
    accent: '#73e6c2',
  },
]

const filters: ProjectCategory[] = ['Tous', 'Front-end', 'Back-end', 'Mobile']

const skillGroups = [
  {
    icon: Server,
    number: '01',
    title: 'Back-end',
    description: 'Des fondations fiables, pensées pour évoluer sans perdre en clarté.',
    skills: ['Java', 'Spring Boot', 'API REST', 'Python'],
  },
  {
    icon: Code2,
    number: '02',
    title: 'Front-end',
    description: 'Des interfaces fluides qui traduisent la complexité en expériences simples.',
    skills: ['React', 'TypeScript', 'React Native', 'React Admin'],
  },
  {
    icon: Database,
    number: '03',
    title: 'Data & outils',
    description: 'Des données structurées et un workflow propre, de la branche au déploiement.',
    skills: ['PostgreSQL', 'SQL', 'Neon', 'Git / GitHub'],
  },
]

const education = [
  {
    period: '2023 — Aujourd’hui',
    title: 'Licence Informatique',
    school: 'Haute École d’Informatique · Antananarivo',
    detail: 'Troisième année en cours — spécialisation développement Full Stack.',
    current: true,
  },
  {
    period: '2021 — 2023',
    title: 'PACES · Médecine générale',
    school: 'Faculté de Médecine · Mahajanga',
    detail: 'Un parcours qui a renforcé ma rigueur, mon endurance et ma capacité d’apprentissage.',
  },
  {
    period: '2020',
    title: 'Baccalauréat Série D',
    school: 'Lycée Catholique Lucien Botovasoa',
    detail: 'Obtenu avec mention Bien.',
  },
]

function ProjectVisual({ type, language }: { type: ProjectVisualType; language: Language }) {
  const t = (text: string) => translate(text, language)

  if (type === 'editor') {
    return (
      <div className="project-visual editor-visual" aria-hidden="true">
        <div className="mock-window editor-window">
          <div className="window-topbar">
            <div className="window-dots"><span /><span /><span /></div>
            <div className="file-name">rapport-projet.docx</div>
            <div className="saved-state"><Check size={11} /> {t('Enregistré')}</div>
          </div>
          <div className="editor-toolbar">
            <span>{t('Fichier')}</span><span>{t('Édition')}</span><span>{t('Insertion')}</span>
            <i />
            <b>B</b><em>I</em><u>U</u>
            <div className="toolbar-lines"><span /><span /><span /></div>
          </div>
          <div className="editor-body">
            <div className="pages-panel">
              <span>Pages</span>
              <div className="page-thumbnail active"><i /><i /><i /></div>
              <div className="page-thumbnail"><i /><i /></div>
            </div>
            <div className="document-page">
              <small>EVERABYTE / 2026</small>
              <h4>{language === 'fr' ? <>Construire le futur<br />du document.</> : <>Building the future<br />of documents.</>}</h4>
              <div className="document-rule" />
              <p /><p /><p className="short" />
              <div className="document-grid"><i /><i /><i /></div>
            </div>
            <div className="format-panel">
              <span>{t('Propriétés')}</span>
              <i /><i /><i />
              <div className="color-row"><b /><b /><b /><b /></div>
            </div>
          </div>
        </div>
        <div className="visual-chip editor-chip">OOXML engine</div>
      </div>
    )
  }

  if (type === 'election') {
    return (
      <div className="project-visual election-visual" aria-hidden="true">
        <div className="election-orb election-orb-one" />
        <div className="election-orb election-orb-two" />
        <div className="phone-frame">
          <div className="phone-speaker" />
          <div className="phone-content">
            <div className="fidio-brand"><span>F</span> FIDIO</div>
            <small>{t('Résultats en direct')}</small>
            <div className="vote-total">12 480</div>
            <div className="vote-caption"><i /> {t('synchronisation active')}</div>
            <div className="donut-chart"><span>100%</span></div>
            <div className="candidate-row"><i /><b /><b /></div>
            <div className="candidate-row"><i /><b /><b /></div>
            <div className="candidate-row"><i /><b /><b /></div>
          </div>
        </div>
          <div className="results-card">
            <div className="results-card-top"><span>{t('Participation')}</span><ArrowUpRight size={16} /></div>
            <strong>{t('Temps réel')}</strong>
          <div className="bar-chart"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="chart-labels"><span>08h</span><span>12h</span><span>16h</span></div>
        </div>
        <div className="visual-chip election-chip"><span /> {t('API connectée')}</div>
      </div>
    )
  }

  if (type === 'hotel') {
    return (
      <div className="project-visual hotel-visual" aria-hidden="true">
        <div className="hotel-sun" />
        <div className="hotel-arch hotel-arch-one" />
        <div className="hotel-arch hotel-arch-two" />
        <div className="hotel-copy">
          <small>{t('ÉVADEZ-VOUS')}</small>
          <strong>{language === 'fr' ? <>Votre séjour<br />commence ici.</> : <>Your stay<br />starts here.</>}</strong>
        </div>
        <div className="booking-bar">
          <div><small>{t('ARRIVÉE')}</small><b>12 {language === 'fr' ? 'Juin' : 'June'}</b></div>
          <div><small>{t('DÉPART')}</small><b>16 {language === 'fr' ? 'Juin' : 'June'}</b></div>
          <button type="button" tabIndex={-1}>{t('Réserver')} <ArrowRight size={13} /></button>
        </div>
      </div>
    )
  }

  if (type === 'ticket') {
    return (
      <div className="project-visual ticket-visual" aria-hidden="true">
        <div className="ticket-glow" />
        <div className="ticket-card">
          <div className="ticket-main">
            <div className="ticket-brand">PASS<span>·</span></div>
            <small>{t('ADMISSION GÉNÉRALE')}</small>
            <strong>LIVE<br />SESSION</strong>
            <div className="ticket-meta"><span>24 / 08</span><span>19:30</span></div>
          </div>
          <div className="ticket-side">
            <span>N° 0248</span>
            <div className="barcode"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <b>STD</b>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-visual restaurant-visual" aria-hidden="true">
      <div className="pos-window">
        <div className="pos-sidebar">
          <div className="pos-logo">R.</div>
          <span className="active" /><span /><span /><span />
        </div>
        <div className="pos-menu">
          <small>MENU</small>
          <strong>{t('Bonjour Emilien')}</strong>
          <div className="menu-tabs"><span className="active">{t('Tous')}</span><span>{t('Plats')}</span><span>{t('Boissons')}</span></div>
          <div className="menu-grid"><i /><i /><i /><i /></div>
        </div>
        <div className="pos-order">
          <small>{t('COMMANDE')}</small>
          <strong>Table 04</strong>
          <div className="order-line"><i /><span /><b /></div>
          <div className="order-line"><i /><span /><b /></div>
          <div className="order-line"><i /><span /><b /></div>
          <div className="order-total"><span>Total</span><b>—</b></div>
          <div className="pay-button">{t('Finaliser')}</div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, language }: { project: Project; language: Language }) {
  const style = { '--project-accent': project.accent } as CSSProperties
  const t = (text: string) => translate(text, language)

  return (
    <article
      className={`project-card reveal ${project.featured ? 'project-card-featured' : ''}`}
      style={style}
    >
      <ProjectVisual type={project.visual} language={language} />
      <div className="project-content">
        <div className="project-heading">
          <div>
            <span className="project-index">/{project.index}</span>
            <h3>{t(project.name)}</h3>
            <p className="project-subtitle">{t(project.subtitle)}</p>
          </div>
          <span className="project-year">{t(project.year)}</span>
        </div>
        <p className="project-description">{t(project.description)}</p>
        <p className="project-contribution"><span>{t('Mon rôle')}</span>{t(project.contribution)}</p>
        <div className="project-footer">
          <div className="project-technologies">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="project-mark" aria-hidden="true"><ArrowUpRight size={19} /></div>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = window.localStorage.getItem('portfolio-language')
    return savedLanguage === 'en' ? 'en' : 'fr'
  })
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Tous')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('projets')
  const t = (text: string) => translate(text, language)

  const filteredProjects = activeFilter === 'Tous'
    ? projects
    : projects.filter((project) => project.categories.includes(activeFilter))

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'fr'
      ? 'Veloniaina Emilien — Développeur Full Stack'
      : 'Veloniaina Emilien — Full Stack Developer'
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      language === 'fr'
        ? 'Portfolio de Veloniaina Emilien, développeur Full Stack orienté back-end à Antananarivo.'
        : 'Portfolio of Veloniaina Emilien, a back-end focused Full Stack developer based in Antananarivo.',
    )
    window.localStorage.setItem('portfolio-language', language)
  }, [language])

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12 },
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [activeFilter])

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    navItems.forEach((item) => {
      const section = document.querySelector(item.href)
      if (section) sectionObserver.observe(section)
    })

    return () => sectionObserver.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  return (
    <div
      className="site-shell"
      onPointerMove={(event) => {
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX}px`)
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY}px`)
      }}
    >
      <div className="scroll-progress" />
      <div className="pointer-glow" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#accueil" aria-label={language === 'fr' ? 'Retour à l’accueil' : 'Back to home'}>
          <span className="brand-mark">VE</span>
          <span className="brand-text">Veloniaina Emilien<br /><em>(Katsatsamy)</em></span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label={language === 'fr' ? 'Navigation principale' : 'Main navigation'}>
          <div className="mobile-nav-heading">
            <span>{t('Navigation')}</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label={language === 'fr' ? 'Fermer le menu' : 'Close menu'}><X /></button>
          </div>
          <LanguageSwitcher language={language} onChange={setLanguage} className="mobile-language-switcher" />
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href.slice(1) ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              <span>0{index + 1}</span>{t(item.label)}
            </a>
          ))}
          <a className="mobile-contact" href="mailto:velonyainaemilien@gmail.com" onClick={() => setMenuOpen(false)}>
            {t('Me contacter')} <ArrowUpRight size={18} />
          </a>
        </nav>

        <LanguageSwitcher language={language} onChange={setLanguage} className="desktop-language-switcher" />
        <a className="header-contact" href="mailto:velonyainaemilien@gmail.com">
          {t('Me contacter')} <ArrowUpRight size={16} />
        </a>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(true)}
          aria-label={language === 'fr' ? 'Ouvrir le menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <Menu />
        </button>
      </header>

      <main>
        <section className="hero-section" id="accueil">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-noise" aria-hidden="true" />
          <div className="hero-copy">
            <div className="availability reveal is-visible">
              <span className="status-dot" />
              {t('Disponible pour de nouvelles opportunités')}
            </div>
            <p className="hero-eyebrow reveal is-visible">{language === 'fr' ? 'Développeur Full Stack' : 'Full Stack Developer'} <span>/</span> Backend Specialist</p>
            <h1 className="reveal is-visible">
              {language === 'fr' ? <>
                <span>Je construis</span>
                <span>le <em>back-end</em> qui</span>
                <span>fait avancer vos idées.</span>
              </> : <>
                <span>I build</span>
                <span>the <em>back-end</em> that</span>
                <span>moves ideas forward.</span>
              </>}
            </h1>
            <p className="hero-intro reveal is-visible">
              {t('Je transforme des besoins concrets en applications robustes, utiles et bien pensées — de l’API jusqu’à l’interface.')}
            </p>
            <div className="hero-actions reveal is-visible">
              <a className="button button-primary" href="#projets">
                {t('Explorer mes projets')} <ArrowDown size={17} />
              </a>
              <a className="button button-secondary" href="/CV_RAZANDRIMALALA_Emilien.pdf" download>
                <Download size={17} /> {t('Télécharger mon CV')}
              </a>
            </div>
          </div>

          <div className="hero-visual reveal is-visible">
            <div className="hero-initial" aria-hidden="true">E</div>
            <div className="code-card">
              <div className="code-card-header">
                <div className="code-dots"><span /><span /><span /></div>
                <span>developer.ts</span>
                <Braces size={14} />
              </div>
              <div className="code-body" aria-label={language === 'fr' ? 'Présentation sous forme de code' : 'Introduction shown as code'}>
                <div><span className="code-purple">const</span> <span className="code-blue">developer</span> <span className="code-muted">=</span> {'{'}</div>
                <div className="code-indent"><span className="code-key">name</span>: <span className="code-green">'Emilien'</span>,</div>
                <div className="code-indent"><span className="code-key">focus</span>: <span className="code-green">'Back-end'</span>,</div>
                <div className="code-indent"><span className="code-key">builds</span>: [</div>
                <div className="code-indent code-indent-two"><span className="code-green">'{language === 'fr' ? 'APIs solides' : 'Solid APIs'}'</span>,</div>
                <div className="code-indent code-indent-two"><span className="code-green">'{language === 'fr' ? 'Produits utiles' : 'Useful products'}'</span></div>
                <div className="code-indent">],</div>
                <div className="code-indent"><span className="code-key">curious</span>: <span className="code-orange">true</span>,</div>
                <div>{'}'}<span className="code-cursor" /></div>
              </div>
              <div className="code-card-footer">
                <span><i /> {t('prêt à construire')}</span>
                <span>Antananarivo · MG</span>
              </div>
            </div>
            <div className="floating-tech floating-java">JAVA</div>
            <div className="floating-tech floating-react">REACT</div>
            <div className="floating-tech floating-spring">SPRING</div>
            <a className="scroll-stamp" href="#projets" aria-label={language === 'fr' ? 'Faire défiler vers les projets' : 'Scroll to projects'}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs><path id="circlePath" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" /></defs>
                <text><textPath href="#circlePath">{language === 'fr' ? 'DÉCOUVRIR · MON TRAVAIL · DÉCOUVRIR · ' : 'DISCOVER · MY WORK · DISCOVER · '}</textPath></text>
              </svg>
              <ArrowDown size={20} />
            </a>
          </div>

          <div className="hero-stats">
            <div><strong>L3</strong><span>{language === 'fr' ? <>Informatique<br />en cours</> : <>Computer Science<br />in progress</>}</span></div>
            <div><strong>10+</strong><span>{language === 'fr' ? <>Technologies<br />pratiquées</> : <>Technologies<br />used</>}</span></div>
            <div><strong>05</strong><span>{language === 'fr' ? <>Projets<br />sélectionnés</> : <>Selected<br />projects</>}</span></div>
            <div className="hero-location"><MapPin size={18} /><span>Namontana<br />Antananarivo</span></div>
          </div>
        </section>

        <div className="tech-marquee" aria-label={t('Technologies maîtrisées')}>
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group} aria-hidden={group === 1}>
                {['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'React Native', 'Python'].map((tech) => (
                  <span key={`${group}-${tech}`}>{tech}<Sparkles size={15} /></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section projects-section" id="projets">
          <div className="section-heading reveal">
            <div>
              <span className="section-kicker">01 — {t('Projets sélectionnés')}</span>
              <h2>{language === 'fr' ? <>Du code.<br /><em>Du concret.</em></> : <>Real code.<br /><em>Real impact.</em></>}</h2>
            </div>
            <p>{t('Des projets qui répondent à de vrais usages, construits en autonomie ou au sein d’équipes pluridisciplinaires.')}</p>
          </div>

          <div className="project-filters reveal" role="group" aria-label={t('Filtrer les projets')}>
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {t(filter)}
                <span>{filter === 'Tous' ? projects.length : projects.filter((project) => project.categories.includes(filter as Exclude<ProjectCategory, 'Tous'>)).length}</span>
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} language={language} />)}
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="expertise-title reveal">
            <span className="section-kicker section-kicker-light">02 — {t('Expertise')}</span>
            <h2>{language === 'fr' ? <>Une vision <em>full-stack</em>,<br />un cœur back-end.</> : <>A <em>full-stack</em> mindset,<br />a back-end heart.</>}</h2>
            <p>{t('Je choisis les bons outils pour créer des systèmes clairs, efficaces et agréables à faire évoluer.')}</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon
              return (
                <article className="skill-card reveal" key={group.title}>
                  <div className="skill-card-top"><span>{group.number}</span><Icon size={27} strokeWidth={1.6} /></div>
                  <h3>{t(group.title)}</h3>
                  <p>{t(group.description)}</p>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}><ArrowRight size={13} />{skill}</li>)}
                  </ul>
                </article>
              )
            })}
          </div>

          <div className="principles-row reveal">
            <div><span>01</span><strong>{t('Comprendre')}</strong><p>{t('Le besoin avant la solution.')}</p></div>
            <div><span>02</span><strong>{t('Structurer')}</strong><p>{t('Une architecture lisible.')}</p></div>
            <div><span>03</span><strong>{t('Construire')}</strong><p>{t('Simple, robuste, testable.')}</p></div>
            <div><span>04</span><strong>{t('Itérer')}</strong><p>{t('Avec l’équipe et les retours.')}</p></div>
          </div>
        </section>

        <section className="section profile-section" id="profil">
          <div className="profile-aside reveal">
            <span className="section-kicker">03 — {t('À propos')}</span>
            <div className="profile-monogram">
              <img src="/profile-photo.jpg" alt={language === 'fr' ? 'Portrait de Veloniaina Emilien' : 'Portrait of Veloniaina Emilien'} />
            </div>
            <div className="profile-meta">
              <span><MapPin size={15} /> Antananarivo, Madagascar</span>
              <span><Globe2 size={15} /> {t('Français')} · English · {t('Malgache')}</span>
            </div>
          </div>

          <div className="profile-content reveal">
            <Sparkles className="profile-spark" size={32} />
            <h2>{language === 'fr' ? <>Curieux par nature.<br /><em>Rigoureux</em> par choix.</> : <>Naturally curious.<br /><em>Rigorous</em> by choice.</>}</h2>
            <p className="profile-lead">
              {t('Développeur Full Stack passionné et orienté back-end, j’aime relever des défis techniques concrets et apprendre rapidement les technologies nécessaires pour les résoudre.')}
            </p>
            <div className="profile-columns">
              <p>{t('Mon parcours m’a appris à m’adapter, à écouter et à avancer avec méthode. Je donne le meilleur de moi-même quand le produit a un impact réel et que l’équipe partage l’envie de bien faire.')}</p>
              <div className="soft-skills">
                {['Esprit d’équipe', 'Adaptation rapide', 'Sociable & communicant', 'Ambitieux & curieux'].map((skill) => (
                  <span key={skill}><Check size={14} />{t(skill)}</span>
                ))}
              </div>
            </div>
            <div className="languages-block">
              <span className="languages-label">{t('Langues')}</span>
              <div className="languages-list">
                <div className="language-item"><strong>{t('Français')}</strong><span>{t('Courant')}</span></div>
                <div className="language-item"><strong>English</strong><span>{t('Intermédiaire technique')}</span></div>
                <div className="language-item"><strong>{t('Malgache')}</strong><span>{t('Langue maternelle')}</span></div>
              </div>
            </div>
            <div className="interests">
              <span>{t('Hors du code')}</span>
              <div>{['Football', 'Basketball', 'Culture japonaise', 'Manga', 'Jeux vidéo'].map((interest) => <b key={interest}>{t(interest)}</b>)}</div>
            </div>
          </div>
        </section>

        <section className="section journey-section" id="parcours">
          <div className="journey-heading reveal">
            <span className="section-kicker">04 — {t('Parcours')}</span>
            <h2>{language === 'fr' ? <>Apprendre,<br /><em>toujours.</em></> : <>Always<br /><em>learning.</em></>}</h2>
            <p>{t('Un parcours guidé par la curiosité, la rigueur et l’envie de construire.')}</p>
          </div>

          <div className="timeline">
            {education.map((item, index) => (
              <article className="timeline-item reveal" key={item.title}>
                <div className="timeline-index">0{index + 1}</div>
                <div className="timeline-period">{t(item.period)}{item.current && <span>{t('En cours')}</span>}</div>
                <div className="timeline-main">
                  <div className="timeline-icon"><GraduationCap size={22} /></div>
                  <h3>{t(item.title)}</h3>
                  <h4>{t(item.school)}</h4>
                  <p>{t(item.detail)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
          <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
          <div className="contact-content reveal">
            <span className="section-kicker section-kicker-light">05 — {t('Un projet en tête ?')}</span>
            <h2>{language === 'fr' ? <>Construisons quelque chose<br /><em>de solide.</em></> : <>Let’s build something<br /><em>solid.</em></>}</h2>
            <p>{t('Une opportunité, une idée ou simplement envie d’échanger ? Ma boîte mail est ouverte.')}</p>
            <a className="contact-email" href={`mailto:velonyainaemilien@gmail.com?subject=${language === 'fr' ? 'Parlons%20d’un%20projet' : 'Let%27s%20talk%20about%20a%20project'}`}>
              <span>velonyainaemilien@gmail.com</span><ArrowUpRight />
            </a>
          </div>
          <div className="contact-links reveal">
            <a href="https://github.com/Katsatsamy" target="_blank" rel="noreferrer"><GitHubIcon size={19} />GitHub · @Katsatsamy<ArrowUpRight size={15} /></a>
            <a href="https://linkedin.com/in/veloniaina-emilien" target="_blank" rel="noreferrer"><LinkedInIcon size={19} />LinkedIn<ArrowUpRight size={15} /></a>
            <a href="tel:+261340134225"><Phone size={19} />+261 34 01 342 25<ArrowUpRight size={15} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#accueil"><span className="brand-mark">VE</span><span className="brand-text">Veloniaina<br />Emilien</span></a>
        <p>{t('Conçu et développé avec soin à Antananarivo.')}</p>
        <div><span>© {new Date().getFullYear()}</span><a href="#accueil">{t('Retour en haut')} <ArrowUpRight size={14} /></a></div>
      </footer>
    </div>
  )
}

export default App
