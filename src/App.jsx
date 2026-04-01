import { useState, useEffect, useRef } from "react";

/* ── DATA ─────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    name: "Cake Bricks",
    desc: "Secure role-based cake ordering platform with JWT auth, admin panel, cart system & order management.",
    gh: "https://github.com/priyaborad-0609/Cake-Bricks",
    emoji: "🎂",
    tech: ["MERN", "JWT", "Tailwind"],
    color: "#FF6B6B"
  },
  {
    name: "Library Management System",
    desc: "Web-based LMS with Admin/User roles, CRUD operations, authentication & analytics dashboard.",
    gh: "https://github.com/priyaborad-0609/Library_Management_System",
    emoji: "📚",
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    color: "#4ECDC4"
  },
  {
    name: "Movie Management System",
    desc: "Full-stack app to add, edit, delete, search movies with image upload & advanced filtering.",
    gh: "https://github.com/priyaborad-0609/Node.js/tree/main/Movie%20Management%20System",
    emoji: "🎬",
    tech: ["React", "Express", "MongoDB", "Multer"],
    color: "#FFE66D"
  },
  {
    name: "Mini Twitter",
    desc: "Create, edit, delete tweets with clean UI, real-time updates using React & Node.js.",
    gh: "https://github.com/priyaborad-0609/Node.js/tree/main/Twitter",
    emoji: "🐦",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    color: "#1DA1F2"
  },
  {
    name: "Weather App",
    desc: "Modern animated weather app with glassmorphism UI showing real-time weather data.",
    gh: "https://github.com/priyaborad-0609/JS-Projects/tree/main/Day%206%20-%20Weather%20App%20API",
    emoji: "🌤️",
    tech: ["JavaScript", "OpenWeather API", "CSS"],
    color: "#00D2FF"
  },
];

// Tools I Use (with Real Icons)
const TOOLS = [
  { name: "React", icon: "fab fa-react", color: "#61DAFB" },
  { name: "Node.js", icon: "fab fa-node-js", color: "#68A063" },
  { name: "JavaScript", icon: "fab fa-js", color: "#F7DF1E" },
  { name: "MongoDB", icon: "fas fa-database", color: "#47A248" },
  { name: "Express", icon: "fas fa-server", color: "#FFFFFF" },
  { name: "HTML5", icon: "fab fa-html5", color: "#E34F26" },
  { name: "CSS3", icon: "fab fa-css3-alt", color: "#1572B6" },
  { name: "Tailwind", icon: "fas fa-wind", color: "#38B2AC" },
  { name: "Git", icon: "fab fa-git-alt", color: "#F05032" },
  { name: "GitHub", icon: "fab fa-github", color: "#FFFFFF" },
  { name: "VS Code", icon: "fas fa-code", color: "#007ACC" },
  { name: "Postman", icon: "fas fa-paper-plane", color: "#FF6C37" },
];

const SOFT_SKILLS = ["Problem Solving", "Quick Learner", "Teamwork", "Adaptability", "Time Management", "Communication", "Creativity", "Critical Thinking"];

const EDUCATION = [
  {
    year: "2024 - Present",
    title: "Bachelor of Computer Application (BCA)",
    institution: "Vidhyadeep University",
    icon: "🎓",
    status: "In Progress"
  },
  {
    year: "2024",
    title: "Higher Secondary Education",
    institution: "Gajera Vidhya Bhavan",
    icon: "📖",
    status: "Completed ✓"
  },
  {
    year: "2024",
    title: "Master in FullStack Development",
    institution: "Red and White Skill Education",
    icon: "🚀",
    status: "Completed ✓"
  }
];

/* ── HOOKS ─────────────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ── NEW ANIMATED BACKGROUND (Smooth Gradient Flow) ─────────────────────────── */
function AnimatedBackground({ theme }) {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 0,
      overflow: "hidden",
    }}>
      {/* Main Gradient Background */}
      <div style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background: theme === 'dark' 
          ? "linear-gradient(125deg, #0A0C10 0%, #14161C 50%, #0F0F1A 100%)"
          : "linear-gradient(125deg, #F5F7FA 0%, #FFFFFF 50%, #F8F9FF 100%)",
      }} />
      
      {/* Animated Gradient Orbs */}
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        top: "10%",
        left: "-10%",
        background: theme === 'dark' 
          ? "radial-gradient(circle, rgba(139,92,246,0.2) 0%, rgba(139,92,246,0) 70%)"
          : "radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(139,92,246,0) 70%)",
        borderRadius: "50%",
        animation: "moveOrb1 25s ease-in-out infinite",
      }} />
      
      <div style={{
        position: "absolute",
        width: "600px",
        height: "600px",
        bottom: "-20%",
        right: "-15%",
        background: theme === 'dark' 
          ? "radial-gradient(circle, rgba(236,72,153,0.15) 0%, rgba(236,72,153,0) 70%)"
          : "radial-gradient(circle, rgba(236,72,153,0.08) 0%, rgba(236,72,153,0) 70%)",
        borderRadius: "50%",
        animation: "moveOrb2 30s ease-in-out infinite",
      }} />
      
      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: theme === 'dark' 
          ? "radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(59,130,246,0) 70%)"
          : "radial-gradient(circle, rgba(59,130,246,0.05) 0%, rgba(59,130,246,0) 70%)",
        borderRadius: "50%",
        animation: "moveOrb3 20s ease-in-out infinite",
      }} />
      
      <style>{`
        @keyframes moveOrb1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(100px, 50px) scale(1.1); }
        }
        @keyframes moveOrb2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-80px, -60px) scale(1.2); }
        }
        @keyframes moveOrb3 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.3); }
        }
      `}</style>
    </div>
  );
}

