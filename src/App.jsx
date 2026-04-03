import { useState, useEffect, useRef, createContext, useContext } from "react";

/* ── THEME CONTEXT ───────────────────────────────────────────────── */
const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "dark"; // Changed from "light" to "dark"
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/* ── FONTS & GLOBAL ─────────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Mono:wght@300;400;500&family=Syne:wght@400;600;700;800&display=swap');
    @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');

    :root {
      --ink: #0D0D0D;
      --paper: #F5F0E8;
      --cream: #EDE8DC;
      --accent: #C8402A;
      --gold: #C9A84C;
      --muted: #7A7268;
      --border: rgba(13,13,13,0.12);
    }

    [data-theme="dark"] {
      --ink: #F5F0E8;
      --paper: #0D0D0D;
      --cream: #1A1A1A;
      --accent: #E85D4C;
      --gold: #D4B85C;
      --muted: #A8A098;
      --border: rgba(245,240,232,0.12);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: 80px;
    }

    body {
      background: var(--paper);
      color: var(--ink);
      font-family: 'Syne', sans-serif;
      overflow-x: hidden;
      cursor: none;
      transition: background-color 0.3s ease, color 0.3s ease;
    }

    @media (max-width: 768px) {
      body {
        cursor: auto;
      }
      .cursor-dot, .cursor-ring {
        display: none !important;
      }
    }

    ::selection {
      background: var(--accent);
      color: var(--paper);
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--cream); }
    ::-webkit-scrollbar-thumb { background: var(--ink); }

    @keyframes marquee {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes lineGrow {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-12px); }
    }

    @keyframes grain {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-2%, -3%); }
      30% { transform: translate(3%, -1%); }
      50% { transform: translate(-1%, 2%); }
      70% { transform: translate(2%, 1%); }
      90% { transform: translate(-3%, 2%); }
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `}</style>
);

/* ── DATA ─────────────────────────────────────────────────────────── */
const PROJECTS = [
  { name: "Cake Bricks", year: "2024", desc: "Secure role-based cake ordering platform with JWT auth, admin panel, cart system & order management.", gh: "https://github.com/priyaborad-0609/Cake-Bricks", tech: ["MERN", "JWT", "Tailwind"], num: "01" },
  { name: "Library Management", year: "2024", desc: "Web-based LMS with Admin/User roles, CRUD operations, authentication & analytics dashboard.", gh: "https://github.com/priyaborad-0609/Library_Management_System", tech: ["React", "Node.js", "MongoDB"], num: "02" },
  { name: "Movie Manager", year: "2024", desc: "Full-stack app to add, edit, delete, search movies with image upload & advanced filtering.", gh: "https://github.com/priyaborad-0609/Node.js/tree/main/Movie%20Management%20System", tech: ["React", "Express", "Multer"], num: "03" },
  { name: "Mini Twitter", year: "2024", desc: "Create, edit, delete tweets with clean UI, real-time updates using React & Node.js.", gh: "https://github.com/priyaborad-0609/Node.js/tree/main/Twitter", tech: ["React", "Node.js", "MongoDB"], num: "04" },
  { name: "Weather App", year: "2024", desc: "Modern animated weather app with glassmorphism UI showing real-time weather data via API.", gh: "https://github.com/priyaborad-0609/JS-Projects/tree/main/Day%206%20-%20Weather%20App%20API", tech: ["JavaScript", "OpenWeather API", "CSS"], num: "05" },
];

const TOOLS = [
  { name: "React", icon: "fab fa-react" }, { name: "Node.js", icon: "fab fa-node-js" },
  { name: "JavaScript", icon: "fab fa-js" }, { name: "MongoDB", icon: "fas fa-database" },
  { name: "Express", icon: "fas fa-server" }, { name: "HTML5", icon: "fab fa-html5" },
  { name: "CSS3", icon: "fab fa-css3-alt" }, { name: "Tailwind", icon: "fas fa-wind" },
  { name: "Git", icon: "fab fa-git-alt" }, { name: "GitHub", icon: "fab fa-github" },
  { name: "VS Code", icon: "fas fa-code" }, { name: "Postman", icon: "fas fa-paper-plane" },
];

