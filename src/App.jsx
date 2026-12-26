import { useEffect, useMemo, useState } from 'react';

const crew = [
  { name: 'Commander Maya Chen', role: 'Mission Commander', status: 'On duty', pulse: 68 },
  { name: 'Dr Arjun Patel', role: 'Chief Engineer', status: 'EVA prep', pulse: 74 },
  { name: 'Dr Sofia Reyes', role: 'Botanist', status: 'Greenhouse', pulse: 63 },
  { name: 'Kenji Watanabe', role: 'Pilot & Comms', status: 'Orbital relay', pulse: 66 },
];

const timeline = [
  { sol: 'Sol 214', title: 'Water ice confirmed', text: 'Subsurface radar mapped a clean ice shelf beneath Elysium Planitia.' },
  { sol: 'Sol 389', title: 'Habitat ring sealed', text: 'All six habitat modules passed pressure tests at 101 kPa.' },
  { sol: 'Sol 512', title: 'First harvest', text: 'Greenhouse bay two produced 48 kg of potatoes and leafy greens.' },
  { sol: 'Sol 640', title: 'Today', text: 'Crew preparing the long-range rover for the Valles Marineris survey.' },
];

function useTelemetry() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);
  return useMemo(
    () => ({
      oxygen: 92 + Math.round(Math.sin(tick / 3) * 3),
      power: 78 + Math.round(Math.cos(tick / 4) * 6),
      water: 86 + Math.round(Math.sin(tick / 5 + 1) * 2),
      temp: -63 + Math.round(Math.sin(tick / 6) * 5),
      wind: 14 + Math.round(Math.abs(Math.sin(tick / 2)) * 18),
      signal: 11 + (tick % 7),
    }),
    [tick]
  );
}

