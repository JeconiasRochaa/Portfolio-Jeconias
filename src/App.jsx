import { useEffect, useMemo, useRef, useState } from "react";
import { profile, contact, socials, skills, projects, stats, journey, learning, accents } from "./data.js";

const prefersStill = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- hooks ---------- */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("tema"); } catch { return null; }
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
    try { if (theme) localStorage.setItem("tema", theme); } catch { /* sem storage */ }
  }, [theme]);
  return () => {
    const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };
}

function useTyping(total, speed = 28) {
  const still = prefersStill();
  const [n, setN] = useState(still ? total : 0);
  useEffect(() => {
    if (still || n >= total) return;
    const id = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(id);
  }, [n, total, speed, still]);
  return n;
}

function useCopy(text) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* navegador sem permissão */ }
  };
  return [copied, copy];
}

/* ---------- componentes ---------- */
function Header({ onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="wrap nav">
        <a className="logo" href="#topo">{profile.brand}</a>
        <ul>
          <li className="hide-sm"><a href="#projetos">Projetos</a></li>
          <li className="hide-sm"><a href="#sobre">Sobre</a></li>
          <li className="hide-sm"><a href="#trajetoria">Trajetória</a></li>
          <li><a href="#contato">Contato</a></li>
          <li>
            <button className="icon-btn" onClick={onToggleTheme} aria-label="Alternar tema claro e escuro">◐</button>
          </li>
        </ul>
      </div>
    </header>
  );
}

function CodeWindow() {
  const tokens = useMemo(() => {
    const stack = skills.slice(0, 4).flatMap((s, i) => [...(i ? [[null, ", "]] : []), ["s", `"${s}"`]]);
    const lines = [
      [["c", "// quem sou eu, em código"]],
      [["k", "const"], [null, " dev = {"]],
      [[null, "  nome: "], ["s", `"${profile.name}"`], [null, ","]],
      [[null, "  cargo: "], ["s", `"${profile.role}"`], [null, ","]],
      [[null, "  stack: ["], ...stack, [null, "],"]],
      [[null, "  projetos: "], ["n", String(projects.length)], [null, ","]],
      [[null, "  disponivel: "], ["n", "true"]],
      [[null, "};"]],
    ];
    return lines.flatMap((l, i) => (i ? [[null, "\n"], ...l] : l));
  }, []);
  const total = tokens.reduce((a, t) => a + t[1].length, 0);
  const n = useTyping(total);
  let left = n;
  return (
    <div className="win" aria-hidden="true">
      <div className="bar"><i /><i /><i /><span>dev.js</span></div>
      <pre>
        {tokens.map(([cls, text], i) => {
          const part = text.slice(0, left);
          left -= part.length;
          return part ? <span key={i} className={cls || undefined}>{part}</span> : null;
        })}
        <span className="caret" />
      </pre>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const [accent, setAccent] = useState(accents[0].color);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--glow", accent + "33");
  }, [accent]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || prefersStill()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
    el.style.setProperty("--ry", -6 + (e.clientX / innerWidth - 0.6) * 14 + "deg");
    el.style.setProperty("--rx", 3 - (e.clientY / innerHeight - 0.4) * 12 + "deg");
  };

  return (
    <div className="hero" ref={ref} onPointerMove={onMove}>
      <div className="wrap hero-grid">
        <div>
          <span className="status"><b />{profile.availability}</span>
          <h1>
            {profile.headline} <span>{profile.headlineAccent}</span>
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="cta">
            <a className="btn main" href="#projetos">Ver meus projetos</a>
            <a className="btn" href="#contato">Vamos conversar</a>
          </div>
          <div className="themes" role="group" aria-label="Escolher cor de destaque">
            <span>Teste a cor do site:</span>
            {accents.map((a) => (
              <button
                key={a.color}
                style={{ background: a.color }}
                aria-label={a.name}
                aria-pressed={accent === a.color}
                onClick={() => setAccent(a.color)}
              />
            ))}
          </div>
        </div>
        <CodeWindow />
      </div>
    </div>
  );
}

function Marquee() {
  const list = [...skills, ...skills];
  return (
    <div className="marq" aria-hidden="true">
      <div className="track">{list.map((s, i) => <span key={i}>{s}</span>)}</div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projetos">
      <div className="wrap">
        <h2>Projetos que saíram do papel</h2>
        <p className="sub">Alguns trabalhos que mostram como eu penso, desenho e publico.</p>
        {projects.map((p, i) => (
          <article className="proj" key={p.title}>
            <div className={`thumb t${(i % 3) + 1}`}>
              <div className="ui"><u /><u /><div className="row"><u /><u /><u /></div><u /></div>
            </div>
            <div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="links">
                {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer">Ver online</a>}
                {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer">Código no GitHub</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="tight">
      <div className="wrap about">
        <div>
          <h2>{profile.aboutTitle}</h2>
          <p className="sub flush">{profile.about}</p>
        </div>
        <div>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </div>
          {learning && <div className="learn"><strong>Estudando agora:</strong> {learning}</div>}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="trajetoria" className="tight">
      <div className="wrap">
        <h2>Minha trajetória</h2>
        <ol className="timeline">
          {journey.map((j) => (
            <li key={j.title}>
              <time>{j.period}</time>
              <div>
                <h3>{j.title}</h3>
                <small>{j.place}</small>
                <p>{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, copy] = useCopy(contact.email);
  const wa = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage || "")}`
    : "";
  return (
    <section id="contato" className="contact">
      <div className="wrap">
        <h2>Tem um projeto ou uma vaga? Me chama.</h2>
        <p className="sub center">Respondo em até 24 horas.</p>
        {contact.email && <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>}
        {contact.phone && <p className="phone">{contact.phone}</p>}
        <div className="soc">
          {contact.email && <button className="btn" onClick={copy}>{copied ? "E-mail copiado" : "Copiar e-mail"}</button>}
          {wa && <a className="btn main" href={wa} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>}
          {socials.filter((s) => s.url).map((s) => (
            <a className="btn" key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const toggleTheme = useTheme();
  return (
    <>
      <Header onToggleTheme={toggleTheme} />
      <main id="topo">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Journey />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}. Feito com React e Vite.</footer>
    </>
  );
}
