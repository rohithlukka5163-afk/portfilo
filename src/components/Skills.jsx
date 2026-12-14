import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layout, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const categoryIcons = {
  programming: Code2,
  frontend: Layout,
  backend: Database,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { skillCategories } = portfolioData;

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Controls */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
              <Cpu className="h-3.5 w-3.5" />
              Technical Arsenal
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Skills &amp; <span className="text-gradient">Technologies</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              A grounded snapshot of the languages, web frameworks, databases, and developer tools I use to build and ship projects.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'border border-cyan-400/50 bg-gradient-to-r from-blue-600/30 to-violet-600/30 text-white shadow-glow'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              All Stacks
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'border border-cyan-400/50 bg-gradient-to-r from-blue-600/30 to-violet-600/30 text-white shadow-glow'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, catIdx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} bg-opacity-20 p-[1px]`}
                    >
                      <span className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0c0e15] text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400">{category.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    {category.skills.length} skills
                  </span>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-3.5 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-display text-sm font-semibold text-white">
                            {skill.name}
                          </span>
                          <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-200">
                            {skill.stage}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-medium text-cyan-300">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div
                        className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency`}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, margin: '-30px' }}
                          transition={{
                            duration: 0.9,
                            delay: 0.1 + idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.accent}`}
                        />
                      </div>

                      <p className="mt-2 text-[11px] text-slate-400">{skill.note}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