/* ── SPLASH SCREEN ─────────────────────────────────────────────────── */
function SplashScreen({ onComplete, theme }) {
  const [helloText, setHelloText] = useState("");
  const fullText = "Hello";
  const [showHello, setShowHello] = useState(true);
  const [zoomIn, setZoomIn] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setHelloText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setZoomIn(true);
          setTimeout(() => {
            setShowHello(false);
            setTimeout(() => {
              onComplete();
            }, 500);
          }, 700);
        }, 400);
      }
    }, 130);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: theme === 'dark' ? "#0A0C10" : "#F5F7FA",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "opacity 0.6s ease, background 0.3s ease",
        opacity: showHello ? 1 : 0,
      }}
    >
      <div
        style={{
          fontFamily: "'Dancing Script', 'Pacifico', cursive",
          fontSize: "clamp(4rem, 15vw, 10rem)",
          fontWeight: 400,
          background: "linear-gradient(135deg, #A78BFA, #EC4899, #F59E0B)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          textAlign: "center",
          transform: zoomIn ? "scale(20)" : "scale(1)",
          opacity: zoomIn ? 0 : 1,
          transition: "transform 1.2s cubic-bezier(0.2, 0.9, 0.4, 1.1), opacity 0.8s ease",
          letterSpacing: "0.05em",
        }}
      >
        {helloText || ""}
        {helloText.length < fullText.length && (
          <span
            style={{
              display: "inline-block",
              width: "6px",
              height: "0.8em",
              backgroundColor: "#A78BFA",
              marginLeft: "8px",
              animation: "blink 0.8s step-end infinite",
              verticalAlign: "middle",
            }}
          />
        )}
      </div>
    </div>
  );
}

/* ── NAVBAR ─────────────────────────────────────────────────────── */
function Navbar({ active, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];
  
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };
  
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: scrolled ? "0.8rem 3rem" : "1.2rem 3rem",
      background: scrolled 
        ? (theme === 'dark' ? "rgba(8, 9, 13, 0.95)" : "rgba(255, 255, 255, 0.95)") 
        : (theme === 'dark' ? "rgba(8, 9, 13, 0.7)" : "rgba(255, 255, 255, 0.7)"),
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid ${theme === 'dark' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.2)'}`,
      transition: "all 0.3s ease",
    }}>
      <div style={{
        fontSize: "1.3rem",
        fontWeight: 700,
        background: "linear-gradient(135deg, #A78BFA, #EC4899)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        cursor: "pointer",
        letterSpacing: "-0.3px",
      }} onClick={() => go("home")}>
        Priya Borad
      </div>
      
      <div style={{ display: "flex", gap: "2rem", alignItems: "center", flexWrap: "wrap" }}>
        {navItems.map((item) => (
          <button key={item} onClick={() => go(item.toLowerCase())} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "0.85rem", fontWeight: 500,
            color: active === item 
              ? (theme === 'dark' ? "#fff" : "#1A1A2E") 
              : (theme === 'dark' ? "#888" : "#666"),
            fontFamily: "inherit", transition: "all 0.2s",
            position: "relative",
            padding: "0.5rem 0",
          }}>
            {item}
            {active === item && (
              <div style={{
                position: "absolute", bottom: "0", left: "0", right: "0",
                height: "2px",
                background: "linear-gradient(90deg, #A78BFA, #EC4899)",
                borderRadius: "2px",
              }} />
            )}
          </button>
        ))}
        
        <button onClick={toggleTheme} style={{
          background: theme === 'dark' ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
          border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.2)'}`,
          borderRadius: "40px",
          padding: "0.4rem 1rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          transition: "all 0.3s",
        }}>
          <span style={{ fontSize: "1rem" }}>{theme === 'dark' ? "🌙" : "☀️"}</span>
          <span style={{ fontSize: "0.7rem", color: theme === 'dark' ? "#fff" : "#1A1A2E" }}>
            {theme === 'dark' ? "Dark" : "Light"}
          </span>
        </button>
      </div>
    </nav>
  );
}

