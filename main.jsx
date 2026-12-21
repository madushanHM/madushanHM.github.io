import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Menu,
  X,
  Wallet,
  ListChecks,
  CodeXml,
  Mail,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "./style.css";

const github = "https://github.com/madushanHM";
const email = "hirushamadushan.dev@gmail.com";
const projects = [
  [
    Wallet,
    "ClearSpend",
    "Track income and expenses, set a monthly budget and compare six months of spending in the browser.",
    "JavaScript · HTML · CSS",
    "clearspend-expense-tracker",
  ],
  [
    ListChecks,
    "Desktop To-Do List",
    "Add and remove tasks in a desktop window. Saved tasks carry over between sessions. Includes Windows installer tooling.",
    "Python · Tkinter",
    "todol_ist",
  ],
  [
    CodeXml,
    "Frontend Labs",
    "A collection of standalone exercises in page layout and form design, including a café menu, an event flyer and a job application.",
    "HTML · CSS",
    "frontend-learning-journey",
  ],
];
const sections = ["Home", "About", "Skills", "Projects", "Education", "CV"];
function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    function update() {
      const current = Array.from(document.querySelectorAll("section"))
        .filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.36)
        .pop();
      setActive(current?.id || "home");
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <a href="#home" className="skip">
        Skip to content
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div
          className="wrap bar"
          onClick={(e) => {
            if (e.target.closest("a")) setOpen(false);
          }}
        >
          <a className="logo" href="#home" aria-label="Hirusha Madhushan home">
            HM<span>.</span>
          </a>
          <nav id="nav" className={open ? "open" : ""}>
            {sections.map((label) => (
              <a
                key={label}
                aria-current={
                  active === label.toLowerCase() ? "location" : undefined
                }
                href={"#" + label.toLowerCase()}
              >
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="button small">
            Contact <ArrowUpRight />
          </a>
          <button
            aria-expanded={open}
            aria-controls="nav"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section id="home">
          <div className="intro">
            <div className="status">
              <i />
              Open to internships
            </div>
            <h1>
              Hirusha
              <br />
              Madhushan<span>.</span>
            </h1>
            <p>
              Software Engineering Undergraduate
              <br />
              <em>SLTC · Sri Lanka</em>
            </p>
            <div className="actions">
              <a className="button primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <a className="button" href="./Hirusha-Madhushan-CV.pdf" download>
                Download CV <Download />
              </a>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <img src="./knot.webp" alt="" width="1400" height="1400" />
          </div>
          <a className="scroll" href="#about">
            <ArrowDown /> Scroll to explore
          </a>
        </section>
        <section id="about">
          <h2>About me</h2>
          <p>
            I’m Hirusha, a Software Engineering undergraduate at SLTC in Sri
            Lanka. I build web apps and Python desktop tools. I’m looking for a
            software engineering internship where I can work alongside other
            developers and learn how teams build and maintain software.
          </p>
        </section>
        <section id="skills">
          <h2>Technical skills</h2>
          <div className="tags">
            {"JavaScript HTML CSS Python Tkinter Java SQL NumPy Git GitHub"
              .split(" ")
              .map((s) => (
                <b key={s}>{s}</b>
              ))}
          </div>
        </section>
        <section id="projects">
          <h2>Featured projects</h2>
          <div className="grid">
            {projects.map(([Icon, name, description, stack, path]) => (
              <a key={name} href={github + "/" + path}>
                <Icon />
                <h3>
                  {name} <ArrowUpRight />
                </h3>
                <p>{description}</p>
                <span>{stack}</span>
              </a>
            ))}
          </div>
        </section>
        <section id="education">
          <h2>Education</h2>
          <p>
            <strong>Software Engineering Undergraduate</strong>
            <br />
            SLTC · Sri Lanka
          </p>
        </section>
        <section id="cv">
          <h2>CV</h2>
          <a className="button" href="./Hirusha-Madhushan-CV.pdf">
            View CV (PDF) <ArrowUpRight />
          </a>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <div>
            <a href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <p>
              <a href={github}>
                GitHub <ArrowUpRight />
              </a>
              　
              <a href="https://www.linkedin.com/in/hirusha-m">
                LinkedIn <ArrowUpRight />
              </a>
            </p>
          </div>
        </section>
        <footer>
          Hirusha Madhushan
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
