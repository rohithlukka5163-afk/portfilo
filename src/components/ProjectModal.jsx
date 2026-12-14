import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CloudSun,
  Cpu,
  Github,
  Lightbulb,
  Monitor,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  Wind,
  X,
} from 'lucide-react';

function StreetlightSimulator() {
  const [ambientLight, setAmbientLight] = useState(22); // 0 = pitch dark, 100 = bright noon
  const [motionDetected, setMotionDetected] = useState(true);

  const isNight = ambientLight < 40;
  const brightness = !isNight ? 0 : motionDetected ? 100 : 35;

  return (
    <div className="space-y-5 rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-base font-semibold text-white">
            Arduino LDR + PIR Sensor Simulator
          </h4>
          <p className="text-xs text-slate-400">
            Adjust ambient light and trigger motion to inspect automatic PWM lighting output.
          </p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
            brightness === 100
              ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
              : brightness > 0
              ? 'border-blue-400/40 bg-blue-500/15 text-blue-300'
              : 'border-slate-600/40 bg-slate-800/50 text-slate-400'
          }`}
        >
          LED Output: {brightness}%
        </span>
      </div>

      {/* Visual Lamp Output */}
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#07090e]">
        <div
          className="h-24 w-56 rounded-full blur-2xl transition-all duration-500"
          style={{
            opacity: brightness / 100,
            background:
              'radial-gradient(circle, rgba(34,211,238,0.85) 0%, rgba(59,130,246,0.45) 55%, transparent 80%)',
          }}
        />
        <div className="absolute flex flex-col items-center gap-2">
          <Lightbulb
            className="h-9 w-9 transition-all duration-300"
            style={{
              color: brightness > 0 ? '#22d3ee' : '#475569',
              filter:
                brightness === 100
                  ? 'drop-shadow(0 0 18px rgba(34,211,238,0.9))'
                  : brightness > 0
                  ? 'drop-shadow(0 0 8px rgba(59,130,246,0.6))'
                  : 'none',
            }}
          />
          <span className="font-mono text-xs text-slate-300">
            {!isNight
              ? 'Daytime Detected (LDR High) — Lamp OFF'
              : motionDetected
              ? 'Night + PIR Motion Active — Full Beam (100%)'
              : 'Night Idle Mode — Power-Saving Dim (35%)'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-200">Ambient Light (LDR)</span>
            <span className="font-mono text-cyan-300">{ambientLight}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={ambientLight}
            onChange={(e) => setAmbientLight(Number(e.target.value))}
            className="mt-2.5 w-full accent-cyan-400"
          />
        </label>

        <button
          type="button"
          onClick={() => setMotionDetected((v) => !v)}
          className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
            motionDetected
              ? 'border-cyan-400/40 bg-cyan-500/10 text-white'
              : 'border-white/10 bg-white/[0.02] text-slate-400'
          }`}
        >
          <div>
            <p className="text-xs font-semibold">PIR Motion Sensor</p>
            <p className="mt-0.5 text-[11px] opacity-80">Click to toggle pedestrian/vehicle</p>
          </div>
          <span className="font-mono text-xs font-bold">
            {motionDetected ? 'DETECTED' : 'IDLE'}
          </span>
        </button>
      </div>
    </div>
  );
}