/* ── HERO SECTION ─────────────────────────────────────────────────── */

/* ── HERO SECTION ─────────────────────────────────────────────────── */
function Hero({ theme }) {
  const [textIndex, setTextIndex] = useState(0);
  const roles = ["Full Stack Developer", "MERN Specialist", "UI Enthusiast", "Problem Solver"];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "0 3rem", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", width: "100%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: "3rem", position: "relative", zIndex: 2,
      }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <div style={{
            display: "inline-block",
            background: theme === 'dark' 
              ? "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))"
              : "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1))",
            padding: "0.5rem 1.2rem", borderRadius: "50px",
            fontSize: "0.8rem", color: "#A78BFA", marginBottom: "1.5rem",
            border: "1px solid rgba(139,92,246,0.4)",
            backdropFilter: "blur(4px)",
          }}>
            ✨ Welcome to my creative space
          </div>
          
          <h1 style={{
            fontSize: "clamp(2.8rem, 8vw, 4.5rem)",
            fontWeight: 800, lineHeight: 1.1,
            marginBottom: "1rem",
          }}>
            <span style={{ color: theme === 'dark' ? "#fff" : "#1A1A2E" }}>Hey, I'm </span>
            <span style={{
              background: "linear-gradient(135deg, #A78BFA, #EC4899, #F59E0B)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              animation: "gradientShift 3s ease infinite",
              backgroundSize: "200% 200%",
            }}>Priya</span>
            <span style={{ display: "inline-block", animation: "wave 2.5s ease-in-out infinite", marginLeft: "8px" }}>👋</span>
          </h1>
          
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{
              fontSize: "1.3rem",
              background: "linear-gradient(135deg, #A78BFA, #EC4899)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              fontWeight: 600,
            }}>
              {roles[textIndex]}
              <span style={{
                display: "inline-block", width: "3px", height: "1.3rem",
                background: "#A78BFA", marginLeft: "8px", animation: "blink 1s infinite",
              }} />
            </div>
          </div>
          
          <p style={{ color: theme === 'dark' ? "#9AA3B4" : "#4A5568", fontSize: "1rem", lineHeight: 1.7, marginBottom: "2rem", maxWidth: 500 }}>
            Crafting elegant digital experiences with modern web technologies.
            I turn complex problems into simple, beautiful, and scalable solutions.
          </p>
          
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            <a href="/Priya-Borad-Resume.pdf" download style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
              color: "#fff", padding: "0.8rem 2rem", borderRadius: "50px",
              fontSize: "0.85rem", fontWeight: 600, textDecoration: "none",
              transition: "all 0.3s",
            }}>
              📄 Download Resume
            </a>
            <a href="https://github.com/priyaborad-0609" target="_blank" rel="noreferrer" style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              background: theme === 'dark' ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
              border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.3)'}`,
              color: theme === 'dark' ? "#fff" : "#1A1A2E", padding: "0.8rem 2rem", borderRadius: "50px",
              fontSize: "0.85rem", fontWeight: 500, textDecoration: "none",
            }}>
              🐙 GitHub
            </a>
          </div>
        </div>
        
        {/* Profile Card - Original Style (Emoji + Name + Tagline) */}
        <div style={{
          position: "relative", width: "320px", height: "380px",
          background: theme === 'dark'
            ? "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(236,72,153,0.15))"
            : "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1))",
          borderRadius: "40px",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden", border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.2)'}`,
          backdropFilter: "blur(10px)",
          transform: "rotate(2deg)",
          transition: "transform 0.3s",
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(0deg) scale(1.02)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "rotate(2deg)"}>
          <div style={{
            position: "absolute", inset: 0,
            background: theme === 'dark'
              ? "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.2), transparent 70%)"
              : "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.1), transparent 70%)",
          }} />
          <div style={{
            width: "280px", height: "340px", borderRadius: "30px",
            background: theme === 'dark'
              ? "linear-gradient(135deg, #1a1a2e, #0f0f1a)"
              : "linear-gradient(135deg, #ffffff, #f8f9fa)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: "1rem",
            border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.1)'}`,
          }}>
            <span style={{ fontSize: "5rem" }}>👩‍💻</span>
            <span style={{ fontSize: "1.2rem", color: "#A78BFA", fontWeight: 600 }}>Priya Borad</span>
            <span style={{ fontSize: "0.8rem", color: theme === 'dark' ? "#888" : "#666", textAlign: "center", padding: "0 1rem" }}>Code. Create. Innovate.</span>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(18deg); }
          40% { transform: rotate(-10deg); }
          60% { transform: rotate(14deg); }
          80% { transform: rotate(-6deg); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}

