import { useState, useEffect, useRef } from "react";

const FONTS_URL = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600&display=swap";

// ── Config — Edit your details here ──────────────────────────────────
const CONFIG = {
  name: "Alex Morgan",
  tagline: "Multidisciplinary creator crafting digital experiences at the intersection of design, code & strategy.",
  about: `I'm a generalist who thrives at crossroads — blending design thinking with technical execution to build things that matter. With experience spanning frontend development, UX design, data visualization, and product strategy, I bring a holistic perspective to every project.\n\nI believe the best work happens when disciplines collide. Whether it's prototyping an interface, writing performant code, or shaping a product roadmap, I approach each challenge with curiosity and craft.`,
  email: "hello@alexmorgan.dev",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  projects: [
    {
      title: "Lumina Dashboard",
      category: "Product Design & Dev",
      description: "A real-time analytics platform with adaptive dark UI, built for data-heavy workflows. React, D3, and WebSocket-powered.",
      tags: ["React", "D3.js", "WebSocket", "Figma"],
      color: "#E8D5B7",
      year: "2025",
    },
    {
      title: "Terraform Studio",
      category: "Creative Tool",
      description: "Generative landscape editor letting artists sculpt terrain with procedural algorithms. WebGL rendering with intuitive controls.",
      tags: ["Three.js", "WebGL", "Node.js", "GLSL"],
      color: "#B7D5C4",
      year: "2024",
    },
    {
      title: "Mosaic Type",
      category: "Brand & Identity",
      description: "Variable font specimen and brand system for an independent type foundry. Responsive, animated, and endlessly explorable.",
      tags: ["Typography", "GSAP", "CSS", "Branding"],
      color: "#C4B7D5",
      year: "2024",
    },
    {
      title: "Pulse Health",
      category: "Mobile App & Strategy",
      description: "Health tracking app rethinking wellness data. Led product strategy, UX research, and frontend implementation.",
      tags: ["React Native", "UX Research", "Product"],
      color: "#D5B7B7",
      year: "2023",
    },
  ],
  skills: [
    { category: "Design", items: ["UI/UX Design", "Design Systems", "Figma", "Prototyping", "Brand Identity"] },
    { category: "Frontend", items: ["React", "TypeScript", "Next.js", "CSS/Tailwind", "Three.js"] },
    { category: "Backend & Data", items: ["Node.js", "Python", "PostgreSQL", "REST/GraphQL", "AWS"] },
    { category: "Strategy", items: ["Product Management", "User Research", "Agile/Scrum", "Data Analysis", "Growth"] },
  ],
};

