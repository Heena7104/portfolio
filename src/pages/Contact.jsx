import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
export default function Contact({ setSection }) {
  return (
    <div className="contact page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>Contact Me 📞</h1>

      <p>Let’s connect and build something amazing together! 🚀</p>

      <div className="socials">
        <a href="https://www.linkedin.com/in/heena-sagar-b7353134" target="_blank">
          🔗 <FaLinkedin size={30}/>
          rel="noopener noreferrer"
        </a>

        <a href="https://github.com/Heena7104" target="_blank">
          💻 <FaGithub size={30}/>
          rel="noopener noreferrer"
        </a>

        <a href="https://instagram.com/heena._.7104" target="_blank">
  📸  <FaInstagram size={30}/>
      rel="noopener noreferrer" 
       </a>

        <a href="mailto:Heenasagar7104@gmail.com">
          ✉ <FaEnvelope size={30}/>
          rel="noopener noreferrer"
        </a>
      </div>
    </div>
  )
}