function Gauge({ label, value, unit = '%', tone = 'bg-mars' }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-panel/80 p-5 backdrop-blur">
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-ice">{label}</p>
        <p className="font-mono text-3xl font-bold text-white">
          {value}
          <span className="text-base text-slate-400">{unit}</span>
        </p>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100" aria-label={label}>
        <div className={`h-full rounded-full ${tone} transition-all duration-1000`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}

export default function App() {
  const t = useTelemetry();
  const [alertsOn, setAlertsOn] = useState(true);
  const [selectedCrew, setSelectedCrew] = useState(crew[0]);
  const [quests, setQuests] = useState([
    { id: 1, title: 'Repair the solar array', xp: 120, done: true, icon: '☀️' },
    { id: 2, title: 'Survey Valles Marineris', xp: 250, done: false, icon: '🛰️' },
    { id: 3, title: 'Grow the first Martian tomato', xp: 180, done: false, icon: '🍅' },
    { id: 4, title: 'Decode the signal from Phobos', xp: 400, done: false, icon: '📡' },
  ]);
  const [roverX, setRoverX] = useState(0);
  const xpTotal = quests.filter((q) => q.done).reduce((a, q) => a + q.xp, 0);
  const level = 1 + Math.floor(xpTotal / 300);
  const bars = [42, 58, 51, 70, 64, 82, 76, 90, 84, 96, 88, 100];

  return (
    <main className="min-h-screen bg-void font-display text-slate-100">
      <div className="stars" aria-hidden="true" />

      <header className="relative overflow-hidden">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Mars_Valles_Marineris.jpeg/1280px-Mars_Valles_Marineris.jpeg"
          alt="The Valles Marineris canyon system on Mars"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/30 to-void" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-10">
          <nav className="flex flex-wrap items-center justify-between gap-4" aria-label="Mission">
            <p className="font-mono text-sm tracking-[0.35em] text-ember">ARES ONE</p>
            <button
              type="button"
              onClick={() => setAlertsOn((v) => !v)}
              aria-pressed={alertsOn}
              className="rounded-full border border-ice/40 px-4 py-2 font-mono text-xs uppercase tracking-widest text-ice transition hover:bg-ice/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ice"
            >
              Alerts {alertsOn ? 'on' : 'off'}
            </button>
          </nav>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-ice">Elysium Planitia · Sol 640</p>
              <h1 className="mt-4 text-5xl font-black leading-none sm:text-7xl">
                Mars Mission <span className="text-mars">Control</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Live telemetry from humanity's first permanent home on another
                world — oxygen, power, crew and weather, updated in real time.
              </p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                All systems nominal · signal delay {t.signal} min
              </p>
            </div>
            <div className="planet mx-auto" role="img" aria-label="Animated illustration of the planet Mars" />
          </div>
        </div>
      </header>

      <section className="relative mx-auto max-w-6xl px-5" aria-labelledby="telemetry-title">
        <h2 id="telemetry-title" className="font-mono text-sm uppercase tracking-[0.35em] text-ember">
          Habitat telemetry
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Gauge label="Oxygen" value={t.oxygen} tone="bg-ice" />
          <Gauge label="Power" value={t.power} tone="bg-ember" />
          <Gauge label="Water recycling" value={t.water} tone="bg-emerald-400" />
          <div className="rounded-2xl border border-white/10 bg-panel/80 p-5 backdrop-blur">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ice">Outside</p>
            <p className="mt-2 font-mono text-3xl font-bold">{t.temp}°C</p>
            <p className="mt-2 text-sm text-slate-400">Wind {t.wind} km/h · dust index low</p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2" aria-labelledby="crew-title">
        <div>
          <h2 id="crew-title" className="font-mono text-sm uppercase tracking-[0.35em] text-ember">Crew</h2>
          <div className="mt-5 grid gap-3">
            {crew.map((member) => (
              <button
                key={member.name}
                type="button"
                onClick={() => setSelectedCrew(member)}
                aria-pressed={selectedCrew.name === member.name}
                className={`rounded-2xl border p-5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-ice ${
                  selectedCrew.name === member.name
                    ? 'border-mars bg-mars/15'
                    : 'border-white/10 bg-panel/80 hover:border-white/30'
                }`}
              >
                <span className="flex flex-wrap justify-between gap-2">
                  <strong>{member.name}</strong>
                  <span className="font-mono text-xs uppercase tracking-widest text-ice">{member.status}</span>
                </span>
                <span className="mt-1 block text-sm text-slate-400">{member.role}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 rounded-2xl border border-white/10 bg-panel/80 p-5" aria-live="polite">
            <strong>{selectedCrew.name}</strong> — {selectedCrew.role}. Resting pulse{' '}
            {selectedCrew.pulse} bpm, sleep score excellent, next task on schedule.
          </p>
        </div>

        <div>
          <h2 className="font-mono text-sm uppercase tracking-[0.35em] text-ember">Solar power · last 12 sols</h2>
          <div className="mt-5 flex h-64 items-end gap-2 rounded-2xl border border-white/10 bg-panel/80 p-5" role="img" aria-label="Bar chart showing solar power rising over the last twelve sols">
            {bars.map((height, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-mars to-ember transition-all duration-700 hover:opacity-80"
                  style={{ height: `${height * 1.9}px` }}
                />
                <span className="font-mono text-[10px] text-slate-500">{629 + i}</span>
              </div>
            ))}
          </div>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/NASA_Mars_Rover.jpg/1280px-NASA_Mars_Rover.jpg"
            alt="A NASA Mars rover on the Martian surface"
            loading="lazy"
            className="mt-5 aspect-video w-full rounded-2xl border border-white/10 object-cover"
          />
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 pb-24" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="font-mono text-sm uppercase tracking-[0.35em] text-ember">Mission timeline</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {timeline.map((event) => (
            <li key={event.sol} className="rounded-2xl border border-white/10 bg-panel/80 p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-ice">{event.sol}</p>
              <h3 className="mt-2 text-lg font-bold">{event.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{event.text}</p>
            </li>
          ))}
        </ol>
      </section>


      <section className="relative mx-auto max-w-6xl px-5 pb-20" aria-labelledby="quests-title">
        <h2 id="quests-title" className="font-mono text-sm uppercase tracking-[0.35em] text-ember">Mission quests · RPG mode</h2>
        <div className="scan mt-5 rounded-3xl border border-ember/40 bg-panel/85 p-6 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xl font-bold">Commander level {level}</p>
            <p className="font-mono text-ice">{xpTotal} XP <span className="blinkdot">●</span> LIVE</p>
          </div>
          <div className="mt-3 h-4 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={xpTotal % 300} aria-valuemin="0" aria-valuemax="300" aria-label="Experience progress">
            <div className="xpbar h-full rounded-full bg-gradient-to-r from-mars via-ember to-yellow-300" style={{ width: `${((xpTotal % 300) / 300) * 100}%` }} />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quests.map((q) => (
              <button key={q.id} type="button" aria-pressed={q.done}
                onClick={() => setQuests((qs) => qs.map((x) => x.id === q.id ? { ...x, done: !x.done } : x))}
                className={`quest-card rounded-2xl border p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-ice ${q.done ? 'border-emerald-400/60 bg-emerald-400/15' : 'border-white/15 bg-white/5'}`}>
                <span className="text-3xl" aria-hidden="true">{q.icon}</span>
                <span className="mt-2 block font-bold">{q.title}</span>
                <span className="mt-1 block font-mono text-sm text-ember">+{q.xp} XP · {q.done ? 'COMPLETE ✓' : 'Tap to complete'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-panel/85 p-6 backdrop-blur">
            <h3 className="text-lg font-bold">Rover control</h3>
            <p className="mt-1 text-slate-300">Drive Ares Rover-1 across the regolith.</p>
            <div className="relative mt-6 h-24 overflow-hidden rounded-2xl bg-gradient-to-b from-[#3b1d4d] to-[#8a3b26]">
              <span className="rover absolute bottom-3 text-5xl" style={{ transform: `translateX(${roverX}px)` }} role="img" aria-label="Mars rover">🤖</span>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => setRoverX((x) => Math.max(0, x - 60))} className="rounded-full border border-ice/50 px-5 py-2 font-mono text-ice hover:bg-ice/10">← Reverse</button>
              <button type="button" onClick={() => setRoverX((x) => Math.min(420, x + 60))} className="rounded-full bg-mars px-5 py-2 font-mono font-bold text-white hover:opacity-90">Drive →</button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-panel/85 p-6 backdrop-blur" aria-live="polite">
            <h3 className="text-lg font-bold">Live mission log</h3>
            <ul className="mt-4 space-y-3 font-mono text-sm text-slate-200">
              <li>▸ Sol 640 · Greenhouse humidity stable at 71%</li>
              <li>▸ Sol 640 · Rover-1 battery at {Math.max(38, 96 - Math.round(roverX / 10))}%</li>
              <li>▸ Sol 640 · Dust storm forecast: clear for 3 sols</li>
              <li>▸ Sol 639 · Crew movie night: voted “The Martian” again</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        A fictional mission dashboard built with React and Tailwind CSS. Mars imagery via Wikimedia Commons.
      </footer>
    </main>
  );
}
