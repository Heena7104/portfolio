export default function Projects({
  setSection,
  category,
  setCategory,
  selectedProject,
  setSelectedProject,
}) {

  const researchPapers = [
    {
      title: "Oxygen Level Indicator",
      desc: "A real-time monitoring system designed to detect and display oxygen saturation levels using smart sensor integration. The system focuses on improving early detection in critical healthcare scenarios.",
      role: "Conducted in-depth research on biomedical sensor data, contributed to system design, data interpretation, and performance evaluation of oxygen monitoring accuracy.",
    },
    {
      title: "Intrusion Detection in IoT Systems",
      desc: "A security-focused research study aimed at identifying unauthorized access and anomalies in IoT networks using intelligent detection mechanisms.",
      role: "Designed detection methodology, analyzed attack patterns, and contributed to improving system reliability through testing and validation.",
    },
    {
      title: "Blockchain-Based Secure Data Storage",
      desc: "A decentralized data security model leveraging blockchain technology to ensure integrity, transparency, and tamper-proof storage of sensitive information.",
      role: "Researched blockchain architecture, contributed to security model design, and evaluated data integrity mechanisms.",
    },
  ]

  const devProjects = [
    {
      title: "Portfolio Website",
      desc: "A modern, responsive personal portfolio built using React, featuring smooth animations, interactive UI, and a clean user experience.",
      role: "Independently designed and developed the entire frontend architecture, implemented reusable components, and enhanced UI/UX with animations and responsive styling.",
    },
    
    {
    title: "Weather Application",
    desc: "A dynamic weather forecasting web application developed using HTML, CSS, JavaScript, and Weather API integration. The application provides real-time weather information including temperature, humidity, wind speed, and weather conditions based on user search.",
    role: "Developed the complete application interface, integrated API services for real-time data fetching, implemented search functionality, handled API responses, and created a responsive user-friendly design.",
    
    },

    {
    title: "Student Management System",
    desc: "A comprehensive management system designed to maintain student records, academic information, attendance details, and administrative operations in an organized manner.",
    role: "Designed database structure, implemented CRUD operations, managed student data efficiently, and developed an intuitive interface for seamless record management.",
  },
  ]

  // 🔥 LEVEL 3 → DETAILS VIEW
  if (selectedProject) {
    return (
      <div className="projects page">
        <button onClick={() => setSelectedProject(null)}>⬅ Back</button>

        <h1>{selectedProject.title}</h1>

        <p><b>Overview:</b> {selectedProject.desc}</p>

        <p><b>Contribution:</b> {selectedProject.role}</p>
      </div>
    )
  }

  // 🔥 LEVEL 2 → CATEGORY LIST
  if (category) {
    const list = category === "research" ? researchPapers : devProjects

    return (
      <div className="projects page">
        <button onClick={() => setCategory("")}>⬅ Back</button>

        <h1>
          {category === "research"
            ? "📄 Research Papers"
            : "💻 Development Projects"}
        </h1>

        <div className="project-grid">
          {list.map((p, i) => (
            <div
              className="card"
              key={i}
              onClick={() => setSelectedProject(p)}
            >
              <h3>{p.title}</h3>
              <p style={{ fontSize: "13px", opacity: 0.8 }}>
                Click to view details
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 🔥 LEVEL 1 → MAIN PAGE
  return (
    <div className="projects page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>My Professional Work 💼</h1>

      <div className="project-grid">
        <div className="card" onClick={() => setCategory("research")}>
          <h2>📄 Research Publications</h2>
          <p>Academic & technical research contributions</p>
        </div>

        <div className="card" onClick={() => setCategory("dev")}>
          <h2>💻 Development Projects</h2>
          <p>Real-world software & web applications</p>
        </div>
      </div>
    </div>
  )
}