function WeatherLiveDemo() {
  const [city, setCity] = useState('Guntur');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (targetCity) => {
    setLoading(true);
    setError('');
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          targetCity
        )}&count=1&language=en&format=json`
      );
      if (!geoRes.ok) throw new Error('Geocoding service unavailable.');
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`No matching city found for "${targetCity}".`);
      }

      const place = geoData.results[0];
      const wxRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      );
      if (!wxRes.ok) throw new Error('Weather API request failed.');
      const wxData = await wxRes.json();

      setWeather({
        location: `${place.name}${place.country ? `, ${place.country}` : ''}`,
        temp: wxData.current?.temperature_2m,
        humidity: wxData.current?.relative_humidity_2m,
        wind: wxData.current?.wind_speed_10m,
      });
    } catch (err) {
      setError(err.message || 'Unable to reach live Weather API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Guntur');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) fetchWeather(city.trim());
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-semibold text-white">
            Live Open-Meteo Weather Preview
          </h4>
          <p className="text-xs text-slate-400">
            Real asynchronous API fetch for any city worldwide.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city (e.g., Guntur, Hyderabad, Tokyo)"
          className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Fetch</span>
        </button>
      </form>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      {weather && !error && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Sun className="h-4 w-4 text-cyan-300" />
              <span>{weather.location}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-white">
              {weather.temp}°C
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CloudSun className="h-4 w-4 text-blue-300" />
              <span>Humidity</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-white">
              {weather.humidity}%
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Wind className="h-4 w-4 text-violet-300" />
              <span>Wind Speed</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-white">
              {weather.wind} km/h
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function TodoLiveDemo() {
  const STORAGE_KEY = 'rohith_portfolio_demo_todos';
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage access errors
    }
    return [
      { id: 1, text: 'Practice React Hooks & Framer Motion', done: true },
      { id: 2, text: 'Revise SQL Joins & Normalization', done: false },
      { id: 3, text: 'Push Arduino code notes to GitHub', done: false },
    ];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage write errors
    }
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [{ id: Date.now(), text: trimmed, done: false }, ...prev]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
      <div>
        <h4 className="font-display text-base font-semibold text-white">
          Interactive Local Storage To-Do Demo
        </h4>
        <p className="text-xs text-slate-400">
          Tasks added or toggled here persist in your browser&apos;s Local Storage.
        </p>
      </div>

      <form onSubmit={addTodo} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-violet-400/50 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </form>

      <ul className="max-h-48 space-y-2 overflow-y-auto pr-1">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5"
          >
            <button
              type="button"
              onClick={() => toggleTodo(todo.id)}
              className="flex flex-1 items-center gap-2.5 text-left"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                  todo.done
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/20 bg-transparent'
                }`}
              >
                {todo.done && <Check className="h-3.5 w-3.5" />}
              </span>
              <span
                className={`text-sm ${
                  todo.done ? 'text-slate-500 line-through' : 'text-slate-200'
                }`}
              >
                {todo.text}
              </span>
            </button>
            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              aria-label="Delete task"
              className="text-slate-500 transition hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EngineeringSummaryDemo({ project }) {
  const isHelmet = project.demoType === 'helmet';
  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
      <div className="flex items-center gap-2.5">
        {isHelmet ? (
          <ShieldCheck className="h-5 w-5 text-cyan-300" />
        ) : (
          <Monitor className="h-5 w-5 text-blue-300" />
        )}
        <h4 className="font-display text-base font-semibold text-white">
          {isHelmet ? 'Ergonomic & Airflow Engineering Breakdown' : 'Responsive Architecture Preview'}
        </h4>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {isHelmet ? (
          <>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold text-cyan-300">Temple Channel Relief</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Dual contoured cheek-pad grooves relieve ear-arm compression for eyeglass wearers during extended rides.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold text-blue-300">Anti-Fog Micro-Ventilation</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Directed chin-to-brow airflow prevents warm breathing moisture from condensing on spectacle lenses.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop &amp; Tablet Grid</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Fluid 12-column CSS layouts, sticky glass navigation, and hardware-accelerated scroll reveals.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile-First Experience</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Touch-friendly drawer, accessible contrast ratios, and fast asset loading across viewports.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProjectModal({ project, mode, onModeChange, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
                  <Cpu className="h-3 w-3" />
                  {project.category}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="mt-5 flex gap-2 border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => onModeChange('demo')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  mode === 'demo'
                    ? 'bg-blue-600 text-white'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                Interactive Preview
              </button>
              <button
                type="button"
                onClick={() => onModeChange('repo')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  mode === 'repo'
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                Repository &amp; Setup
              </button>
            </div>

            {/* Body */}
            <div className="mt-5">
              {mode === 'demo' ? (
                <>
                  {project.demoType === 'streetlight' && <StreetlightSimulator />}
                  {project.demoType === 'weather' && <WeatherLiveDemo />}
                  {project.demoType === 'todo' && <TodoLiveDemo />}
                  {(project.demoType === 'portfolio' || project.demoType === 'helmet') && (
                    <EngineeringSummaryDemo project={project} />
                  )}
                </>
              ) : (
                <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
                  <div className="flex items-center gap-2.5 text-white">
                    <Github className="h-5 w-5 text-blue-300" />
                    <h4 className="font-display text-base font-semibold">
                      Repository Placeholder Configuration
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    No public remote repository URL is linked yet for this project. Once pushed to GitHub, set{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-300">
                      githubUrl
                    </code>{' '}
                    and{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-300">
                      liveUrl
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-300">
                      src/data/portfolioData.js
                    </code>{' '}
                    to open the live repository directly.
                  </p>
                  <div className="rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-xs text-slate-300">
                    Suggested Repo URL: {project.placeholderRepoPath}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
