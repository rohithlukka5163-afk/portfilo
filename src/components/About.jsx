import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BookOpen,
  Compass,
  GraduationCap,
  Languages,
  MapPin,
  Target,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold text-white sm:text-4xl">
      {count}
      <span className="text-gradient-accent">{suffix}</span>
    </span>
  );
}

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
            <Compass className="h-3.5 w-3.5" />
            {about.badge}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {about.heading}
          </h2>
        </motion.div>

        {/* Bento Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-300">
                  <Target className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">Career Goal</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Become a Full Stack Developer building scalable web products with clean UX and reliable engineering.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                  <Languages className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">Languages &amp; Interests</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {about.education.languages.join(', ')} • {about.education.interests.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Academic Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  {about.education.year}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-white">
                {about.education.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-blue-300">
                {about.education.college}
              </p>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-violet-400" />
                <span>{about.education.location}</span>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                <span>Core Focus Areas</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'Full Stack Web',
                  'Data Structures',
                  'Database Systems (SQL)',
                  'API Integration',
                  'Arduino & IoT',
                ].map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {about.stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm font-semibold text-slate-100">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