const EDUCATION = [
  { year: "2024–Present", title: "Bachelor of Computer Application", institution: "Vidhyadeep University", status: "Ongoing" },
  { year: "2024", title: "Higher Secondary Education", institution: "Gajera Vidhya Bhavan", status: "Complete" },
  { year: "2024", title: "Master in FullStack Development", institution: "Red & White Skill Education", status: "Complete" },
];

const SOFT_SKILLS = ["Problem Solving", "Quick Learner", "Teamwork", "Adaptability", "Time Management", "Communication", "Creativity", "Critical Thinking"];

/* ── CUSTOM CURSOR ───────────────────────────────────────────────── */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);

    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (dot.current) { dot.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`; }
      if (ring.current) { ring.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`; }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    const over = (e) => {
      if (e.target.closest('a, button, [role="button"]')) {
        ring.current?.classList.add('cursor-hover');
      }
    };
    const out = () => ring.current?.classList.remove('cursor-hover');
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf.current);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return (
    <>
      <style>{`
        .cursor-dot { position: fixed; width: 8px; height: 8px; background: var(--accent); border-radius: 50%; pointer-events: none; z-index: 99999; will-change: transform; }
        .cursor-ring { position: fixed; width: 40px; height: 40px; border: 1.5px solid var(--ink); border-radius: 50%; pointer-events: none; z-index: 99998; will-change: transform; transition: all 0.2s; }
        .cursor-ring.cursor-hover { width: 60px; height: 60px; border-color: var(--accent); margin-left: -10px; margin-top: -10px; }
      `}</style>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}

/* ── NOISE OVERLAY ───────────────────────────────────────────────── */
function Noise() {
  return (
    <>
      <style>{`
        .noise { position: fixed; inset: 0; z-index: 9997; pointer-events: none; opacity: 0.025; animation: grain 0.5s steps(1) infinite; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); background-size: 200px 200px; }
      `}</style>
      <div className="noise" />
    </>
  );
}

/* ── SPLASH ──────────────────────────────────────────────────────── */
function Splash({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 100);
    const t2 = setTimeout(() => setPhase(2), 900);

    let i = 0;
    const word = "Hello.";
    const t3 = setTimeout(() => {
      const iv = setInterval(() => {
        if (i <= word.length) { setTyped(word.slice(0, i)); i++; }
        else { clearInterval(iv); setTimeout(() => { setPhase(3); setTimeout(onDone, 700); }, 600); }
      }, 100);
      return () => clearInterval(iv);
    }, 1100);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 99999,
      background: "var(--ink)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", gap: "1.5rem",
      transition: "opacity 0.6s ease, transform 0.6s ease",
      opacity: phase === 3 ? 0 : 1,
      transform: phase === 3 ? "scale(1.03)" : "scale(1)",
      pointerEvents: phase === 3 ? "none" : "auto",
    }}>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(3.5rem, 12vw, 8rem)",
        fontWeight: 900, fontStyle: "italic",
        color: "var(--paper)",
        opacity: phase >= 2 ? 1 : 0,
        transform: phase >= 2 ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.7s cubic-bezier(0.16,1,0.3,1)",
        letterSpacing: "-2px",
        minWidth: "12ch", textAlign: "center",
      }}>
        {typed}
        {phase < 3 && (
          <span style={{ display: "inline-block", width: "4px", height: "0.85em", background: "var(--accent)", marginLeft: "4px", verticalAlign: "middle", animation: "blink 0.7s step-end infinite" }} />
        )}
      </div>
      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "clamp(0.65rem, 3vw, 0.75rem)",
        color: "var(--muted)",
        letterSpacing: "4px",
        textTransform: "uppercase",
        opacity: phase >= 2 ? 1 : 0,
        transition: "opacity 0.5s ease 0.3s",
      }}>
        Full Stack Developer
      </div>
      <div style={{
        position: "absolute", bottom: "3rem",
        width: "40px", height: "2px", background: "var(--accent)",
        opacity: phase >= 1 ? 1 : 0,
        animation: phase >= 1 ? "lineGrow 0.8s ease forwards" : "none",
        transformOrigin: "left",
      }} />
    </div>
  );
}

