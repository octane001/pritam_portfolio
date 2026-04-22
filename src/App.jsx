import { useState, useEffect, useRef } from "react";

const PHOTO_URL = "https://drive.google.com/thumbnail?id=1OTuTuoeXY2HCXnUUQMVd9dGZptFUZxlm&sz=w400";

const NAV_LINKS = ["About", "Skills", "Work", "Projects", "Contact"];

const SKILLS = [
  { category: "Video Editing", tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Color Grading", "Sound Design"], icon: "🎬" },
  { category: "Live Streaming", tools: ["OBS Studio", "Multi-Cam Setup", "YouTube Live", "Facebook Live"], icon: "📡" },
  { category: "Photography", tools: ["Event Photography", "Documentary", "Corporate Portraits", "Cinematography"], icon: "📷" },
  { category: "Graphic Design", tools: ["Adobe Photoshop", "Canva", "Social Media Assets", "Print Design"], icon: "🎨" },
  { category: "Administration", tools: ["MS Office Suite", "MY Bharat Portal", "PFMS", "Report Drafting"], icon: "📋" },
  { category: "Languages", tools: ["English — Fluent", "Hindi — Fluent", "Bengali — Proficient"], icon: "🌐" },
];

const EXPERIENCES = [
  {
    role: "Official Media Lead & Cinematographer",
    org: "NSS Regional Directorate, West Bengal & State Govt.",
    period: "2024 – Present",
    color: "#c8a96e",
    bullets: [
      "Spearheaded media documentation for Gangasagar Mela 2026 — one of the world's largest pilgrimages",
      "Directed promotional campaign for West Bengal NIC Camp 2026 from script to publish",
      "Designated sole Official Media Person for NSS Pre-RD Camp 2025",
      "Deployed zero-downtime multi-camera OBS infrastructure for university FDPs (200+ participants)",
      "Administered MY Bharat portal and drafted official government reports & documentation",
    ],
  },
  {
    role: "NSS Volunteer — Active Member",
    org: "The Neotia University NSS Unit",
    period: "2022 – Present",
    color: "#6eb5c8",
    bullets: [
      "Accumulated 120+ documented volunteer hours across NSS Regular & Special Camps",
      "Maintained participant registers, attendance logs, and activity reports",
      "Represented TNU at state-level NSS camps, interfacing with Regional Directorate officers",
    ],
  },
  {
    role: "Founder & Lead Photographer / Video Editor",
    org: "Pritix Photography (Freelance)",
    period: "2021 – Present",
    color: "#c86e8a",
    bullets: [
      "Built and scaled an independent media enterprise serving 15+ clients",
      "Managed full pipeline: briefing → shooting → editing → delivery in 24–48 hrs",
      "Produced 100+ videos — reels, documentaries, government films, corporate interviews",
    ],
  },
];

const PROJECTS = [
  {
    title: "Gangasagar Mela 2026",
    subtitle: "State Official Media Documentation",
    client: "West Bengal State Government",
    date: "January 2026",
    desc: "Led all ground-level media operations at one of the world's largest annual pilgrimages. Delivered official documentation packages and recap videos within a 24-hour window each day.",
    tags: ["Cinematography", "Live Coverage", "Government", "Documentation"],
    accent: "#c8a96e",
  },
  {
    title: "NIC Camp 2026",
    subtitle: "Digital Promotion & Documentation",
    client: "NSS Regional Directorate, West Bengal",
    date: "2026",
    desc: "Architected the complete promotional campaign — scripting, filming, editing, and publishing — while simultaneously maintaining official activity logs and participant records.",
    tags: ["Campaign", "NSS", "Reels", "Editing"],
    accent: "#6eb5c8",
  },
  {
    title: "MY Bharat Initiative",
    subtitle: "Budget Quotes 2026 Digital Campaign",
    client: "MY Bharat Portal, Govt. of India",
    date: "2026",
    desc: "Curated and submitted verified youth content to the national Budget Quotes 2026 campaign, demonstrating active familiarity with government digital platforms.",
    tags: ["Government Portal", "Content", "MY Bharat"],
    accent: "#8ac86e",
  },
  {
    title: "University FDP Series",
    subtitle: "Live Streaming Infrastructure",
    client: "The Neotia University (TNU)",
    date: "2024 – 2025",
    desc: "Engineered multi-camera OBS live stream infrastructure ensuring zero technical downtime across Faculty Development Programme broadcasts attended by 200+ participants.",
    tags: ["OBS Studio", "Live Streaming", "Multi-Cam", "Zero Downtime"],
    accent: "#c86e8a",
  },
];

const STATS = [
  { value: "100+", label: "Videos Produced" },
  { value: "15+", label: "Clients Served" },
  { value: "4+", label: "Years Experience" },
  { value: "120+", label: "NSS Volunteer Hours" },
];

const CERTS = [
  { title: "Certified Adventure Leader", body: "ABVIMAS, Manali — 906th Adventure Camp (Oct–Nov 2025)", note: "Trekking at 10,600 ft · Rock Climbing · Mountain Rescue", badge: "🏔️" },
  { title: "DITA — Computer Diploma", body: "Jubo Computer Training Centre", note: "MS Office · Data Management · Email Drafting", badge: "💻" },
  { title: "NSS Official Media Appointment", body: "NSS Regional Directorate, West Bengal", note: "Pre-RD Camp 2025 · NIC Camp 2026", badge: "🎖️" },
  { title: "Logo Design Winner", body: "The Neotia University (2025)", note: "1st Runner-Up — Photography Exhibition 2k25", badge: "🏆" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTicker(p => p + 1), 3000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  const roles = ["Cinematographer", "Video Editor", "Live Streaming Specialist", "NSS Media Lead", "Content Producer"];
  const currentRole = roles[ticker % roles.length];

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#0a0a0a", color: "#e8e0d0", minHeight: "100vh", overflowX: "hidden" }}>

      {/* FILM GRAIN OVERLAY */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.35,
      }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 2rem",
        background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(200,169,110,0.2)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.4s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px",
      }}>
        <div style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.15em", color: "#c8a96e" }}>
          PRITAM DAS
        </div>
        {/* Desktop nav */}
        <div style={{ display: "flex", gap: "2rem" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: active === l ? "#c8a96e" : "#9a9080",
                fontSize: "0.78rem", letterSpacing: "0.12em", fontFamily: "inherit",
                textTransform: "uppercase", fontWeight: 600,
                borderBottom: active === l ? "1px solid #c8a96e" : "1px solid transparent",
                paddingBottom: "2px", transition: "all 0.2s",
              }}>
              {l}
            </button>
          ))}
        </div>
        <a href="mailto:pritamdas743373@gmail.com" style={{
          padding: "6px 18px", border: "1px solid #c8a96e", color: "#c8a96e",
          fontSize: "0.72rem", letterSpacing: "0.12em", textDecoration: "none",
          textTransform: "uppercase", fontFamily: "inherit", fontWeight: 600,
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.target.style.background = "#c8a96e"; e.target.style.color = "#0a0a0a"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#c8a96e"; }}>
          Hire Me
        </a>
      </nav>

      {/* ── HERO ── */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", padding: "0 2rem" }}>
        {/* Background lines */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{
              position: "absolute", left: 0, right: 0, height: "1px",
              top: `${15 + i * 14}%`, background: "rgba(200,169,110,0.04)",
            }} />
          ))}
          <div style={{
            position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)",
            width: "340px", height: "340px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)",
          }} />
        </div>

        <div style={{ maxWidth: "1100px", margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: "4rem", paddingTop: "80px" }}>
          {/* Text */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "0.72rem", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1.2rem", opacity: 0.8 }}>
              ◈ &nbsp; Portfolio &nbsp; ◈
            </div>
            <h1 style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 700, lineHeight: 1.05, margin: "0 0 0.5rem", letterSpacing: "-0.01em" }}>
              Pritam<br />
              <span style={{ color: "#c8a96e" }}>Das</span>
            </h1>
            <div style={{ height: "2px", width: "60px", background: "#c8a96e", margin: "1.2rem 0" }} />
            <div style={{ fontSize: "1.05rem", color: "#9a9080", letterSpacing: "0.04em", marginBottom: "1rem", minHeight: "1.6rem", transition: "opacity 0.4s" }}>
              {currentRole}
            </div>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "#b8afa0", maxWidth: "480px", marginBottom: "2.5rem" }}>
              Government-level cinematographer, NSS Media Lead, and digital operations specialist with 4+ years delivering
              broadcast-quality content for state government, universities, and 15+ clients across West Bengal.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("Work")} style={{
                padding: "12px 30px", background: "#c8a96e", color: "#0a0a0a",
                border: "none", cursor: "pointer", fontSize: "0.78rem", letterSpacing: "0.12em",
                textTransform: "uppercase", fontWeight: 700, fontFamily: "inherit",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => e.target.style.background = "#e0c080"}
                onMouseLeave={e => e.target.style.background = "#c8a96e"}>
                View My Work
              </button>
              <a href="https://drive.google.com/drive/folders/1OTuTuoeXY2HCXnUUQMVd9dGZptFUZxlm" target="_blank" rel="noreferrer"
                style={{
                  padding: "12px 30px", border: "1px solid rgba(200,169,110,0.5)", color: "#c8a96e",
                  fontSize: "0.78rem", letterSpacing: "0.12em", textDecoration: "none",
                  textTransform: "uppercase", fontWeight: 600, fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.target.style.borderColor = "#c8a96e"; e.target.style.background = "rgba(200,169,110,0.08)"; }}
                onMouseLeave={e => { e.target.style.borderColor = "rgba(200,169,110,0.5)"; e.target.style.background = "transparent"; }}>
                Portfolio Drive ↗
              </a>
            </div>
          </div>

          {/* Photo */}
          <div style={{ flexShrink: 0, position: "relative" }}>
            <div style={{
              width: "300px", height: "360px", position: "relative",
              border: "1px solid rgba(200,169,110,0.25)",
            }}>
              {/* Corner accents */}
              {[{top:0,left:0},{top:0,right:0},{bottom:0,left:0},{bottom:0,right:0}].map((pos, i) => (
                <div key={i} style={{
                  position: "absolute", width: "20px", height: "20px",
                  borderTop: (pos.top === 0) ? "2px solid #c8a96e" : "none",
                  borderBottom: (pos.bottom === 0) ? "2px solid #c8a96e" : "none",
                  borderLeft: (pos.left === 0) ? "2px solid #c8a96e" : "none",
                  borderRight: (pos.right === 0) ? "2px solid #c8a96e" : "none",
                  ...pos,
                }} />
              ))}
              {/* Photo placeholder - cinematic headshot style */}
              <div style={{
                width: "100%", height: "100%",
                background: "linear-gradient(160deg, #1a1510 0%, #0f0d0a 100%)",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                overflow: "hidden",
              }}>
                <div style={{
                  width: "140px", height: "140px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #2a2218, #1a1510)",
                  border: "2px solid rgba(200,169,110,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "4rem", marginBottom: "1rem",
                }}>
                  🎬
                </div>
                <div style={{ fontSize: "0.72rem", letterSpacing: "0.2em", color: "#c8a96e", textTransform: "uppercase" }}>
                  Pritam Das
                </div>
                <div style={{ fontSize: "0.65rem", color: "#6a6058", marginTop: "4px", letterSpacing: "0.1em" }}>
                  Cinematographer
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div style={{
              position: "absolute", bottom: "-18px", right: "-18px",
              background: "#0a0a0a", border: "1px solid rgba(200,169,110,0.4)",
              padding: "10px 16px", fontSize: "0.68rem", letterSpacing: "0.1em",
              color: "#c8a96e", textTransform: "uppercase",
            }}>
              NSS Certified Media Lead
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
          <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#4a4540", textTransform: "uppercase", marginBottom: "8px" }}>Scroll</div>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #c8a96e, transparent)", margin: "0 auto" }} />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div style={{ background: "rgba(200,169,110,0.06)", borderTop: "1px solid rgba(200,169,110,0.12)", borderBottom: "1px solid rgba(200,169,110,0.12)", padding: "2.5rem 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", textAlign: "center" }}>
          {STATS.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.1}>
              <div style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#c8a96e", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "#6a6058", textTransform: "uppercase", marginTop: "6px" }}>{s.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "6rem 2rem", position: "relative" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: "3.5rem" }}>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.8rem" }}>◈ Expertise</div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: 0, lineHeight: 1.1 }}>Technical<br /><span style={{ color: "#c8a96e" }}>Skills</span></h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5px", background: "rgba(200,169,110,0.1)" }}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.category} delay={i * 0.08}>
                <div style={{
                  background: "#0a0a0a", padding: "2rem",
                  transition: "background 0.3s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "#111008"}
                  onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}>
                  <div style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>{s.icon}</div>
                  <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1rem", fontWeight: 700 }}>{s.category}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {s.tools.map(t => (
                      <span key={t} style={{
                        fontSize: "0.68rem", padding: "3px 10px",
                        border: "1px solid rgba(200,169,110,0.2)", color: "#9a9080",
                        letterSpacing: "0.05em",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="work" style={{ padding: "6rem 2rem", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: "3.5rem" }}>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.8rem" }}>◈ Experience</div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: 0 }}>Professional<br /><span style={{ color: "#c8a96e" }}>Journey</span></h2>
            </div>
          </FadeIn>
          <div style={{ position: "relative" }}>
            {/* Timeline line */}
            <div style={{ position: "absolute", left: "11px", top: 0, bottom: 0, width: "1px", background: "rgba(200,169,110,0.15)" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
              {EXPERIENCES.map((exp, i) => (
                <FadeIn key={exp.role} delay={i * 0.12}>
                  <div style={{ display: "flex", gap: "2rem", paddingLeft: "2rem", position: "relative" }}>
                    {/* Dot */}
                    <div style={{
                      position: "absolute", left: 0, top: "6px",
                      width: "22px", height: "22px", borderRadius: "50%",
                      border: `2px solid ${exp.color}`,
                      background: "#0a0a0a",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: exp.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
                        <div>
                          <div style={{ fontSize: "1rem", fontWeight: 700, color: "#e8e0d0", letterSpacing: "0.01em" }}>{exp.role}</div>
                          <div style={{ fontSize: "0.78rem", color: exp.color, letterSpacing: "0.05em", marginTop: "2px" }}>{exp.org}</div>
                        </div>
                        <div style={{ fontSize: "0.68rem", color: "#5a5550", letterSpacing: "0.1em", border: "1px solid rgba(255,255,255,0.06)", padding: "3px 10px", flexShrink: 0 }}>{exp.period}</div>
                      </div>
                      <ul style={{ margin: "0.8rem 0 0", padding: "0 0 0 1.2rem", listStyle: "none" }}>
                        {exp.bullets.map((b, bi) => (
                          <li key={bi} style={{ fontSize: "0.85rem", color: "#8a8078", lineHeight: 1.7, marginBottom: "4px", position: "relative" }}>
                            <span style={{ position: "absolute", left: "-1rem", color: exp.color, fontSize: "0.6rem", top: "0.35em" }}>▸</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "6rem 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: "3.5rem" }}>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.8rem" }}>◈ Work</div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: 0 }}>Key<br /><span style={{ color: "#c8a96e" }}>Projects</span></h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1px", background: "rgba(200,169,110,0.1)" }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <div style={{
                  background: "#0a0a0a", padding: "2.2rem", position: "relative", overflow: "hidden",
                  transition: "background 0.3s",
                  cursor: "default",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#0f0d08"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#0a0a0a"; }}>
                  {/* Accent line */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: p.accent }} />
                  <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#5a5550", textTransform: "uppercase", marginBottom: "1rem" }}>{p.date}</div>
                  <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "#e8e0d0", marginBottom: "0.3rem" }}>{p.title}</div>
                  <div style={{ fontSize: "0.75rem", color: p.accent, letterSpacing: "0.05em", marginBottom: "0.3rem" }}>{p.subtitle}</div>
                  <div style={{ fontSize: "0.68rem", color: "#4a4540", marginBottom: "1rem", letterSpacing: "0.05em" }}>{p.client}</div>
                  <p style={{ fontSize: "0.83rem", color: "#7a7268", lineHeight: 1.75, marginBottom: "1.2rem" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontSize: "0.62rem", padding: "2px 8px", background: `${p.accent}15`, color: p.accent, letterSpacing: "0.08em" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section style={{ padding: "6rem 2rem", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: "3.5rem" }}>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.8rem" }}>◈ Credentials</div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: 0 }}>Certifications &<br /><span style={{ color: "#c8a96e" }}>Recognition</span></h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1px", background: "rgba(200,169,110,0.1)" }}>
            {CERTS.map((c, i) => (
              <FadeIn key={c.title} delay={i * 0.1}>
                <div style={{ background: "#0a0a0a", padding: "2rem", textAlign: "center" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{c.badge}</div>
                  <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#e8e0d0", marginBottom: "0.5rem", lineHeight: 1.4 }}>{c.title}</div>
                  <div style={{ fontSize: "0.7rem", color: "#c8a96e", marginBottom: "0.5rem", letterSpacing: "0.05em" }}>{c.body}</div>
                  <div style={{ fontSize: "0.65rem", color: "#5a5550", lineHeight: 1.6 }}>{c.note}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "6rem 2rem" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <div style={{ fontSize: "0.68rem", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.8rem" }}>◈ Get In Touch</div>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, margin: "0 0 1rem", lineHeight: 1.1 }}>
              Let's Create<br /><span style={{ color: "#c8a96e" }}>Something.</span>
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#7a7268", lineHeight: 1.8, marginBottom: "3rem" }}>
              Available for government media projects, institutional documentation,
              live streaming, and freelance video production across West Bengal and beyond.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
              {[
                { icon: "📧", label: "Email", value: "pritamdas743373@gmail.com", href: "mailto:pritamdas743373@gmail.com" },
                { icon: "📱", label: "Phone", value: "+91 8159955605", href: "tel:+918159955605" },
                { icon: "📍", label: "Location", value: "Diamond Harbour, West Bengal, India", href: null },
                { icon: "🗂️", label: "Portfolio", value: "Google Drive Portfolio", href: "https://drive.google.com/drive/folders/1OTuTuoeXY2HCXnUUQMVd9dGZptFUZxlm" },
              ].map((item) => (
                <div key={item.label} style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  padding: "1rem 1.5rem", border: "1px solid rgba(200,169,110,0.15)",
                  width: "100%", maxWidth: "420px",
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(200,169,110,0.4)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(200,169,110,0.15)"}>
                  <span style={{ fontSize: "1.2rem" }}>{item.icon}</span>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "#5a5550", textTransform: "uppercase", marginBottom: "2px" }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : "_self"} rel="noreferrer"
                        style={{ fontSize: "0.82rem", color: "#c8a96e", textDecoration: "none" }}>{item.value}</a>
                    ) : (
                      <div style={{ fontSize: "0.82rem", color: "#9a9080" }}>{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid rgba(200,169,110,0.12)",
        padding: "2rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: "1rem",
      }}>
        <div style={{ fontSize: "0.68rem", letterSpacing: "0.15em", color: "#3a3530", textTransform: "uppercase" }}>
          © 2026 Pritam Das. All rights reserved.
        </div>
        <div style={{ fontSize: "0.68rem", letterSpacing: "0.1em", color: "#3a3530" }}>
          Diamond Harbour, West Bengal, India
        </div>
      </footer>
    </div>
  );
}
