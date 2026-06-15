export default function Navbar({ setSection }) {
  return (
    <nav className="nav">
      <h2 className="logo">Heena</h2>

      <ul className="menu">
  <li onClick={() => setSection("about")}>About</li>
  <li onClick={() => setSection("projects")}>Projects</li>
  <li onClick={() => setSection("skills")}>Skills</li>

  {/* 🔥 NEW ADD */}
  <li onClick={() => setSection("education")}>Education</li>
  <li onClick={() => setSection("achievements")}>Achievements</li>
  <li onClick={() => setSection("experience")}>Experience</li>

  <li onClick={() => setSection("contact")}>Contact</li>
  
</ul>
    </nav>
  )
}