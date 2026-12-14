import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const typeIcons = {
  Education: GraduationCap,
  'Development Focus': Briefcase,
  'Project Milestone': Award,
  'Certification & Practice': Award,
};

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
            <Calendar className="h-3.5 w-3.5" />
            Experience &amp; Education
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic &amp; Engineering <span className="text-gradient">Timeline</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Milestones across my Information Technology degree, full-stack web practice, and hardware prototyping.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static Track */}
          <div className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-5" />

          {/* Animated Scroll Progress Spine */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.6)] sm:left-5"
          />

          <div className="space-y-8">
            {portfolioData.timeline.map((item, idx) => {
              const Icon = typeIcons[item.type] || Award;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -18, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Node Indicator */}
                  <span className="absolute -left-[29px] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/50 bg-[#0b0e17] text-cyan-300 shadow-[0_0_16px_rgba(6,182,212,0.35)] sm:-left-[41px] sm:h-8 sm:w-8">
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  {/* Card */}
                  <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-200">
                        {item.type}
                      </span>
                      <span className="font-mono text-xs font-medium text-cyan-300">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-blue-300">
                      <span>{item.organization}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3 w-3 text-violet-400" />
                        {item.location}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
