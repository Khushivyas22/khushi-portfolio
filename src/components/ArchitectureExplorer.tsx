import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Database, Server } from 'lucide-react'
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function ArchitectureExplorer({
  onOpenProject,
}: {
  onOpenProject: (project: ProjectCaseStudy) => void
}) {
  const [activeId, setActiveId] = useState<'ampway' | 'rental'>('ampway')
  const project = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0]

  return (
    <section id="architecture" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-mono-num uppercase tracking-[0.18em] text-[#0A7A4B] font-semibold">
            Backend Design
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#121413]">
            How the Spring Boot modules connect
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#585D59] max-w-xl">
            Service registration, REST boundaries, and database layout across both projects.
          </p>
        </div>

        {/* layoutId Segmented Switcher */}
        <div className="inline-flex p-1 rounded-full bg-white border border-[#E5E3DC] w-fit">
          {PROJECTS.map((p) => {
            const active = p.id === activeId
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active ? 'text-white' : 'text-[#585D59] hover:text-[#121413]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-arch-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute inset-0 bg-[#121413] rounded-full"
                  />
                )}
                <span className="relative z-10">
                  {p.id === 'ampway' ? 'Ampway EV Grid' : 'Vehicle Rental'}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="bg-white border border-[#E5E3DC] rounded-3xl p-6 sm:p-8 space-y-7"
        >
          {/* Meta strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F1EFEA]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#585D59]">
              <span className="inline-flex items-center gap-1.5 font-mono-num">
                <Server className="w-3.5 h-3.5 text-[#0A7A4B]" />
                Eureka Registry <strong className="text-[#121413]">:8761</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#0A7A4B]" />
                {project.dbStrategy}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A7A4B] hover:text-[#08633D] transition-colors cursor-pointer"
            >
              Inspect full port table
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4-Column Tier Flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {project.tiers.map((tier, idx) => (
              <div key={tier.tier} className="relative flex flex-col">
                <div className="flex-1 rounded-2xl bg-[#FAF9F6] border border-[#E5E3DC] p-4 flex flex-col gap-3">
                  <div>
                    <span className="font-mono-num text-[11px] font-semibold text-[#0A7A4B]">
                      {tier.tier}
                    </span>
                    <h3 className="text-sm font-bold text-[#121413] mt-0.5">{tier.label}</h3>
                  </div>

                  <div className="space-y-2 flex-1">
                    {tier.services.map((entry) => {
                      const [svcName, port] = entry.split(' ')
                      return (
                        <div
                          key={entry}
                          className="bg-white border border-[#E5E3DC] rounded-xl px-2.5 py-2 flex items-center justify-between gap-1.5 text-[10.5px] font-mono-num whitespace-nowrap"
                        >
                          <span className="text-[#121413]">{svcName}</span>
                          <span className="text-[#0A7A4B] font-semibold shrink-0">{port}</span>
                        </div>
                      )
                    })}
                  </div>

                  <p className="text-[11px] text-[#7E837F] leading-snug">{tier.note}</p>
                </div>

                {idx < project.tiers.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#A5A39B] absolute -right-3 top-1/2 -translate-y-1/2 z-10" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