/* ── NAVBAR ──────────────────────────────────────────────────────── */
function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "1rem clamp(1rem, 5vw, 3rem)",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      background: scrolled ? "rgba(var(--paper-rgb), 0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      transition: "all 0.4s ease",
    }}>
      <button onClick={() => go("home")} style={{
        background: "none", border: "none", cursor: "none",
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(1rem, 4vw, 1.1rem)",
        fontWeight: 700, fontStyle: "italic",
        color: "var(--ink)", letterSpacing: "-0.5px",
      }}>
        Priya Borad
      </button>

      <div style={{ display: "flex", gap: "clamp(1rem, 4vw, 2.5rem)", alignItems: "center" }}>
        {navItems.map(item => (
          <button key={item} onClick={() => go(item.toLowerCase())} style={{
            background: "none", border: "none", cursor: "none",
            fontFamily: "'DM Mono', monospace",
            fontSize: "clamp(0.6rem, 2vw, 0.7rem)",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: active === item ? "var(--accent)" : "var(--muted)",
            transition: "color 0.3s",
            position: "relative", padding: "0.3rem 0",
          }}>
            {item}
            {active === item && (
              <span style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "var(--accent)" }} />
            )}
          </button>
        ))}
        
        <button onClick={toggleTheme} style={{
          background: "none", border: "none", cursor: "none",
          color: "var(--ink)", fontSize: "1.1rem",
          display: "flex", alignItems: "center", gap: "0.5rem",
          padding: "0.3rem",
          transition: "transform 0.3s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "rotate(180deg)"}
        onMouseLeave={e => e.currentTarget.style.transform = "rotate(0deg)"}>
          <i className={theme === "light" ? "fas fa-moon" : "fas fa-sun"} />
        </button>
      </div>
    </nav>
  );
}

