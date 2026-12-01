import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  Globe,
  ArrowRight,
  Mail,
  Briefcase,
  GraduationCap,
  UserRound,
  Code2,
  ClipboardCheck,
  FileText,
  FolderKanban,
  FlaskConical,
  Phone,
  Download,
  ExternalLink,
} from 'lucide-react'
import { useLanguage } from './hooks/useLanguage'
import { translations } from './data/translations'
import { portfolioData } from './data/portfolioData'
import profileImage from './assets/images/foto.jpg'
import aboutPhoto2 from './assets/images/foto2.jpg'
import headerLogo from './assets/images/icon.png'


function RevealSection({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold text-slate-900">{title}</h2>
      <p className="mt-4 leading-8 text-slate-600">{subtitle}</p>
    </div>
  )
}

function App() {
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language]

  const cvFileName = 'M-Yahya-Ubaidillah-CV.pdf'
  const cvPublicPath = portfolioData?.cv?.publicPath || `/${cvFileName}`
  const cvLabel = t?.hero?.downloadCv || 'Unduh CV'
  const cvLabe2 = t?.contact?.downloadCv || 'Unduh CV'

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [projectFilter, setProjectFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeSection, setActiveSection] = useState('home')
  const [showBackToTop, setShowBackToTop] = useState(false)

  const navItems = [
    { key: 'home', label: t.nav.home, href: '#home' },
    { key: 'about', label: t.nav.about, href: '#about' },
    { key: 'experience', label: t.nav.experience, href: '#experience' },
    { key: 'education', label: t.nav.education, href: '#education' },
    { key: 'skills', label: t.nav.skills, href: '#skills' },
    { key: 'projects', label: t.nav.projects, href: '#projects' },
    { key: 'contact', label: t.nav.contact, href: '#contact' },
  ]

  const filterButtons = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'application', label: t.projects.filterApplication },
    { key: 'dashboard', label: t.projects.filterDashboard },
    { key: 'research', label: t.projects.filterResearch },
  ]

  const filteredProjects = useMemo(() => {
    const visibleProjects = portfolioData.projects.filter(
      (project) => project.visibility !== 'pending-review'
    )
    if (projectFilter === 'all') return visibleProjects
    return visibleProjects.filter(
      (project) => project.category.id === projectFilter
    )
  }, [projectFilter])

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'experience',
      'education',
      'skills',
      'projects',
      'contact',
    ]

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)

      let currentSection = 'home'

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element) {
          const offsetTop = element.offsetTop - 140
          if (window.scrollY >= offsetTop) {
            currentSection = id
          }
        }
      }

      setActiveSection(currentSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (selectedProject) setSelectedProject(null)
        if (mobileMenuOpen) setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject, mobileMenuOpen])

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const isPlaceholder = (value) => {
    if (!value) return true
    return (
      value.includes('your-') ||
      value.includes('example.com') ||
      value.includes('your_')
    )
  }

  const normalizeUrl = (url) => {
    if (!url || isPlaceholder(url)) return null
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    return `https://${url}`
  }

  const contactItems = [
    {
      key: 'email',
      label: t.contact.email,
      value: portfolioData.contact.email,
      href: isPlaceholder(portfolioData.contact.email)
        ? null
        : `mailto:${portfolioData.contact.email}`,
      icon: <Mail size={20} />,
    },
    {
      key: 'phone',
      label: t.contact.phone,
      value: portfolioData.contact.phone,
      href: isPlaceholder(portfolioData.contact.phone)
        ? null
        : `https://wa.me/${portfolioData.contact.phone.replace(/\D/g, '').replace(/^0/, '62')}`,
      icon: <Phone size={20} />,
    },
    {
      key: 'linkedin',
      label: t.contact.linkedin,
      value: portfolioData.contact.linkedin,
      href: normalizeUrl(portfolioData.contact.linkedin),
      icon: <Globe size={20} />,
    },
    {
      key: 'github',
      label: t.contact.github,
      value: portfolioData.contact.github,
      href: normalizeUrl(portfolioData.contact.github),
      icon: <Globe size={20} />,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <img
                src={headerLogo}
                alt="MY Tech Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">
                {portfolioData.name}
              </p>
              <p className="text-sm text-slate-500">
                {portfolioData.role[language]}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-3 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.key

              return (
                <a
                  key={item.key}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
            >
              <Globe size={16} />
              {language === 'id' ? 'EN' : 'ID'}
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    activeSection === item.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <button
                onClick={toggleLanguage}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
              >
                <Globe size={16} />
                {language === 'id'
                  ? 'Switch to English'
                  : 'Ganti ke Bahasa Indonesia'}
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="home">
        <section className="px-6 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                {t.hero.badge}
              </div>

<h1 className="mt-6 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
  {t.hero.greeting}
  <span className="block bg-gradient-to-r from-slate-900 via-blue-700 to-sky-500 bg-clip-text text-transparent">
    {portfolioData.name}
  </span>
</h1>



              <p className="mt-6 text-xl font-semibold text-slate-700 sm:text-2xl">
                {t.hero.title}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
                {portfolioData.shortIntro[language]}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                >
                  <Mail size={18} />
                  {t.hero.primaryButton}
                </a>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
                >
                  {t.hero.secondaryButton}
                  <ArrowRight size={18} />
                </a>

                    <a
                      href={cvPublicPath}
                      download={cvFileName}
                      className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
                    >
                      <Download size={18} />
                      {cvLabel}
                    </a>

              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Briefcase size={18} />
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {language === 'id'
                      ? 'Pengalaman Industri'
                      : 'Industry Experience'}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {language === 'id'
                      ? 'Pengembangan aplikasi, QA, dan monitoring proyek.'
                      : 'Application development, QA, and project monitoring.'}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <GraduationCap size={18} />
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {language === 'id'
                      ? 'Latar Akademik'
                      : 'Academic Background'}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {language === 'id'
                      ? 'Didukung pendidikan informatika dan pengalaman edukasi.'
                      : 'Supported by informatics education and teaching experience.'}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <Globe size={18} />
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.hero.statsTitle}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {language === 'id'
                      ? 'Solusi digital, dokumentasi teknis, dan implementasi teknologi.'
                      : 'Digital solutions, technical documentation, and technology implementation.'}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
                <div className="relative rounded-3xl border border-white/70 bg-white p-4 shadow-2xl shadow-blue-100 sm:p-6">
                  <div className="rounded-3xl bg-gradient-to-br from-blue-50 via-white to-sky-50 p-4">
                    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-3xl border border-white bg-white shadow-sm sm:max-w-[380px] lg:max-w-[440px] xl:max-w-[500px]">
                      <img
                        src={profileImage}
                        alt="M. Yahya Ubaidillah"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {portfolioData.focusAreas.map((item) => (
                    <span
                      key={item[language]}
                      className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                    >
                      {item[language]}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {t.common.availableForWork}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealSection>
              <SectionHeader
                eyebrow={t.nav.about}
                title={t.about.title}
                subtitle={t.about.subtitle}
              />
            </RevealSection>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <RevealSection className="min-w-0 lg:col-span-3">
                <div className="mx-auto w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:mx-0 lg:max-w-none">
                  <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-sky-50 p-3 sm:p-4">
                    <img
                      src={aboutPhoto2}
                      alt="M. Yahya Ubaidillah"
                      className="aspect-[4/5] w-full rounded-2xl object-cover"
                    />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900 sm:text-2xl">
                    {portfolioData.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-blue-600">
                    {portfolioData.role[language]}
                  </p>
                </div>
              </RevealSection>

              <RevealSection delay={0.1} className="min-w-0 lg:col-span-9">
                <div className="w-full min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
                  <div className="space-y-5">
                    {portfolioData.about[language].map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-[15px] leading-8 text-slate-600 sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-slate-900 sm:text-xl">
                      {t.about.highlightTitle}
                    </h4>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                      {portfolioData.highlights.map((item) => (
                        <div
                          key={item[language]}
                          className="min-w-0 rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:p-5"
                        >
                          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                            <UserRound size={18} />
                          </div>
                          <p className="text-sm leading-7 text-slate-700 sm:text-[15px]">
                            {item[language]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        <section id="experience" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealSection>
              <SectionHeader
                eyebrow={t.nav.experience}
                title={t.experience.title}
                subtitle={t.experience.subtitle}
              />
            </RevealSection>

            <div className="grid gap-6">
              {portfolioData.experience.map((item, index) => (
                <RevealSection
                  key={item.company + item.title[language]}
                  delay={index * 0.08}
                >
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="grid gap-6 lg:grid-cols-[auto,1fr]">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                        <Briefcase size={24} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-semibold text-slate-900">
                            {item.title[language]}
                          </h3>
                          {item.period && (
                            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                              {item.period}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 font-medium text-blue-600">
                          {item.company}
                          {item.context?.[language] ? ` · ${item.context[language]}` : ''}
                        </p>
                        <p className="mt-4 leading-7 text-slate-600">
                          {item.description[language]}
                        </p>

                        <div className="mt-5 grid gap-3">
                          {item.points[language].map((point, pointIndex) => (
                            <div
                              key={pointIndex}
                              className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"
                            >
                              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
                              <p className="text-sm leading-7 text-slate-600">
                                {point}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="bg-white/50 px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealSection>
              <SectionHeader
                eyebrow={t.nav.education}
                title={t.education.title}
                subtitle={t.education.subtitle}
              />
            </RevealSection>

            <div className="grid gap-6 md:grid-cols-2">
              {portfolioData.education.map((item, index) => (
                <RevealSection key={item.degree[language]} delay={index * 0.1}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                      <GraduationCap size={22} />
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900">
                      {item.degree[language]}
                    </h3>
                    <p className="mt-2 font-medium text-blue-600">
                      {item.institution}
                    </p>
                    {item.period && (
                      <span className="mt-3 inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                        {t.education.periodLabel}: {item.period}
                      </span>
                    )}
                    <p className="mt-4 leading-7 text-slate-600">
                      {item.description[language]}
                    </p>
                    {item.thesis && (
                      <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                          {t.education.thesisLabel}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-slate-700">
                          {item.thesis[language]}
                        </p>
                      </div>
                    )}
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="bg-white/50 px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealSection>
              <SectionHeader
                eyebrow={t.nav.skills}
                title={t.skills.title}
                subtitle={t.skills.subtitle}
              />
            </RevealSection>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {portfolioData.skillGroups.map((group, index) => (
                <RevealSection
                  key={group.title[language]}
                  delay={index * 0.08}
                >
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      {index === 0 ? (
                        <ClipboardCheck size={22} />
                      ) : index === 1 ? (
                        <Code2 size={22} />
                      ) : index === 2 ? (
                        <FileText size={22} />
                      ) : (
                        <FolderKanban size={22} />
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900">
                      {group.title[language]}
                    </h3>

                    <div className="mt-5 flex flex-wrap gap-3">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
            <p className="mt-6 max-w-4xl text-sm leading-7 text-slate-500">
              {t.skills.note}
            </p>
          </div>
        </section>

        <section id="projects" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealSection>
              <SectionHeader
                eyebrow={t.nav.projects}
                title={t.projects.title}
                subtitle={t.projects.subtitle}
              />
            </RevealSection>

            <RevealSection>
              <div className="mb-8 flex flex-wrap gap-3">
                {filterButtons.map((button) => (
                  <button
                    key={button.key}
                    onClick={() => setProjectFilter(button.key)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                      projectFilter === button.key
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                        : 'border border-blue-100 bg-white text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    {button.label}
                  </button>
                ))}
              </div>
            </RevealSection>

            {filteredProjects.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
                {t.projects.empty}
              </div>
            ) : (
              <div className="grid items-stretch gap-6 md:grid-cols-2">
                {filteredProjects.map((project, index) => (
                  <RevealSection
                    key={project.id}
                    delay={index * 0.06}
                    className="h-full"
                  >
                    <motion.article
                      layout
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/60"
                    >
                      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-100 bg-gradient-to-br from-slate-100 via-white to-blue-50">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={`${project.title} project preview`}
                            loading="lazy"
                            className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-[1.015] sm:p-3"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-blue-700">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-sm">
                              {project.category.id === 'research' ? (
                                <FlaskConical size={28} />
                              ) : (
                                <FolderKanban size={28} />
                              )}
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                              {language === 'id' ? 'Pratinjau Proyek' : 'Project Preview'}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex min-h-7 flex-wrap items-center justify-between gap-3">
                          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            {project.label[language]}
                          </span>
                          <span className="text-xs font-medium capitalize text-slate-400">
                            {project.category[language]}
                          </span>
                        </div>

                        <h3 className="mt-4 min-h-[3.5rem] text-xl font-bold leading-snug text-slate-900">
                          {project.title}
                        </h3>

                        <p
                          className="mt-3 min-h-[7rem] leading-7 text-slate-600"
                          style={{
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 4,
                            overflow: 'hidden',
                          }}
                        >
                          {project.description[language]}
                        </p>

                        <div className="mt-5 flex min-h-[4.5rem] flex-wrap content-start gap-2">
                          {project.technologies.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 6 && (
                            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
                              +{project.technologies.length - 6}
                            </span>
                          )}
                        </div>

                        <div className="mt-auto flex flex-wrap gap-3 pt-6">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                          >
                            {t.projects.openDetail}
                            <ArrowRight size={16} />
                          </button>

                          {project.demoUrl ? (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                              {t.projects.liveDemo}
                              <ExternalLink size={15} />
                            </a>
                          ) : project.demoAccessNote ? (
                            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800">
                              {project.demoAccessNote[language]}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </motion.article>
                  </RevealSection>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="contact" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <RevealSection>
              <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-8 text-white shadow-lg">
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-100">
                  {t.nav.contact}
                </p>
                <h2 className="mt-3 text-3xl font-bold">{t.contact.title}</h2>
                <p className="mt-4 max-w-3xl leading-8 text-blue-50">
                  {t.contact.subtitle}
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {contactItems.map((item) => {
                    const content = (
                      <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm transition hover:bg-white/15">
                        <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
                          {item.icon}
                        </div>
                        <p className="text-sm text-blue-100">{item.label}</p>
                        <p className="mt-2 break-words font-medium">
                          {item.value}
                        </p>
                      </div>
                    )

                    if (item.href) {
                      return (
                        <a
                          key={item.key}
                          href={item.href}
                          target={item.key === 'linkedin' || item.key === 'github' ? '_blank' : undefined}
                          rel={item.key === 'linkedin' || item.key === 'github' ? 'noreferrer' : undefined}
                          className="block"
                        >
                          {content}
                        </a>
                      )
                    }

                    return <div key={item.key}>{content}</div>
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
<a
  href={cvPublicPath}
  download={cvFileName}
  className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
>
  <Download size={18} className="text-blue-700" />
  <span className="text-blue-700"> {cvLabe2} </span>
</a>


                </div>

                <p className="mt-6 text-sm text-blue-100">{t.contact.note}</p>
              </div>
            </RevealSection>
          </div>
        </section>

        <footer className="px-6 pb-8 pt-4 lg:px-8">
          <div className="mx-auto max-w-7xl border-t border-slate-200 pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  {t.footer.quickLinks}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {navItems.map((item) => (
                    <a
                      key={item.key}
                      href={item.href}
                      className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="text-sm text-slate-500">
                © {new Date().getFullYear()}
              </div>
            </div>
          </div>
      </footer>
      </main>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 px-4 py-8 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {selectedProject.label[language]}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-slate-900">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-6 space-y-7">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    {t.projects.overview}
                  </p>
                  <p className="mt-3 leading-8 text-slate-600">
                    {selectedProject.detail[language]}
                  </p>
                </div>

                {selectedProject.metrics?.[language] && (
                  <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-5 sm:p-6">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                        {selectedProject.metrics[language].title}
                      </p>
                      <p className="mt-2 text-xs leading-6 text-slate-500">
                        {selectedProject.metrics[language].source}
                      </p>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {selectedProject.metrics[language].summary.map((metric) => (
                        <div key={metric.label} className="rounded-2xl border border-white bg-white/90 p-4 shadow-sm">
                          <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                          <p className="mt-2 break-words text-xl font-bold tracking-tight text-slate-900">{metric.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {selectedProject.metrics[language].breakdown.map((item) => (
                        <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                          <p className="text-sm font-bold text-slate-900">{item.label}</p>
                          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                            <div>
                              <p className="text-slate-500">LOP</p>
                              <p className="mt-1 font-semibold text-slate-800">{item.lop}</p>
                            </div>
                            <div>
                              <p className="text-slate-500">{language === 'id' ? 'Nilai' : 'Value'}</p>
                              <p className="mt-1 break-words font-semibold text-slate-800">{item.value}</p>
                            </div>
                            <div>
                              <p className="text-slate-500">{language === 'id' ? 'Aksi' : 'Actions'}</p>
                              <p className="mt-1 font-semibold text-slate-800">{item.actions}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-900">
                      {selectedProject.metrics[language].note}
                    </p>
                  </section>
                )}

                {selectedProject.budgetImpact?.[language] && (
                  <section className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                          {selectedProject.budgetImpact[language].title}
                        </p>
                        <p className="mt-2 max-w-4xl text-xs leading-6 text-slate-500">
                          {selectedProject.budgetImpact[language].source}
                        </p>
                      </div>
                      <span className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700">
                        {selectedProject.budgetImpact[language].badge}
                      </span>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      {selectedProject.budgetImpact[language].summary.map((metric) => (
                        <div key={metric.label} className="min-w-0 rounded-2xl border border-emerald-100 bg-white/95 p-4 shadow-sm">
                          <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                          <p className="mt-2 break-words text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{metric.value}</p>
                          {metric.detail && (
                            <p className="mt-1 text-xs font-semibold text-emerald-700">{metric.detail}</p>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {selectedProject.budgetImpact[language].breakdown.map((item) => (
                        <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                          <p className="text-sm font-bold text-slate-900">{item.label}</p>
                          <p className="mt-2 text-xl font-bold text-slate-800">{item.lop}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{item.impact}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-900">
                      {selectedProject.budgetImpact[language].note}
                    </p>
                  </section>
                )}

                {selectedProject.contributions?.[language]?.length > 0 && (
                  <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-5 sm:p-6">
                    <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
                      {t.projects.contributionTitle}
                    </p>
                    {selectedProject.contributionIntro?.[language] && (
                      <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">
                        {selectedProject.contributionIntro[language]}
                      </p>
                    )}
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {selectedProject.contributions[language].map((item) => (
                        <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/80 px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(selectedProject.problem?.[language] || selectedProject.solution?.[language]) && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {selectedProject.problem?.[language] && (
                      <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
                        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">{t.projects.problemTitle}</p>
                        <p className="mt-3 text-sm leading-7 text-slate-700">{selectedProject.problem[language]}</p>
                      </div>
                    )}
                    {selectedProject.solution?.[language] && (
                      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{t.projects.solutionTitle}</p>
                        <p className="mt-3 text-sm leading-7 text-slate-700">{selectedProject.solution[language]}</p>
                      </div>
                    )}
                  </div>
                )}

                {selectedProject.features?.[language]?.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                      {t.projects.featuresTitle}
                    </p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {selectedProject.features[language].map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.architecture?.[language] && (
                  <div className="rounded-2xl bg-slate-950 p-5 text-white sm:p-6">
                    <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">{t.projects.architectureTitle}</p>
                    <p className="mt-3 text-sm leading-7 text-slate-200">{selectedProject.architecture[language]}</p>
                  </div>
                )}

                {selectedProject.challenges?.[language]?.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">{t.projects.challengesTitle}</p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {selectedProject.challenges[language].map((item) => (
                        <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.outcomes?.[language]?.length > 0 && (
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                    <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">{t.projects.outcomesTitle}</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {selectedProject.outcomes[language].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.gallery?.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                          {selectedProject.galleryTitle?.[language] || t.projects.galleryTitle}
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                          {selectedProject.galleryIntro?.[language] || `${selectedProject.gallery.length} ${language === 'id' ? 'tampilan fitur' : 'feature views'}`}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2">
                      {selectedProject.gallery.map((screenshot) => (
                        <a
                          key={screenshot.src}
                          href={screenshot.src}
                          target="_blank"
                          rel="noreferrer"
                          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
                          title={language === 'id' ? 'Buka screenshot ukuran penuh' : 'Open full-size screenshot'}
                        >
                          <div className="aspect-video overflow-hidden bg-slate-100">
                            <img
                              src={screenshot.src}
                              alt={screenshot.title[language]}
                              loading="lazy"
                              className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="font-semibold text-slate-900">
                              {screenshot.title[language]}
                            </h4>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                              {screenshot.description[language]}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                      {t.projects.role}
                    </p>
                    <p className="mt-3 text-slate-700">
                      {selectedProject.role[language]}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                      {t.projects.technologies}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {selectedProject.demoNotice && (
                <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                  <p className="text-sm font-semibold text-blue-900">
                    {t.projects.demoNoticeTitle}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-blue-900/80">
                    {selectedProject.demoNotice[language]}
                  </p>
                </div>
              )}

              {selectedProject.sourceNote && (
                <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                  {selectedProject.sourceNote[language]}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                {selectedProject.demoUrl ? (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    {t.projects.liveDemo}
                    <ExternalLink size={16} />
                  </a>
                ) : selectedProject.demoAccessNote ? (
                  <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-800">
                    {selectedProject.demoAccessNote[language]}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {t.projects.close}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            className="fixed bottom-6 right-6 z-40 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-200 transition hover:bg-blue-700"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
          >
            ↑ {t.common.backToTop}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
