import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react'
import {
  AT_A_GLANCE,
  EDUCATION,
  OTHER_REPOS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCaseStudy,
} from './data/portfolio'
import { ArchitectureExplorer } from './components/ArchitectureExplorer'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'

function Github({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function Linkedin({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    if (!PROFILE.email) return
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F4] text-[#121413]">
        {/* Sticky Minimal Header */}
        <header className="sticky top-0 z-40 bg-[#F8F7F4]/88 backdrop-blur-md border-b border-[#E5E3DC]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
              <span className="w-8 h-8 rounded-[9px] bg-[#121413] text-[#F8F7F4] text-xs font-bold tracking-tight flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                {PROFILE.monogram}
              </span>
              <span className="text-[15px] font-bold tracking-[-0.02em] text-[#121413]">
                {PROFILE.name}
              </span>
            </a>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#585D59]">
              <a href="#work" className="hover:text-[#121413] transition-colors">
                Projects
              </a>
              <a href="#architecture" className="hover:text-[#121413] transition-colors">
                Architecture
              </a>
              <a href="#skills" className="hover:text-[#121413] transition-colors">
                Skills
              </a>
              <a href="#about" className="hover:text-[#121413] transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-[#121413] transition-colors">
                Contact
              </a>
            </nav>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-white border border-[#E5E3DC] hover:border-[#CECCC3] text-xs font-semibold text-[#121413] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ArrowUpRight className="w-3 h-3 text-[#7E837F]" />
            </a>
          </div>
        </header>

        <main id="top">
          {/* Editorial Hero */}
          <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="max-w-4xl"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-num text-[#585D59] mb-6">
                <span className="inline-flex items-center gap-2 text-[#0A7A4B] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A7A4B]" />
                  {PROFILE.availability}
                </span>
                <span className="hidden sm:inline text-[#CECCC3]">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7E837F]" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="text-[42px] sm:text-6xl lg:text-[72px] font-bold tracking-[-0.04em] leading-[1.03] text-[#121413]">
                {PROFILE.headlineLead}{' '}
                <span className="font-serif-display font-normal italic text-[#0A7A4B] tracking-[-0.01em] text-[1.08em]">
                  {PROFILE.headlineItalic}
                </span>{' '}
                {PROFILE.headlineEnd}
              </h1>

              <p className="mt-7 text-base sm:text-lg text-[#585D59] leading-relaxed max-w-2xl">
                {PROFILE.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-[#121413] text-white text-sm font-medium hover:bg-[#232725] transition-colors"
                >
                  Explore projects
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 h-12 rounded-full bg-white border border-[#E5E3DC] hover:border-[#CECCC3] text-[#121413] text-sm font-medium transition-colors"
                >
                  <Github className="w-4 h-4" />
                  github.com/Khushivyas22
                </a>
                {PROFILE.resumeUrl && (
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 h-12 rounded-full text-[#585D59] hover:text-[#121413] text-sm font-medium transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Resume
                  </a>
                )}
              </div>
            </motion.div>

            {/* Clean Hairline Facts Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
              className="mt-16 sm:mt-20 pt-8 border-t border-[#E5E3DC] grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {AT_A_GLANCE.map((item) => (
                <div key={item.value}>
                  <p className="text-2xl sm:text-3xl font-bold font-mono-num tracking-tight text-[#121413]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#585D59] leading-snug max-w-[200px]">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </section>

          {/* Selected Work */}
          <section id="work" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[#E5E3DC]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-mono-num uppercase tracking-[0.18em] text-[#0A7A4B] font-semibold">
                  Featured Java Projects
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#121413]">
                  Applications built with Spring Boot &amp; MySQL
                </h2>
              </div>
              <p className="text-sm text-[#585D59]">
                Click any project to inspect its modules, endpoints, and design notes.
              </p>
            </div>

            <div className="space-y-12">
              {PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE }}
                  className="group bg-white border border-[#E5E3DC] rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-[#CECCC3] hover:shadow-[0_24px_60px_-34px_rgba(18,20,19,0.22)] transition-all duration-300"
                >
                  {/* Image */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`lg:col-span-6 relative aspect-[16/11] lg:aspect-auto min-h-[280px] lg:min-h-[420px] overflow-hidden bg-[#EAE8E2] text-left cursor-pointer ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121413]/45 via-transparent to-transparent" />
                    <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121413]/72 backdrop-blur-sm text-white text-[11px] font-mono-num border border-white/15">
                      <span>{project.index}</span>
                      <span className="text-white/40">/</span>
                      <span>{project.category}</span>
                    </div>
                  </button>

                  {/* Copy */}
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-7">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs font-mono-num text-[#7E837F]">
                        <span>{project.year}</span>
                        <span>{project.serviceCount} microservices</span>
                      </div>

                      <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#121413]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#585D59] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Mini Metrics */}
                      <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-[#F1EFEA]">
                        {project.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-xl font-bold font-mono-num text-[#121413]">{m.value}</p>
                            <p className="text-[11px] uppercase tracking-wider text-[#7E837F] mt-0.5">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Stack Pills */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 8).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F8F7F4] border border-[#E5E3DC] text-[#3A3F3B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-[#0A7A4B] text-white text-xs sm:text-sm font-semibold hover:bg-[#08633D] transition-colors cursor-pointer"
                      >
                        View details
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full border border-[#E5E3DC] hover:border-[#CECCC3] text-[#121413] text-xs sm:text-sm font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Source code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full text-[#0A7A4B] hover:bg-[#E9F4EE] text-xs sm:text-sm font-medium transition-colors"
                        >
                          Live UI preview
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Interactive Architecture Explorer */}
          <div className="border-t border-[#E5E3DC]">
            <ArchitectureExplorer onOpenProject={setSelectedProject} />
          </div>

          {/* Skills Matrix */}
          <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 border-t border-[#E5E3DC]">
            <div className="mb-12">
              <p className="text-xs font-mono-num uppercase tracking-[0.18em] text-[#0A7A4B] font-semibold">
                Technical Stack
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#121413]">
                Tools I build with daily
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SKILL_GROUPS.map((group, idx) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                  className="bg-white border border-[#E5E3DC] rounded-2xl p-6"
                >
                  <p className="text-[11px] font-mono-num uppercase tracking-wider text-[#7E837F] font-semibold">
                    0{idx + 1}
                  </p>
                  <h3 className="text-base font-bold text-[#121413] mt-1.5 mb-4">{group.title}</h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-[#4A4F4B] flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#0A7A4B] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </section>

          {/* About, Education & Academic Projects */}
          <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 border-t border-[#E5E3DC]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <p className="text-xs font-mono-num uppercase tracking-[0.18em] text-[#0A7A4B] font-semibold">
                    About
                  </p>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#121413] leading-tight">
                    Focused on clean backends and real-world product polish.
                  </h2>
                </div>

                {/* Education */}
                <div className="bg-white border border-[#E5E3DC] rounded-2xl p-6 space-y-4">
                  <p className="text-xs font-mono-num uppercase tracking-wider text-[#0A7A4B] font-semibold flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Education
                  </p>
                  <div className="divide-y divide-[#F1EFEA]">
                    {EDUCATION.map((edu) => (
                      <div key={edu.degree} className="py-3 first:pt-0 last:pb-0">
                        <p className="text-sm font-semibold text-[#121413]">{edu.degree}</p>
                        <p className="text-xs text-[#585D59] mt-0.5">{edu.institution}</p>
                        <p className="text-[11px] font-mono-num text-[#7E837F] mt-1">{edu.meta}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                {PROFILE.aboutParagraphs.map((para) => (
                  <p key={para.slice(0, 20)} className="text-base text-[#585D59] leading-relaxed">
                    {para}
                  </p>
                ))}

                <div className="pt-5 mt-6 border-t border-[#E5E3DC] space-y-3">
                  <p className="text-xs font-mono-num uppercase tracking-wider text-[#7E837F]">
                    Academic & Earlier Projects
                  </p>
                  {OTHER_REPOS.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E3DC] hover:border-[#CECCC3] transition-colors group"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#121413] group-hover:text-[#0A7A4B] transition-colors">
                          {repo.name}
                        </p>
                        <p className="text-[11px] font-mono-num text-[#0A7A4B]">{repo.tech}</p>
                        <p className="text-xs text-[#585D59] leading-relaxed pt-0.5">{repo.description}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#7E837F] group-hover:text-[#0A7A4B] shrink-0 mt-1" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Editorial Contact CTA Band */}
          <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-20">
            <div className="rounded-[32px] bg-[#121413] text-[#F8F7F4] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div className="max-w-2xl">
                <p className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#86EFAC] font-semibold">
                  Get in touch
                </p>
                <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08]">
                  Hiring for Java Developer roles?{' '}
                  <span className="font-serif-display font-normal italic text-[#86EFAC]">
                    Let&apos;s connect.
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/68 leading-relaxed max-w-xl">
                  Explore both source repositories on GitHub, inspect the service breakdowns above, or reach out directly to discuss opportunities.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#0A7A4B] hover:bg-[#0B8F58] text-white text-sm font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {PROFILE.email && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-white/10 hover:bg-white/16 border border-white/15 text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-[#86EFAC]" />
                        Copied email
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        {PROFILE.email}
                        <Copy className="w-3.5 h-3.5 text-white/60" />
                      </>
                    )}
                  </button>
                )}

                {PROFILE.linkedinUrl && (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-white/10 hover:bg-white/16 border border-white/15 text-white text-sm font-medium transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </section>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-[#E5E3DC] bg-white/60">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#585D59]">
            <p>
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
            </p>
            <div className="flex items-center gap-5 font-mono-num">
              <a
                href="https://github.com/Khushivyas22/ev-charging-platform"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#121413] transition-colors"
              >
                EV Charging
              </a>
              <a
                href="https://github.com/Khushivyas22/vehicle-rental-platform"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#121413] transition-colors"
              >
                Vehicle Rental
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#121413] transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  )
}