/* ── MARQUEE TICKER ──────────────────────────────────────────────── */
function Ticker() {
  const items = ["MERN Stack", "Full Stack Dev", "React", "Node.js", "MongoDB", "Open to Work", "Surat, India", "BCA Student"];
  const repeated = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "0.8rem 0", background: "var(--ink)" }}>
      <div style={{ display: "flex", gap: "3rem", animation: "marquee 20s linear infinite", width: "max-content" }}>
        {repeated.map((item, i) => (
          <span key={i} style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.7rem)", letterSpacing: "3px", textTransform: "uppercase", color: "var(--paper)", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "1.5rem" }}>
            {item}
            <span style={{ color: "var(--accent)", fontSize: "1rem" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── HERO ────────────────────────────────────────────────────────── */
function Hero() {
  const [mounted, setMounted] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const roles = ["Full Stack Developer", "MERN Specialist", "UI Enthusiast", "Problem Solver"];

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    const iv = setInterval(() => setRoleIdx(i => (i + 1) % roles.length), 3000);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Priya-Borad-Resume.pdf';
    link.download = 'Priya-Borad-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" style={{ 
      minHeight: "100vh", 
      position: "relative", 
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--paper)",
    }}>
      
      <div style={{ 
        maxWidth: 900, 
        margin: "0 auto", 
        padding: "0 clamp(1.5rem, 5vw, 3rem)", 
        width: "100%",
        textAlign: "center",
      }}>
        
        {/* Small greeting */}
        <div style={{
          marginBottom: "1.5rem",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s ease 0.2s",
        }}>
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "clamp(0.7rem, 2vw, 0.8rem)",
            letterSpacing: "3px",
            color: "var(--accent)",
            textTransform: "uppercase",
          }}>Hi, I'm Priya</span>
        </div>

        {/* Main heading */}
        <div style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.7s ease 0.3s",
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            fontWeight: 900,
            lineHeight: 1.2,
            letterSpacing: "-2px",
            marginBottom: "1rem",
            color: "var(--ink)",
          }}>
            Full Stack
            <br />
            <span style={{ color: "var(--accent)" }}>Developer</span>
          </h1>
        </div>

        {/* Animated role */}
        <div style={{
          marginBottom: "1.5rem",
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.6s ease 0.5s",
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.8rem",
            flexWrap: "wrap",
          }}>
            <span style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
              color: "var(--muted)",
            }}>Specializing in</span>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "clamp(0.9rem, 2vw, 1rem)",
              fontWeight: 500,
              color: "var(--ink)",
              background: "var(--cream)",
              padding: "0.3rem 1rem",
              borderRadius: "2px",
            }}>
              {roles[roleIdx]}
            </span>
          </div>
        </div>

        {/* Description */}
        <div style={{
          maxWidth: "600px",
          margin: "0 auto 2.5rem auto",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s ease 0.6s",
        }}>
          <p style={{
            color: "var(--muted)",
            fontSize: "clamp(0.9rem, 2vw, 1rem)",
            lineHeight: 1.7,
            fontFamily: "'Syne', sans-serif",
          }}>
            I build scalable web applications with modern technologies.
            Clean code, great design, and user-first approach.
          </p>
        </div>

        {/* Buttons */}
        <div style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "3rem",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s ease 0.7s",
        }}>
          <button onClick={handleDownloadResume} style={{
            display: "inline-block",
            background: "var(--ink)",
            color: "var(--paper)",
            padding: "0.8rem 2rem",
            fontSize: "clamp(0.7rem, 2vw, 0.75rem)",
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "2px",
            textTransform: "uppercase",
            transition: "all 0.3s",
            border: "1px solid var(--ink)",
            cursor: "none",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.borderColor = "var(--accent)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--ink)"; e.currentTarget.style.borderColor = "var(--ink)"; }}>
            ↓ Download Resume
          </button>
          
          <a href="#projects" style={{
            display: "inline-block",
            background: "transparent",
            color: "var(--ink)",
            padding: "0.8rem 2rem",
            fontSize: "clamp(0.7rem, 2vw, 0.75rem)",
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "2px",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "all 0.3s",
            border: "1px solid var(--ink)",
            cursor: "none",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--ink)"; e.currentTarget.style.color = "var(--paper)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--ink)"; }}>
            View Work
          </a>
        </div>

        {/* Social links */}
        <div style={{
          display: "flex",
          gap: "1.5rem",
          justifyContent: "center",
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.6s ease 0.8s",
        }}>
          <a href="https://github.com/priyaborad-0609" target="_blank" rel="noreferrer" style={{
            color: "var(--muted)",
            fontSize: "1.2rem",
            transition: "color 0.3s",
            textDecoration: "none",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
            <i className="fab fa-github" />
          </a>
          <a href="https://www.linkedin.com/in/priya-borad-a22326351/" target="_blank" rel="noreferrer" style={{
            color: "var(--muted)",
            fontSize: "1.2rem",
            transition: "color 0.3s",
            textDecoration: "none",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
            <i className="fab fa-linkedin-in" />
          </a>
          <a href="mailto:priyaborad6905@gmail.com" style={{
            color: "var(--muted)",
            fontSize: "1.2rem",
            transition: "color 0.3s",
            textDecoration: "none",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
            <i className="far fa-envelope" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.5rem",
        opacity: mounted ? 1 : 0,
        transition: "opacity 1s ease 1s",
      }}>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.6rem",
          letterSpacing: "2px",
          color: "var(--muted)",
          textTransform: "uppercase"
        }}>Scroll</span>
        <div style={{
          width: "1px",
          height: "30px",
          background: "var(--muted)",
        }} />
      </div>
    </section>
  );
}

