import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Menu,
  X,
  Mail,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "./style.css";

const github = "https://github.com/madushanHM";
const email = "hirushamadushan.dev@gmail.com";
const skills = {
  "Web development": ["HTML", "CSS", "JavaScript", "React"],
  Programming: ["Python", "Java", "Tkinter"],
  Data: ["SQL", "NumPy"],
  "Developer tools": ["Git", "GitHub", "Vite"],
};
const projects = [
  {
    name: "CareerTrack",
    path: "careertrack",
    image: "careertrack",
    alt: "CareerTrack dashboard with sample applications, interviews and deadlines",
    description:
      "Track job and internship applications on a Kanban board and schedule interviews. Try the demo with 24 sample applications, no sign-in required.",
    stack: "React · TypeScript · Express · PostgreSQL · Supabase",
    demo: "https://careertrack-ten-omega.vercel.app/?demo=1",
  },
  {
    name: "ClearSpend",
    path: "clearspend-expense-tracker",
    image: "spend",
    alt: "Expense dashboard showing sample spending by category",
    description:
      "Track expenses, set a monthly budget and compare six months of spending. Data stays in the browser.",
    stack: "JavaScript · HTML · CSS",
    demo: "https://madushanhm.github.io/clearspend-expense-tracker/",
  },
  {
    name: "Bus Reservation System",
    path: "Bus_reservation_system",
    image: "bus",
    alt: "Console output showing a cancelled booking and a rejected duplicate seat",
    description:
      "A Java console demo uses a custom hash table to find bookings by ID and a hash set to reject duplicate seats. Cancelling a booking releases the seat.",
    stack: "Java · Data structures",
  },
  {
    name: "Desktop To-Do List",
    path: "todol_ist",
    image: "tasks",
    alt: "Tkinter window with add and delete controls and sample tasks",
    description:
      "Add and delete tasks in a desktop window. The app saves the list to a JSON file and reloads it on startup.",
    stack: "Python · Tkinter",
  },
  {
    name: "Frontend Labs",
    path: "frontend-learning-journey",
    image: "labs",
    alt: "Café menu exercise with coffee items and prices",
    description:
      "A collection of HTML and CSS exercises covering layout and form design, including a café menu, an event flyer and a job application.",
    stack: "HTML · CSS",
  },
];
const sections = ["Home", "About", "Skills", "Projects", "Education", "CV"];
function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (open) document.querySelector("#nav a").focus();
  }, [open]);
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
          if (e.key === "Escape" && open) {
            setOpen(false);
            document.querySelector("[aria-controls=nav]").focus();
          }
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
            <img
              fetchPriority="high"
              srcSet="/knot-small.webp 720w, /knot.webp 1400w"
              sizes="(max-width:790px) min(90vw,430px), 47vw"
              src="./knot.webp"
              alt=""
              width="1400"
              height="1400"
            />
          </div>
          <a className="scroll" href="#about">
            <ArrowDown /> Scroll to explore
          </a>
        </section>
        <section id="about">
          <h2>About me</h2>
          <div>
            <p>
              I’m studying Software Engineering at SLTC in Sri Lanka. I like
              building tools that keep everyday information useful, from a
              desktop task list that reopens where you left off to ClearSpend’s
              six-month view of spending.
            </p>
            <p>
              I’m looking for a software engineering internship where I can
              contribute to web applications, write tests and learn from code
              reviews.
            </p>
          </div>
        </section>
        <section id="skills">
          <h2>Technical skills</h2>
          <div className="groups">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3>{category}</h3>
                <div className="tags">
                  {items.map((item) => (
                    <b key={item}>{item}</b>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="projects">
          <h2>Featured projects</h2>
          <div className="grid">
            {projects.map(
              ({ name, path, image, alt, description, stack, demo }) => (
                <article key={path}>
                  <img
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                    src={"/projects/" + image + ".webp"}
                    alt={alt}
                  />
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <span>{stack}</span>
                  <div className="links">
                    <a
                      className="button small"
                      aria-label={"GitHub for " + name}
                      href={github + "/" + path}
                    >
                      GitHub <ArrowUpRight />
                    </a>
                    {demo && (
                      <a
                        className="button small primary"
                        aria-label={"Live Demo for " + name}
                        href={demo}
                      >
                        Live Demo <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </article>
              ),
            )}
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
        <section id="certifications">
          <h2>Certifications</h2>
          <div>
            <p>
              <strong>Responsive Web Design</strong> · freeCodeCamp
            </p>
            <p>
              <strong>Introduction to Git and GitHub</strong> · Google
            </p>
          </div>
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