// ── Intersection Observer Hook ───────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── Smooth scroll ────────────────────────────────────────────────────
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// ── Nav ──────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const links = ["About", "Projects", "Skills", "Contact"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? "14px 40px" : "22px 40px",
      background: scrolled ? "rgba(252,250,247,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
      transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
      display: "flex", justifyContent: "space-between", alignItems: "center",
    }}>
      <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{
        fontFamily: "'DM Serif Display', serif", fontSize: "22px", cursor: "pointer",
        color: "#1a1a1a", letterSpacing: "-0.02em",
      }}>
        {CONFIG.name.split(" ")[0]}
        <span style={{ color: "#b8a080" }}>.</span>
      </div>
      {/* Desktop links */}
      <div style={{ display: "flex", gap: "36px", alignItems: "center" }} className="nav-desktop">
        {links.map(l => (
          <span key={l} onClick={() => scrollTo(l.toLowerCase())} style={{
            fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
            letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer",
            color: "#555", transition: "color 0.3s",
          }}
          onMouseEnter={e => e.target.style.color = "#1a1a1a"}
          onMouseLeave={e => e.target.style.color = "#555"}
          >{l}</span>
        ))}
      </div>
      {/* Mobile hamburger */}
      <div className="nav-mobile" style={{ display: "none", cursor: "pointer", padding: "8px" }}
        onClick={() => setMobileOpen(!mobileOpen)}>
        <div style={{ width: 22, height: 2, background: "#1a1a1a", marginBottom: 5, transition: "0.3s",
          transform: mobileOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
        <div style={{ width: 22, height: 2, background: "#1a1a1a", marginBottom: 5,
          opacity: mobileOpen ? 0 : 1, transition: "0.3s" }} />
        <div style={{ width: 22, height: 2, background: "#1a1a1a", transition: "0.3s",
          transform: mobileOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "rgba(252,250,247,0.98)", backdropFilter: "blur(20px)",
          padding: "20px 40px", borderBottom: "1px solid rgba(0,0,0,0.06)",
          display: "flex", flexDirection: "column", gap: "16px",
        }}>
          {links.map(l => (
            <span key={l} onClick={() => { scrollTo(l.toLowerCase()); setMobileOpen(false); }} style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 500,
              letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", color: "#555",
            }}>{l}</span>
          ))}
        </div>
      )}
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "120px 40px 80px", maxWidth: 900, margin: "0 auto", position: "relative",
    }}>
      <div style={{ overflow: "hidden", marginBottom: 16 }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
          letterSpacing: "0.14em", textTransform: "uppercase", color: "#b8a080",
          transform: loaded ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}>Generalist · Designer · Developer · Strategist</p>
      </div>
      <div style={{ overflow: "hidden", marginBottom: 28 }}>
        <h1 style={{
          fontFamily: "'DM Serif Display', serif", fontSize: "clamp(42px, 7vw, 80px)",
          fontWeight: 400, lineHeight: 1.08, color: "#1a1a1a", letterSpacing: "-0.025em",
          transform: loaded ? "translateY(0)" : "translateY(100%)",
          transition: "transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
        }}>
          {CONFIG.name}
        </h1>
      </div>
      <div style={{ overflow: "hidden", marginBottom: 44 }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "clamp(17px, 2.2vw, 21px)",
          lineHeight: 1.6, color: "#666", fontWeight: 300, maxWidth: 600,
          transform: loaded ? "translateY(0)" : "translateY(100%)",
          transition: "transform 1s cubic-bezier(0.16,1,0.3,1) 0.2s",
        }}>{CONFIG.tagline}</p>
      </div>
      <div style={{
        display: "flex", gap: "16px", flexWrap: "wrap",
        opacity: loaded ? 1 : 0, transition: "opacity 0.8s ease 0.5s",
      }}>
        <button onClick={() => scrollTo("projects")} style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
          letterSpacing: "0.08em", textTransform: "uppercase",
          padding: "14px 32px", background: "#1a1a1a", color: "#fcfaf7",
          border: "none", borderRadius: "40px", cursor: "pointer",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
        onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)"; }}
        onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
        >View Work</button>
        <button onClick={() => scrollTo("contact")} style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
          letterSpacing: "0.08em", textTransform: "uppercase",
          padding: "14px 32px", background: "transparent", color: "#1a1a1a",
          border: "1.5px solid #1a1a1a", borderRadius: "40px", cursor: "pointer",
          transition: "transform 0.3s, background 0.3s, color 0.3s",
        }}
        onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.background = "#1a1a1a"; e.target.style.color = "#fcfaf7"; }}
        onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.background = "transparent"; e.target.style.color = "#1a1a1a"; }}
        >Get in Touch</button>
      </div>
      {/* Decorative line */}
      <div style={{
        position: "absolute", bottom: 40, left: 40, right: 40, height: 1,
        background: "linear-gradient(90deg, rgba(0,0,0,0.08), rgba(0,0,0,0.02))",
      }} />
    </section>
  );
}

// ── About ────────────────────────────────────────────────────────────
function About() {
  const [ref, inView] = useInView();
  return (
    <section id="about" ref={ref} style={{
      padding: "100px 40px", maxWidth: 900, margin: "0 auto",
      opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)",
      transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
    }}>
      <p style={{
        fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600,
        letterSpacing: "0.18em", textTransform: "uppercase", color: "#b8a080", marginBottom: 20,
      }}>About</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "28px" }}>
        {CONFIG.about.split("\n").map((p, i) => (
          <p key={i} style={{
            fontFamily: "'Outfit', sans-serif", fontSize: "17px", lineHeight: 1.8,
            color: "#444", fontWeight: 300,
          }}>{p}</p>
        ))}
      </div>
    </section>
  );
}