/* ── ABOUT ───────────────────────────────────────────────────────── */
function About() {
  const [ref, vis] = useInView(0.15);
  return (
    <section id="about" style={{ padding: "6rem clamp(1rem, 5vw, 3rem)", position: "relative", background: "var(--cream)" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "4px", color: "var(--muted)", textTransform: "uppercase" }}>02 — About</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(2rem, 6vw, 6rem)", alignItems: "start" }}>

          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateX(0)" : "translateX(-30px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 900, fontStyle: "italic",
              color: "var(--ink)", lineHeight: 1.1,
              letterSpacing: "-2px", marginBottom: "2rem",
            }}>
              About<br />Me
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "clamp(0.9rem, 2vw, 1rem)", marginBottom: "1.5rem" }}>
              I'm a passionate Full Stack Developer building meaningful digital products with the MERN stack.
              I believe great software lives at the intersection of clean code and thoughtful design.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "clamp(0.85rem, 2vw, 0.9rem)" }}>
              Currently pursuing my BCA at Vidhyadeep University while shipping real projects. I write code
              that's readable, scalable, and delightful to maintain.
            </p>

            <div style={{ display: "flex", gap: "2rem", marginTop: "3rem" }}>
              <a href="mailto:priyaborad6905@gmail.com" style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.65rem, 2vw, 0.7rem)", letterSpacing: "2px", color: "var(--accent)", textDecoration: "none", textTransform: "uppercase", borderBottom: "1px solid var(--accent)", paddingBottom: "2px" }}>
                Email Me →
              </a>
              <a href="https://www.linkedin.com/in/priya-borad-a22326351/" target="_blank" rel="noreferrer" style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.65rem, 2vw, 0.7rem)", letterSpacing: "2px", color: "var(--muted)", textDecoration: "none", textTransform: "uppercase", borderBottom: "1px solid var(--border)", paddingBottom: "2px" }}>
                LinkedIn →
              </a>
            </div>
          </div>

          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateX(0)" : "translateX(30px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s" }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "3px", color: "var(--muted)", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              — Stack & Tools
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))", gap: "1px", border: "1px solid var(--border)" }}>
              {TOOLS.map((tool, i) => (
                <div key={tool.name} style={{
                  padding: "1.5rem 0.5rem", textAlign: "center",
                  border: "1px solid var(--border)",
                  transition: "all 0.3s",
                  cursor: "default",
                  animation: vis ? `fadeUp 0.4s ease ${i * 0.05}s forwards` : "none",
                  opacity: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "var(--paper)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "inherit"; }}>
                  <i className={tool.icon} style={{ fontSize: "clamp(1.2rem, 3vw, 1.4rem)", marginBottom: "0.5rem", display: "block" }} />
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.5rem, 1.5vw, 0.6rem)", letterSpacing: "1px" }}>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── PROJECTS ────────────────────────────────────────────────────── */
function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" style={{ padding: "6rem clamp(1rem, 5vw, 3rem)", background: "var(--paper)" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "4px", color: "var(--muted)", textTransform: "uppercase" }}>03 — Projects</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 900, fontStyle: "italic", color: "var(--ink)", letterSpacing: "-1px" }}>
            Featured Work
          </h2>
        </div>

        <div>
          {PROJECTS.map((p, i) => (
            <div
              key={p.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr auto",
                alignItems: "center",
                gap: "clamp(1rem, 2vw, 2rem)",
                padding: "1.5rem 0",
                borderBottom: "1px solid var(--border)",
                transition: "all 0.3s",
                cursor: "pointer",
                background: hovered === i ? "var(--cream)" : "transparent",
                marginLeft: hovered === i ? "-1rem" : "0",
                marginRight: hovered === i ? "-1rem" : "0",
                paddingLeft: hovered === i ? "1rem" : "0",
                paddingRight: hovered === i ? "1rem" : "0",
              }}
            >
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.7rem)", color: "var(--muted)", letterSpacing: "2px" }}>{p.num}</span>

              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(1.2rem, 3vw, 2.2rem)",
                    fontWeight: 700, fontStyle: "italic",
                    color: hovered === i ? "var(--accent)" : "var(--ink)",
                    letterSpacing: "-0.5px",
                    transition: "color 0.3s",
                  }}>
                    {p.name}
                  </h3>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 1.5vw, 0.65rem)", color: "var(--muted)", letterSpacing: "2px" }}>{p.year}</span>
                </div>
                <p style={{ color: "var(--muted)", fontSize: "clamp(0.8rem, 2vw, 0.85rem)", lineHeight: 1.6, maxWidth: "600px" }}>{p.desc}</p>
                <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.8rem", flexWrap: "wrap" }}>
                  {p.tech.map(t => (
                    <span key={t} style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.5rem, 1.5vw, 0.6rem)", letterSpacing: "1px", color: "var(--muted)", padding: "0.25rem 0.7rem", border: "1px solid var(--border)", textTransform: "uppercase" }}>{t}</span>
                  ))}
                </div>
              </div>

              <a href={p.gh} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: "clamp(40px, 6vw, 50px)", height: "clamp(40px, 6vw, 50px)",
                border: "1px solid var(--ink)",
                color: "var(--ink)", textDecoration: "none", fontSize: "clamp(1rem, 2vw, 1.2rem)",
                transition: "all 0.3s", flexShrink: 0,
                background: hovered === i ? "var(--ink)" : "transparent",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = hovered === i ? "var(--ink)" : "transparent"; e.currentTarget.style.borderColor = "var(--ink)"; e.currentTarget.style.color = hovered === i ? "white" : "var(--ink)"; }}>
                ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── SKILLS ──────────────────────────────────────────────────────── */
