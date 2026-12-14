import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function TypingRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = roles[roleIndex];
    const typingSpeed = isDeleting ? 42 : 78;

    if (!isDeleting && displayed === currentWord) {
      const pause = setTimeout(() => setIsDeleting(true), 1750);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return undefined;
    }

    const timer = setTimeout(() => {
      const nextText = isDeleting
        ? currentWord.slice(0, displayed.length - 1)
        : currentWord.slice(0, displayed.length + 1);
      setDisplayed(nextText);
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-mono text-sm font-medium text-cyan-300 sm:text-base">
      <span className="mr-2 text-blue-400">&gt;_</span>
      <span>{displayed}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity }}
        className="ml-1 inline-block h-5 w-[2px] bg-cyan-400"
      />
    </span>
  );
}

export default function Hero() {
  const { profile } = portfolioData;

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-500/25 bg-blue-500/[0.08] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="text-xs font-medium tracking-wide text-blue-200">
                3rd Year B.Tech IT • Open to Internships & Collaborations
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Hey, I&apos;m{' '}
              <span className="text-gradient">Rohith Lukka.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 font-display text-xl font-semibold text-slate-200 sm:text-2xl lg:text-[1.7rem]"
            >
              {profile.heroSubtitle}
            </motion.p>

            {/* Animated Typing Roles */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 inline-flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-md"
            >
              <TypingRole roles={profile.typingRoles} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_-8px_rgba(59,130,246,0.55)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_42px_-6px_rgba(6,182,212,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={profile.resumeUrl}
                download="Rohith_Lukka_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-blue-400/50 hover:bg-white/[0.08] hover:text-white"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links & Location Meta */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6"
            >
              <div className="flex items-center gap-3">
                <a
                  href={profile.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rohith Lukka GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={profile.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rohith Lukka LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>

              <div className="hidden h-6 w-px bg-white/10 sm:block" />

              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4 text-violet-400" />
                <span>{profile.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Profile Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            {/* Outer Ambient Halo */}
            <div className="absolute -inset-4 -z-10 rounded-[2.2rem] bg-gradient-to-tr from-blue-600/25 via-violet-600/20 to-cyan-500/25 blur-2xl" />

            <div className="glass-card relative overflow-hidden rounded-[2rem] p-3 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0a0c12]">
                <img
                  src={profile.avatar}
                  alt="Rohith Lukka — Full Stack Developer portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />

                {/* Subtle Bottom Vignette Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent p-5 pt-16">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {profile.name}
                      </p>
                      <p className="text-xs text-slate-300">
                        B.Tech IT • R.V.R. &amp; J.C. College
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      Full Stack
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stack Pill */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card absolute -right-3 -top-4 hidden rounded-2xl px-4 py-2.5 shadow-xl sm:flex sm:items-center sm:gap-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 font-mono text-xs font-bold text-cyan-300">
                {'</>'}
              </div>
              <div>
                <p className="text-xs font-semibold text-white">React • Node • SQL</p>
                <p className="text-[11px] text-slate-400">Clean Architecture</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