// ── Project Card ─────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.1);
  const [hovered, setHovered] = useState(false);
  return (
    <div ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      opacity: inView ? 1 : 0,
      transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s`,
      cursor: "pointer", borderRadius: 16, overflow: "hidden",
      background: "#fff", border: "1px solid rgba(0,0,0,0.06)",
      boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.08)" : "0 2px 12px rgba(0,0,0,0.03)",
      transform: hovered && inView ? "translateY(-6px)" : inView ? "translateY(0)" : "translateY(50px)",
    }}>
      {/* Color block */}
      <div style={{
        height: 200, background: project.color, position: "relative", overflow: "hidden",
        transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{
          position: "absolute", top: 16, right: 16,
          fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 500,
          color: "rgba(0,0,0,0.3)", letterSpacing: "0.06em",
        }}>{project.year}</div>
        {/* Abstract decoration */}
        <div style={{
          position: "absolute", bottom: -20, right: -20, width: 120, height: 120,
          borderRadius: "50%", background: "rgba(255,255,255,0.25)",
          transform: hovered ? "scale(1.4)" : "scale(1)",
          transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
        }} />
        <div style={{
          position: "absolute", top: 30, left: 30, width: 50, height: 50,
          borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)",
          transform: hovered ? "scale(1.2) rotate(20deg)" : "scale(1)",
          transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
        }} />
      </div>
      {/* Content */}
      <div style={{ padding: "24px 28px 28px" }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "11px", fontWeight: 600,
          letterSpacing: "0.14em", textTransform: "uppercase", color: "#b8a080", marginBottom: 8,
        }}>{project.category}</p>
        <h3 style={{
          fontFamily: "'DM Serif Display', serif", fontSize: "24px", color: "#1a1a1a",
          marginBottom: 12, letterSpacing: "-0.01em",
        }}>{project.title}</h3>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "14px", lineHeight: 1.7,
          color: "#777", fontWeight: 300, marginBottom: 18,
        }}>{project.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {project.tags.map(t => (
            <span key={t} style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "11px", fontWeight: 500,
              padding: "5px 12px", borderRadius: "20px", background: "#f5f3f0", color: "#888",
              letterSpacing: "0.04em",
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Projects ─────────────────────────────────────────────────────────
function Projects() {
  const [ref, inView] = useInView();
  return (
    <section id="projects" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref} style={{
        opacity: inView ? 1 : 0, transition: "opacity 0.6s ease",
        marginBottom: 50,
      }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600,
          letterSpacing: "0.18em", textTransform: "uppercase", color: "#b8a080", marginBottom: 20,
        }}>Selected Work</p>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 5vw, 48px)",
          color: "#1a1a1a", letterSpacing: "-0.02em",
        }}>Projects</h2>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "28px",
      }}>
        {CONFIG.projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
      </div>
    </section>
  );
}

// ── Skills ───────────────────────────────────────────────────────────
function Skills() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref} style={{
        opacity: inView ? 1 : 0, transition: "opacity 0.6s ease", marginBottom: 50,
      }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600,
          letterSpacing: "0.18em", textTransform: "uppercase", color: "#b8a080", marginBottom: 20,
        }}>Capabilities</p>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 5vw, 48px)",
          color: "#1a1a1a", letterSpacing: "-0.02em",
        }}>Skills & Tools</h2>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "24px",
      }}>
        {CONFIG.skills.map((cat, ci) => {
          const [cRef, cInView] = useInView(0.1);
          return (
            <div key={ci} ref={cRef} style={{
              padding: "32px", borderRadius: 16,
              background: "#fff", border: "1px solid rgba(0,0,0,0.06)",
              opacity: cInView ? 1 : 0, transform: cInView ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${ci * 0.1}s`,
            }}>
              <h3 style={{
                fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#1a1a1a",
                marginBottom: 20, letterSpacing: "-0.01em",
              }}>{cat.category}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {cat.items.map((item, ii) => (
                  <div key={ii} style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "#666", fontWeight: 300,
                    paddingLeft: 14, borderLeft: "2px solid #e8dfd4",
                    transition: "border-color 0.3s, color 0.3s",
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = "#b8a080"; e.target.style.color = "#1a1a1a"; }}
                  onMouseLeave={e => { e.target.style.borderColor = "#e8dfd4"; e.target.style.color = "#666"; }}
                  >{item}</div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────────────
function Contact() {
  const [ref, inView] = useInView();
  return (
    <section id="contact" style={{
      padding: "100px 40px 60px", maxWidth: 900, margin: "0 auto",
    }}>
      <div ref={ref} style={{
        opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
        textAlign: "center", padding: "60px 40px", borderRadius: 20,
        background: "#fff", border: "1px solid rgba(0,0,0,0.06)",
      }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600,
          letterSpacing: "0.18em", textTransform: "uppercase", color: "#b8a080", marginBottom: 20,
        }}>Get in Touch</p>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px, 5vw, 44px)",
          color: "#1a1a1a", letterSpacing: "-0.02em", marginBottom: 16,
        }}>Let's work together</h2>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "#777", fontWeight: 300,
          marginBottom: 36, lineHeight: 1.7,
        }}>Have a project in mind? I'd love to hear about it.</p>
        <a href={`mailto:${CONFIG.email}`} style={{
          display: "inline-block", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
          letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
          padding: "14px 36px", background: "#1a1a1a", color: "#fcfaf7",
          borderRadius: "40px", transition: "transform 0.3s, box-shadow 0.3s",
        }}
        onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)"; }}
        onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
        >{CONFIG.email}</a>
        <div style={{ display: "flex", justifyContent: "center", gap: "28px", marginTop: 36 }}>
          {Object.entries(CONFIG.social).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
              color: "#999", textDecoration: "none", letterSpacing: "0.04em",
              textTransform: "capitalize", transition: "color 0.3s",
            }}
            onMouseEnter={e => e.target.style.color = "#1a1a1a"}
            onMouseLeave={e => e.target.style.color = "#999"}
            >{name}</a>
          ))}
        </div>
      </div>
      {/* Footer */}
      <div style={{
        textAlign: "center", marginTop: 60, paddingTop: 30,
        borderTop: "1px solid rgba(0,0,0,0.06)",
      }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "#bbb", fontWeight: 300,
        }}>© {new Date().getFullYear()} {CONFIG.name}. Crafted with care.</p>
      </div>
    </section>
  );
}

// ── Main App ─────────────────────────────────────────────────────────
export default function Portfolio() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ background: "#fcfaf7", minHeight: "100vh", color: "#1a1a1a" }}>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: #e8dfd4; color: #1a1a1a; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .nav-mobile { display: none !important; }
        }
      `}</style>
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}