function Skills() {
  const [ref, vis] = useInView(0.15);

  return (
    <section id="skills" style={{ padding: "6rem clamp(1rem, 5vw, 3rem)", background: "var(--cream)" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "4px", color: "var(--muted)", textTransform: "uppercase" }}>04 — Skills</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 900, fontStyle: "italic", color: "var(--ink)", letterSpacing: "-1px" }}>
            Beyond the Code
          </h2>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(2rem, 4vw, 4rem)" }}>

          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)", transition: "all 0.7s ease" }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "3px", color: "var(--muted)", textTransform: "uppercase", marginBottom: "2rem" }}>
              — Soft Skills
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
              {SOFT_SKILLS.map((s, i) => (
                <div key={s} style={{
                  padding: "0.6rem 1.3rem",
                  border: "1px solid var(--border)",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(0.8rem, 2vw, 0.85rem)", color: "var(--ink)",
                  transition: "all 0.3s",
                  animation: vis ? `fadeUp 0.4s ease ${i * 0.06}s forwards` : "none",
                  opacity: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--ink)"; e.currentTarget.style.color = "var(--paper)"; e.currentTarget.style.borderColor = "var(--ink)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--ink)"; e.currentTarget.style.borderColor = "var(--border)"; }}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)", transition: "all 0.7s ease 0.15s" }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "3px", color: "var(--muted)", textTransform: "uppercase", marginBottom: "2rem" }}>
              — Education
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {EDUCATION.map((edu, i) => (
                <div key={i} style={{
                  padding: "1.5rem 0",
                  borderBottom: i < EDUCATION.length - 1 ? "1px solid var(--border)" : "none",
                  display: "grid",
                  gridTemplateColumns: "auto 1fr auto",
                  gap: "clamp(1rem, 2vw, 1.5rem)",
                  alignItems: "start",
                  animation: vis ? `fadeUp 0.5s ease ${i * 0.1}s forwards` : "none",
                  opacity: 0,
                }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 1.5vw, 0.65rem)", letterSpacing: "1px", color: "var(--muted)", paddingTop: "3px" }}>{edu.year}</span>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--ink)", marginBottom: "0.3rem", fontSize: "clamp(0.9rem, 2vw, 0.95rem)" }}>{edu.title}</div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.65rem, 1.5vw, 0.7rem)", color: "var(--muted)" }}>{edu.institution}</div>
                  </div>
                  <span style={{
                    fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.5rem, 1.5vw, 0.6rem)",
                    letterSpacing: "1px", textTransform: "uppercase",
                    padding: "0.3rem 0.7rem",
                    background: edu.status === "Ongoing" ? "var(--accent)" : "var(--ink)",
                    color: "var(--paper)",
                    whiteSpace: "nowrap",
                  }}>{edu.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CONTACT ─────────────────────────────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);
  const { theme } = useTheme();

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width: "100%", 
    padding: "12px 16px",
    background: theme === "light" ? "#ffffff" : "#1a1a1a",
    border: `2px solid ${focused ? "var(--accent)" : (theme === "light" ? "#ddd" : "#333")}`,
    borderRadius: "8px",
    color: theme === "light" ? "#000000" : "#ffffff",
    fontSize: "1rem", 
    outline: "none",
    fontFamily: "'Syne', sans-serif",
    transition: "all 0.3s",
    resize: "vertical",
    boxSizing: "border-box",
  };

  return (
    <section id="contact" style={{ 
      padding: "80px 20px", 
      background: theme === "light" ? "#f5f0e8" : "#0D0D0D", 
      position: "relative" 
    }}>
      
      <div style={{ 
        maxWidth: "1200px", 
        margin: "0 auto", 
        position: "relative", 
        zIndex: 2 
      }}>

        <div style={{ 
          textAlign: "center", 
          marginBottom: "60px" 
        }}>
          <span style={{ 
            fontFamily: "'DM Mono', monospace", 
            fontSize: "14px", 
            letterSpacing: "4px", 
            color: "var(--accent)", 
            textTransform: "uppercase" 
          }}>05 — Contact</span>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: "clamp(32px, 5vw, 48px)", 
            fontWeight: 900, 
            fontStyle: "italic", 
            color: theme === "light" ? "#000" : "#fff", 
            marginTop: "16px",
            letterSpacing: "-1px"
          }}>
            Get In Touch
          </h2>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "50px", 
          alignItems: "start" 
        }}>

          {/* Left Side - Contact Info */}
          <div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "28px",
              fontWeight: 700,
              color: theme === "light" ? "#000" : "#fff",
              marginBottom: "20px",
            }}>
              Let's Work Together
            </h3>
            
            <p style={{ 
              color: theme === "light" ? "#555" : "#aaa", 
              lineHeight: 1.8, 
              marginBottom: "40px", 
              fontSize: "16px" 
            }}>
              Have a project in mind? Looking to hire a developer? 
              I'd love to hear from you. Let's create something amazing together.
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "40px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ 
                  width: "40px", 
                  height: "40px", 
                  background: "var(--accent)", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center" 
                }}>
                  <i className="far fa-envelope" style={{ color: "#fff", fontSize: "18px" }} />
                </div>
                <div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "var(--accent)", marginBottom: "4px" }}>EMAIL</div>
                  <a href="mailto:priyaborad6905@gmail.com" style={{ 
                    color: theme === "light" ? "#000" : "#fff", 
                    textDecoration: "none",
                    fontSize: "14px"
                  }}>
                    priyaborad6905@gmail.com
                  </a>
                </div>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ 
                  width: "40px", 
                  height: "40px", 
                  background: "var(--accent)", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center" 
                }}>
                  <i className="fas fa-map-marker-alt" style={{ color: "#fff", fontSize: "18px" }} />
                </div>
                <div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "var(--accent)", marginBottom: "4px" }}>LOCATION</div>
                  <span style={{ color: theme === "light" ? "#555" : "#aaa", fontSize: "14px" }}>Surat, Gujarat, India</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "20px" }}>
              <a href="https://github.com/priyaborad-0609" target="_blank" rel="noreferrer" style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: theme === "light" ? "#000" : "#fff",
                color: theme === "light" ? "#fff" : "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                transition: "all 0.3s",
                fontSize: "20px",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = theme === "light" ? "#000" : "#fff"; e.currentTarget.style.color = theme === "light" ? "#fff" : "#000"; }}>
                <i className="fab fa-github" />
              </a>
              <a href="https://www.linkedin.com/in/priya-borad-a22326351/" target="_blank" rel="noreferrer" style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: theme === "light" ? "#000" : "#fff",
                color: theme === "light" ? "#fff" : "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                transition: "all 0.3s",
                fontSize: "20px",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = theme === "light" ? "#000" : "#fff"; e.currentTarget.style.color = theme === "light" ? "#fff" : "#000"; }}>
                <i className="fab fa-linkedin-in" />
              </a>
            </div>
          </div>

          {/* Right Side - Form */}
          <div>
            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                  <label style={{ 
                    fontFamily: "'DM Mono', monospace", 
                    fontSize: "12px", 
                    letterSpacing: "2px", 
                    color: "var(--accent)", 
                    display: "block", 
                    marginBottom: "8px" 
                  }}>
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle}
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label style={{ 
                    fontFamily: "'DM Mono', monospace", 
                    fontSize: "12px", 
                    letterSpacing: "2px", 
                    color: "var(--accent)", 
                    display: "block", 
                    marginBottom: "8px" 
                  }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label style={{ 
                    fontFamily: "'DM Mono', monospace", 
                    fontSize: "12px", 
                    letterSpacing: "2px", 
                    color: "var(--accent)", 
                    display: "block", 
                    marginBottom: "8px" 
                  }}>
                    YOUR MESSAGE
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle}
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button type="submit" style={{
                  padding: "14px 32px",
                  background: sent ? "var(--gold)" : "var(--accent)",
                  border: "none", 
                  color: "#fff",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "14px", 
                  letterSpacing: "2px",
                  textTransform: "uppercase", 
                  cursor: "pointer",
                  transition: "all 0.3s",
                  borderRadius: "8px",
                  fontWeight: 500,
                }}
                onMouseEnter={e => { 
                  if (!sent) {
                    e.currentTarget.style.background = "#000"; 
                  } 
                }}
                onMouseLeave={e => { 
                  e.currentTarget.style.background = sent ? "var(--gold)" : "var(--accent)"; 
                }}>
                  {sent ? "✓ Message Sent!" : "Send Message →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER ──────────────────────────────────────────────────────── */
function Footer() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <footer style={{
      background: theme === "light" ? "#f5f0e8" : "#0D0D0D",
      borderTop: `1px solid ${theme === "light" ? "rgba(0,0,0,0.1)" : "rgba(245,240,232,0.08)"}`,
      padding: "2rem clamp(1rem, 5vw, 3rem)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: "1rem",
    }}>
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "clamp(0.6rem, 2vw, 0.65rem)", letterSpacing: "2px", color: "var(--muted)" }}>
        © 2025 Priya Borad
      </span>
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(0.8rem, 2vw, 0.9rem)", fontStyle: "italic", color: theme === "light" ? "rgba(0,0,0,0.3)" : "rgba(245,240,232,0.3)" }}>
        Built with intent.
      </span>
      <button onClick={toggleTheme} style={{
        background: "none", border: "none", cursor: "none",
        color: "var(--muted)", fontSize: "0.8rem",
        fontFamily: "'DM Mono', monospace",
        display: "flex", alignItems: "center", gap: "0.5rem",
        transition: "color 0.3s",
      }}
      onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
      onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
        <i className={theme === "light" ? "fas fa-moon" : "fas fa-sun"} />
        <span>{theme === "light" ? "Dark" : "Light"} Mode</span>
      </button>
    </footer>
  );
}

/* ── INTERSECTION HOOK ───────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ── APP ─────────────────────────────────────────────────────────── */
export default function App() {
  const [splash, setSplash] = useState(true);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const secs = ["home", "about", "projects", "skills", "contact"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1));
      });
    }, { threshold: 0.4 });
    secs.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <ThemeProvider>
      <GlobalStyle />
      <Noise />
      <Cursor />
      {splash && <Splash onDone={() => setSplash(false)} />}
      <Navbar active={active} />
      <Hero />
      <Ticker />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </ThemeProvider>
  );
}