/* ── ABOUT SECTION ─────────────────────────────────────────────────── */
function About({ theme }) {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);
  
  const [ref, inView] = useInView(0.2);
  
  return (
    <section id="about" style={{ padding: "6rem 3rem", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "inline-block", padding: "0.3rem 1rem", background: "rgba(139,92,246,0.1)", borderRadius: "50px", marginBottom: "1rem" }}>
            <span style={{ color: "#A78BFA", fontSize: "0.8rem", letterSpacing: "1px" }}>📖 ABOUT ME</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 800, color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "1rem" }}>
            Who Am I?
          </h2>
          <p style={{ color: theme === 'dark' ? "#9AA3B4" : "#4A5568", maxWidth: 700, margin: "0 auto", lineHeight: 1.8 }}>
            I'm a passionate Full Stack Developer who loves turning ideas into reality through code.
            With a strong foundation in MERN stack and modern web technologies, I create scalable,
            user-friendly applications that solve real-world problems. I believe in writing clean,
            maintainable code and continuously learning new technologies to stay ahead.
          </p>
        </div>
        
        <div ref={ref} style={{
          background: theme === 'dark' ? "rgba(20,22,28,0.5)" : "rgba(255,255,255,0.6)",
          backdropFilter: "blur(10px)",
          borderRadius: "28px", padding: "2.5rem", 
          border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.15)'}`,
          transition: "all 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
          transform: inView ? "translateY(0)" : "translateY(40px)",
          opacity: inView ? 1 : 0,
        }}>
          <h3 style={{ color: "#A78BFA", marginBottom: "2rem", fontSize: "1.3rem", textAlign: "center" }}>
            🛠️ Tools I Work With
          </h3>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
            gap: "1.5rem",
          }}>
            {TOOLS.map((tool, i) => (
              <div key={tool.name} style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.6rem",
                padding: "1rem",
                borderRadius: "20px",
                background: theme === 'dark' ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
                transition: "all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
                cursor: "pointer",
                animation: inView ? `fadeScaleUp 0.5s ease ${i * 0.05}s forwards` : "none",
                opacity: 0,
                transform: "scale(0.9)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px) scale(1.05)";
                e.currentTarget.style.background = "rgba(139,92,246,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.background = theme === 'dark' ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)";
              }}>
                <i className={tool.icon} style={{ fontSize: "2rem", color: tool.color }}></i>
                <span style={{ fontSize: "0.7rem", color: theme === 'dark' ? "#9AA3B4" : "#4A5568", fontWeight: 500 }}>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeScaleUp {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}

/* ── PROJECTS SECTION (No Icons on Right Side) ───────────────────────────── */
function Projects({ theme }) {
  const [ref, inView] = useInView(0.2);
  
  return (
    <section id="projects" style={{ padding: "6rem 3rem", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "inline-block", padding: "0.3rem 1rem", background: "rgba(139,92,246,0.1)", borderRadius: "50px", marginBottom: "1rem" }}>
            <span style={{ color: "#A78BFA", fontSize: "0.8rem", letterSpacing: "1px" }}>📁 MY WORK</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 800, color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "1rem" }}>
            Featured Projects
          </h2>
          <p style={{ color: theme === 'dark' ? "#9AA3B4" : "#4A5568", maxWidth: 600, margin: "0 auto" }}>
            Here are some of my best works — each project tells a story
          </p>
        </div>
        
        <div ref={ref} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "2rem",
        }}>
          {PROJECTS.map((project, idx) => (
            <div key={project.name} style={{
              background: theme === 'dark' ? "rgba(20,22,28,0.6)" : "rgba(255,255,255,0.7)",
              backdropFilter: "blur(12px)",
              borderRadius: "28px",
              padding: "1.8rem",
              border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.15)'}`,
              transition: "all 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
              position: "relative",
              overflow: "hidden",
              animation: inView ? `slideUp 0.6s ease ${idx * 0.1}s forwards` : "none",
              opacity: 0,
              transform: "translateY(40px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
              e.currentTarget.style.borderColor = "#A78BFA";
              e.currentTarget.style.boxShadow = "0 25px 40px -20px rgba(139,92,246,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.borderColor = theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.15)';
              e.currentTarget.style.boxShadow = "none";
            }}>
              {/* Glow Effect on Hover */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `radial-gradient(circle at 50% 50%, ${project.color}20, transparent 70%)`,
                opacity: 0,
                transition: "opacity 0.4s ease",
                pointerEvents: "none",
                zIndex: 0,
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "0"} />
              
              <h3 style={{ 
                fontSize: "1.4rem", 
                fontWeight: 700, 
                color: theme === 'dark' ? "#fff" : "#1A1A2E", 
                marginBottom: "0.8rem",
                position: "relative",
                zIndex: 1,
              }}>
                {project.name}
              </h3>
              
              <p style={{ 
                fontSize: "0.85rem", 
                color: theme === 'dark' ? "#9AA3B4" : "#4A5568", 
                lineHeight: 1.6, 
                marginBottom: "1.2rem",
                position: "relative",
                zIndex: 1,
              }}>
                {project.desc}
              </p>
              
              <div style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "0.5rem", 
                marginBottom: "1.5rem",
                position: "relative",
                zIndex: 1,
              }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    fontSize: "0.7rem", 
                    background: `linear-gradient(135deg, ${project.color}20, ${project.color}10)`,
                    padding: "0.25rem 0.8rem", 
                    borderRadius: "20px", 
                    color: project.color,
                    border: `1px solid ${project.color}40`,
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}>
                    {t}
                  </span>
                ))}
              </div>
              
              <a href={project.gh} target="_blank" rel="noreferrer" style={{
                display: "inline-flex", 
                alignItems: "center", 
                gap: "0.6rem",
                color: "#fff", 
                textDecoration: "none", 
                fontSize: "0.85rem",
                padding: "0.6rem 1.4rem", 
                background: `linear-gradient(135deg, ${project.color}, ${project.color}dd)`,
                borderRadius: "40px", 
                transition: "all 0.3s",
                border: "none",
                position: "relative",
                zIndex: 1,
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateX(8px) scale(1.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateX(0) scale(1)";
              }}>
                🔗 View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes slideUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

/* ── SKILLS SECTION ───────────────────────────────────────────── */
function Skills({ theme }) {
  const [ref, inView] = useInView(0.2);
  
  return (
    <section id="skills" style={{ padding: "6rem 3rem", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "inline-block", padding: "0.3rem 1rem", background: "rgba(139,92,246,0.1)", borderRadius: "50px", marginBottom: "1rem" }}>
            <span style={{ color: "#A78BFA", fontSize: "0.8rem", letterSpacing: "1px" }}>✨ BEYOND CODE</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 800, color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "1rem" }}>
            Soft Skills & Journey
          </h2>
          <p style={{ color: theme === 'dark' ? "#9AA3B4" : "#4A5568" }}>
            What makes me different is how I work, not just what I know
          </p>
        </div>
        
        {/* Soft Skills */}
        <div ref={ref} style={{
          background: theme === 'dark' ? "rgba(20,22,28,0.5)" : "rgba(255,255,255,0.6)",
          backdropFilter: "blur(10px)",
          borderRadius: "28px", padding: "2rem", 
          border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.15)'}`,
          marginBottom: "3rem",
          transition: "all 0.6s ease",
          transform: inView ? "translateY(0)" : "translateY(40px)",
          opacity: inView ? 1 : 0,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            {SOFT_SKILLS.map((skill, i) => (
              <div key={skill} style={{
                background: theme === 'dark' ? "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(236,72,153,0.15))" : "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1))",
                border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)'}`,
                borderRadius: "50px", padding: "0.8rem 1.8rem", 
                fontSize: "0.9rem", fontWeight: 500,
                color: theme === 'dark' ? "#fff" : "#1A1A2E",
                transition: "all 0.3s",
                animation: inView ? `skillPop 0.4s ease ${i * 0.05}s forwards` : "none",
                opacity: 0,
                transform: "scale(0.8)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px) scale(1.05)";
                e.currentTarget.style.borderColor = "#A78BFA";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.borderColor = theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)';
              }}>
                ✨ {skill}
              </div>
            ))}
          </div>
        </div>
        
        {/* Education Timeline */}
        <div style={{
          background: theme === 'dark' ? "rgba(20,22,28,0.5)" : "rgba(255,255,255,0.6)",
          backdropFilter: "blur(10px)",
          borderRadius: "28px", padding: "2rem", 
          border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.15)'}`,
        }}>
          <h3 style={{ color: "#A78BFA", marginBottom: "2rem", fontSize: "1.3rem", textAlign: "center" }}>📚 Education Journey</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: 700, margin: "0 auto" }}>
            {EDUCATION.map((edu, idx) => (
              <div key={idx} style={{ 
                display: "flex", gap: "1.2rem", alignItems: "flex-start",
                animation: inView ? `slideRight 0.5s ease ${idx * 0.1}s forwards` : "none",
                opacity: 0,
                transform: "translateX(-20px)",
              }}>
                <div style={{
                  width: "60px", height: "60px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 0 0 3px rgba(139,92,246,0.2)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.1) rotate(5deg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1) rotate(0)";
                }}>
                  <span style={{ fontSize: "1.6rem" }}>{edu.icon}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.3rem" }}>
                    <span style={{ fontSize: "0.8rem", color: "#A78BFA", fontWeight: 600 }}>{edu.year}</span>
                    <span style={{
                      fontSize: "0.7rem",
                      background: edu.status === "Completed ✓" ? "rgba(34,197,94,0.2)" : "rgba(139,92,246,0.2)",
                      color: edu.status === "Completed ✓" ? "#22c55e" : "#A78BFA",
                      padding: "0.2rem 0.8rem",
                      borderRadius: "20px",
                      fontWeight: 500,
                    }}>{edu.status}</span>
                  </div>
                  <h4 style={{ fontSize: "1rem", color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "0.2rem" }}>{edu.title}</h4>
                  <p style={{ fontSize: "0.8rem", color: theme === 'dark' ? "#9AA3B4" : "#4A5568" }}>{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes skillPop {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes slideRight {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}

/* ── UNIQUE CONTACT SECTION (Premium Design) ─────────────────────────────────── */
function Contact({ theme }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [ref, inView] = useInView(0.2);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };
  
  return (
    <section id="contact" style={{ padding: "6rem 3rem", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "inline-block", padding: "0.3rem 1rem", background: "rgba(139,92,246,0.1)", borderRadius: "50px", marginBottom: "1rem" }}>
            <span style={{ color: "#A78BFA", fontSize: "0.8rem", letterSpacing: "1px" }}>📬 GET IN TOUCH</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 800, color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "1rem" }}>
            Let's Work Together
          </h2>
          <p style={{ color: theme === 'dark' ? "#9AA3B4" : "#4A5568", maxWidth: 500, margin: "0 auto" }}>
            Have a project in mind? I'm just one message away
          </p>
        </div>
        
        <div ref={ref} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "2.5rem",
          transition: "all 0.6s ease",
          transform: inView ? "translateY(0)" : "translateY(40px)",
          opacity: inView ? 1 : 0,
        }}>
          {/* Left Side - Contact Info with Floating Cards */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}>
            <div style={{
              background: theme === 'dark' 
                ? "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(236,72,153,0.15))" 
                : "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(236,72,153,0.08))",
              borderRadius: "32px",
              padding: "2rem",
              border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.2)'}`,
              backdropFilter: "blur(12px)",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 20px 35px -15px rgba(139,92,246,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              <div style={{ 
                fontSize: "2.5rem", 
                marginBottom: "1rem",
                animation: "floatIcon 3s ease-in-out infinite",
              }}>💬</div>
              <h3 style={{ fontSize: "1.5rem", color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "0.5rem" }}>Let's Connect</h3>
              <p style={{ color: theme === 'dark' ? "#9AA3B4" : "#4A5568", marginBottom: "1.8rem" }}>
                I'm always excited to collaborate on interesting projects and ideas.
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "1rem",
                  padding: "0.8rem",
                  borderRadius: "20px",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(139,92,246,0.1)";
                  e.currentTarget.style.transform = "translateX(5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.transform = "translateX(0)";
                }}>
                  <div style={{ 
                    width: "50px", 
                    height: "50px", 
                    borderRadius: "50%", 
                    background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    fontSize: "1.3rem",
                  }}>📧</div>
                  <div>
                    <div style={{ fontSize: "0.7rem", color: "#A78BFA", marginBottom: "2px" }}>Email</div>
                    <a href="mailto:priyaborad6905@gmail.com" style={{ color: theme === 'dark' ? "#fff" : "#1A1A2E", textDecoration: "none", fontWeight: 500 }}>
                      priyaborad6905@gmail.com
                    </a>
                  </div>
                </div>
                
                <div style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "1rem",
                  padding: "0.8rem",
                  borderRadius: "20px",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(139,92,246,0.1)";
                  e.currentTarget.style.transform = "translateX(5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.transform = "translateX(0)";
                }}>
                  <div style={{ 
                    width: "50px", 
                    height: "50px", 
                    borderRadius: "50%", 
                    background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    fontSize: "1.3rem",
                  }}>📍</div>
                  <div>
                    <div style={{ fontSize: "0.7rem", color: "#A78BFA", marginBottom: "2px" }}>Location</div>
                    <div style={{ color: theme === 'dark' ? "#fff" : "#1A1A2E", fontWeight: 500 }}>Surat, Gujarat, India</div>
                  </div>
                </div>
              </div>
              
              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
                <a href="https://github.com/priyaborad-0609" target="_blank" rel="noreferrer" style={{
                  padding: "0.7rem 1.3rem", 
                  background: theme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)", 
                  borderRadius: "40px",
                  color: theme === 'dark' ? "#fff" : "#1A1A2E", 
                  textDecoration: "none", 
                  fontSize: "0.85rem",
                  border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.2)'}`,
                  transition: "all 0.3s",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(139,92,246,0.2)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = theme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}>
                  🐙 GitHub
                </a>
                <a href="https://www.linkedin.com/in/priya-borad-a22326351/" target="_blank" rel="noreferrer" style={{
                  padding: "0.7rem 1.3rem", 
                  background: theme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)", 
                  borderRadius: "40px",
                  color: theme === 'dark' ? "#fff" : "#1A1A2E", 
                  textDecoration: "none", 
                  fontSize: "0.85rem",
                  border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.2)'}`,
                  transition: "all 0.3s",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(139,92,246,0.2)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = theme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}>
                  🔗 LinkedIn
                </a>
              </div>
            </div>
          </div>
          
          {/* Right Side - Contact Form with Premium Design */}
          <div style={{
            background: theme === 'dark' ? "rgba(20,22,28,0.7)" : "rgba(255,255,255,0.85)",
            backdropFilter: "blur(12px)",
            borderRadius: "32px",
            padding: "2.2rem",
            border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)'}`,
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 20px 35px -15px rgba(139,92,246,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}>
            <h3 style={{ fontSize: "1.4rem", color: theme === 'dark' ? "#fff" : "#1A1A2E", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontSize: "1.8rem" }}>✉️</span> Send a Message
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "1rem", position: "relative" }}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={form.name} 
                  onChange={(e) => setForm({...form, name: e.target.value})} 
                  style={{
                    width: "100%", 
                    padding: "1rem 1rem 1rem 2.5rem", 
                    background: theme === 'dark' ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
                    border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)'}`, 
                    borderRadius: "20px",
                    color: theme === 'dark' ? "#fff" : "#1A1A2E", 
                    fontSize: "0.9rem", 
                    outline: "none",
                    transition: "all 0.3s",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#8B5CF6";
                    e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.2)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)';
                    e.target.style.boxShadow = "none";
                  }}
                />
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "1rem" }}>👤</span>
              </div>
              <div style={{ marginBottom: "1rem", position: "relative" }}>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  value={form.email} 
                  onChange={(e) => setForm({...form, email: e.target.value})} 
                  style={{
                    width: "100%", 
                    padding: "1rem 1rem 1rem 2.5rem", 
                    background: theme === 'dark' ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
                    border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)'}`, 
                    borderRadius: "20px",
                    color: theme === 'dark' ? "#fff" : "#1A1A2E", 
                    fontSize: "0.9rem", 
                    outline: "none",
                    transition: "all 0.3s",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#8B5CF6";
                    e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.2)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)';
                    e.target.style.boxShadow = "none";
                  }}
                />
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "1rem" }}>📧</span>
              </div>
              <div style={{ marginBottom: "1.5rem", position: "relative" }}>
                <textarea 
                  rows="4" 
                  placeholder="Your Message" 
                  value={form.message} 
                  onChange={(e) => setForm({...form, message: e.target.value})} 
                  style={{
                    width: "100%", 
                    padding: "1rem 1rem 1rem 2.5rem", 
                    background: theme === 'dark' ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
                    border: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)'}`, 
                    borderRadius: "20px",
                    color: theme === 'dark' ? "#fff" : "#1A1A2E", 
                    fontSize: "0.9rem", 
                    resize: "vertical", 
                    outline: "none",
                    fontFamily: "inherit",
                    transition: "all 0.3s",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#8B5CF6";
                    e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.2)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = theme === 'dark' ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.2)';
                    e.target.style.boxShadow = "none";
                  }}
                />
                <span style={{ position: "absolute", left: "12px", top: "20px", fontSize: "1rem" }}>💬</span>
              </div>
              <button 
                type="submit" 
                style={{
                  width: "100%", 
                  padding: "1rem", 
                  background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                  border: "none", 
                  borderRadius: "50px", 
                  color: "#fff", 
                  fontSize: "0.9rem",
                  fontWeight: 600, 
                  cursor: "pointer", 
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px -8px rgba(139,92,246,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}

/* ── MAIN APP ────────────────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState("Home");
  const [showSplash, setShowSplash] = useState(true);
  const [theme, setTheme] = useState('dark');
  
  useEffect(() => {
    const secs = ["home", "about", "projects", "skills", "contact"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1));
      });
    }, { threshold: 0.4 });
    secs.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} theme={theme} />}
      <AnimatedBackground theme={theme} />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Dancing+Script:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; scroll-padding-top: 80px; }
        body {
          background: ${theme === 'dark' ? '#0A0C10' : '#F5F7FA'};
          color: ${theme === 'dark' ? '#e8e8e8' : '#1A1A2E'};
          font-family: 'Inter', sans-serif;
          line-height: 1.5;
          overflow-x: hidden;
          transition: background 0.3s ease, color 0.3s ease;
        }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: ${theme === 'dark' ? '#14171c' : '#E2E8F0'}; border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(135deg, #8B5CF6, #EC4899); border-radius: 10px; }
        input::placeholder, textarea::placeholder { color: #888; }
        input:focus, textarea:focus { outline: none; }
        @media (max-width: 768px) {
          nav { padding: 0.8rem 1.2rem !important; }
          section { padding: 4rem 1.2rem !important; }
        }
      `}</style>
      
      <Navbar active={active} theme={theme} setTheme={setTheme} />
      <Hero theme={theme} />
      <About theme={theme} />
      <Projects theme={theme} />
      <Skills theme={theme} />
      <Contact theme={theme} />
      <footer style={{ 
        borderTop: `1px solid ${theme === 'dark' ? 'rgba(139,92,246,0.1)' : 'rgba(139,92,246,0.2)'}`, 
        padding: "2rem", 
        textAlign: "center", 
        color: theme === 'dark' ? "#5C6A82" : "#718096", 
        fontSize: ".7rem", 
        background: theme === 'dark' ? "#08090D" : "#FFFFFF",
        transition: "all 0.3s ease",
      }}>
        © 2025 Priya Borad | Built with 💜 & React | Full Stack Developer
      </footer>
    </>
  );
}