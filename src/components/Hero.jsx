import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero({ setSection }) {
  return (
    <div className="hero">

      <div className="brand-name">
  Heena Sagar
</div>

      {/* CENTER CONTENT */}
      <div className="center">

        <img src="/photo.jpeg" alt="profile" />


        <h3>Computer Science Engineer</h3>

        <div className="typing-text">
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "React Developer",
              2000,
              "C++ Programmer",
              2000,
              "Open To Work",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <a href="/Heena_Sagar_Resume.pdf" download>
          <button className="resume-btn">
            Download Resume
          </button>
        </a>

        {/* STATS */}
        <div className="stats">

  <div className="stat-box">
    <h2>3+</h2>
    <p>Projects</p>
  </div>

  <div className="stat-box">
    <h2>1</h2>
    <p>Internship</p>
  </div>

  <div className="stat-box">
    <h2>1</h2>
    <p>Research Paper</p>
  </div>

  </div>


        <div className="hero-socials">

  <a
    href="https://www.linkedin.com/in/heena-sagar-b7353134"
    rel="noreferrer"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://github.com/Heena7104"
    rel="noreferrer"
  >
    <FaGithub />
  </a>

  <a href="mailto:heenasagar7104@gmail.com">
    <FaEnvelope />
  </a>

</div>

      </div>

      {/* ORBIT MENU */}
      <div className="orbit">

        <span onClick={() => setSection("about")}>
          <div className="label">About</div>
        </span>

        <span onClick={() => setSection("projects")}>
          <div className="label">Projects</div>
        </span>

        <span onClick={() => setSection("skills")}>
          <div className="label">Skills</div>
        </span>

        <span onClick={() => setSection("education")}>
          <div className="label">Education</div>
        </span>

        <span onClick={() => setSection("experience")}>
          <div className="label">Experience</div>
        </span>

        <span onClick={() => setSection("achievements")}>
          <div className="label">Achievements</div>
        </span>

        <span onClick={() => setSection("contact")}>
          <div className="label">Contact</div>
        </span>

        <span onClick={() => setSection("certifications")}>
         <div className="label">Certificates</div>
        </span>

      </div>

    </div>
  );
}