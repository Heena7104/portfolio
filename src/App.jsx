import { useState } from "react"
import Hero from "./components/Hero"
import Projects from "./pages/Projects"
import Skills from "./pages/Skills"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Education from "./pages/Education"
import Achievements from "./pages/Achievements"
import Experience from "./pages/Experience"
import Certifications from "./pages/Certifications";

export default function App() {
  // 🔥 Main section control
  const [section, setSection] = useState("")

  // 🔥 Projects state
  const [category, setCategory] = useState("")
  const [selectedProject, setSelectedProject] = useState(null)

  // 🔥 Skills state
  const [skillCategory, setSkillCategory] = useState("")
  const [selectedSkill, setSelectedSkill] = useState(null)

  return (
    <div>

      {/* HERO */}
      {section === "" && <Hero setSection={setSection} />}

      {/* ABOUT */}
      {section === "about" && <About setSection={setSection} />}

      {/* PROJECTS */}
      {section === "projects" && (
        <Projects
          setSection={setSection}
          category={category}
          setCategory={setCategory}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
        />
      )}

      {/* SKILLS */}
      {section === "skills" && (
        <Skills
          setSection={setSection}
          category={skillCategory}
          setCategory={setSkillCategory}
          selectedSkill={selectedSkill}
          setSelectedSkill={setSelectedSkill}
        />
      )}

      {/* CONTACT */}
      {section === "contact" && <Contact setSection={setSection} />}

      {section === "education" && <Education setSection={setSection} />}

      {section === "achievements" && <Achievements setSection={setSection} />}

      {section === "experience" && <Experience setSection={setSection} />}

      {section === "certifications" && (<Certifications setSection={setSection} />
)}
    </div>
  )
}