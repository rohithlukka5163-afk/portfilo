import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code, ExternalLink, FolderGit2, Github, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const categories = ['All', 'Web Development', 'Hardware & IoT'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalMode, setModalMode] = useState('demo');

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  const handleOpenLive = (project) => {
    if (project.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalMode('demo');
    setSelectedProject(project);
  };

  const handleOpenGithub = (project) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalMode('repo');
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              <Layers className="h-3.5 w-3.5" />
              Selected Work
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Real-world applications and hardware prototypes built with clean code, API integrations, and practical engineering. Click Live Demo to explore interactive previews.
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'border border-cyan-400/50 bg-gradient-to-r from-blue-600/30 to-violet-600/30 text-white shadow-glow'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isFullSpan = idx === 0 && filteredProjects.length % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -4 }}
                className={`glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl ${
                  isFullSpan ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Project Visual */}
                <div
                  className={`relative overflow-hidden bg-[#0a0c12] ${
                    isFullSpan ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:h-full' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-[#080808]/75 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isFullSpan ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-2xl">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => handleOpenLive(project)}
                        aria-label={`Inspect ${project.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all group-hover:border-cyan-400/40 group-hover:bg-cyan-500/10 group-hover:text-cyan-200"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-2 text-sm font-medium text-blue-300/90">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-300/90"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technology Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => handleOpenLive(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition-all hover:brightness-110 sm:flex-none"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{project.liveUrl ? 'Live Demo' : 'Interactive Demo'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenGithub(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-blue-400/50 hover:bg-white/[0.08] hover:text-white sm:flex-none"
                    >
                      <Github className="h-3.5 w-3.5 text-blue-300" />
                      <span>GitHub Repo</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Editable Placeholder Note for Developer Convenience */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-3.5 text-xs text-slate-400"
        >
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="h-4 w-4 text-violet-400" />
            <span>
              All project links and repository URLs are cleanly configurable in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-300">
                src/data/portfolioData.js
              </code>
            </span>
          </div>
          <a
            href={portfolioData.profile.socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-blue-300 transition-colors hover:text-cyan-300"
          >
            <Code className="h-3.5 w-3.5" />
            <span>Visit GitHub Profile</span>
          </a>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        mode={modalMode}
        onModeChange={setModalMode}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
