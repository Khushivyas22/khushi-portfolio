import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Database, GitBranch, X } from 'lucide-react'
import type { ProjectCaseStudy } from '../data/portfolio'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function CaseStudyDrawer({
  project,
  onClose,
}: {
  project: ProjectCaseStudy | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#121413]/48 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: EASE }}
            aria-label={`${project.title} case study`}
            className="relative z-10 w-full max-w-2xl h-full bg-[#F8F7F4] border-l border-[#E5E3DC] shadow-2xl flex flex-col"
          >
            {/* Top Bar */}
            <div className="px-6 sm:px-8 py-5 bg-white border-b border-[#E5E3DC] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#0A7A4B] font-semibold">
                  Case Study {project.index} · {project.year}
                </p>
                <h2 className="text-lg font-bold tracking-tight text-[#121413] truncate mt-0.5">
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="p-2 rounded-full border border-[#E5E3DC] text-[#585D59] hover:text-[#121413] hover:bg-[#F1EFEA] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-8">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#EAE8E2]">
                <img
                  src={project.detailImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <p className="text-[15px] text-[#2D312E] leading-relaxed">{project.summary}</p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#121413] text-white text-sm font-medium hover:bg-[#232725] transition-colors"
                  >
                    View GitHub repository
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#0A7A4B] text-white text-sm font-medium hover:bg-[#08633D] transition-colors"
                    >
                      Open live UI preview
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Meta Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white border border-[#E5E3DC] rounded-2xl p-4">
                  <p className="text-[11px] font-mono-num uppercase tracking-wider text-[#7E837F] flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-[#0A7A4B]" />
                    Database Strategy
                  </p>
                  <p className="text-sm font-medium text-[#121413] mt-1.5">{project.dbStrategy}</p>
                </div>
                <div className="bg-white border border-[#E5E3DC] rounded-2xl p-4">
                  <p className="text-[11px] font-mono-num uppercase tracking-wider text-[#7E837F] flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-[#0A7A4B]" />
                    Inter-Service Calls
                  </p>
                  <p className="text-sm font-medium text-[#121413] mt-1.5">
                    Netflix Eureka + Spring Cloud OpenFeign
                  </p>
                </div>
              </div>

              {/* Exact Service Table */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#121413] mb-3">
                  Microservices Breakdown ({project.services.length})
                </h3>
                <div className="bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs min-w-[540px]">
                      <thead>
                        <tr className="border-b border-[#E5E3DC] bg-[#FAF9F6] text-[#7E837F] uppercase tracking-wider font-mono-num">
                          <th className="px-4 py-2.5 font-medium">Service</th>
                          <th className="px-3 py-2.5 font-medium">Port</th>
                          <th className="px-3 py-2.5 font-medium whitespace-nowrap">Base Path</th>
                          <th className="px-4 py-2.5 font-medium">Feign Deps</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F1EFEA]">
                        {project.services.map((svc) => (
                          <tr key={svc.name}>
                            <td className="px-4 py-2.5">
                              <p className="font-mono-num font-semibold text-[#121413] whitespace-nowrap">{svc.name}</p>
                              <p className="text-[11px] text-[#7E837F] mt-0.5">{svc.role}</p>
                            </td>
                            <td className="px-3 py-2.5 font-mono-num text-[#0A7A4B] font-medium whitespace-nowrap">
                              :{svc.port}
                            </td>
                            <td className="px-3 py-2.5 font-mono-num text-[#585D59] whitespace-nowrap">{svc.basePath}</td>
                            <td className="px-4 py-2.5 font-mono-num text-[#585D59]">
                              {svc.feign.length > 0 ? svc.feign.join(', ') : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Engineering Decisions */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#121413] mb-3">
                  Key Engineering Decisions
                </h3>
                <div className="space-y-3">
                  {project.decisions.map((item) => (
                    <div key={item.title} className="bg-white border border-[#E5E3DC] rounded-2xl p-5">
                      <h4 className="text-sm font-semibold text-[#121413]">{item.title}</h4>
                      <p className="text-sm text-[#585D59] leading-relaxed mt-1.5">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Roadmap */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#121413] mb-3">
                  Planned Production Upgrades
                </h3>
                <ul className="space-y-2">
                  {project.roadmap.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#585D59]">
                      <CheckCircle2 className="w-4 h-4 text-[#0A7A4B] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
