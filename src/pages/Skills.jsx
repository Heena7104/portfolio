export default function Skills({
  setSection,
  category,
  setCategory,
  selectedSkill,
  setSelectedSkill,
}) {

  const technicalSkills = [
    {
      title: "Object-Oriented Programming (OOPs)",
      percent: 98,
      desc: "A programming paradigm based on concepts like encapsulation, inheritance, and polymorphism.",
      role: "Used OOP principles while building structured and scalable applications.",
    },
    {
      title: "C++",
      percent: 85,
      desc: "A powerful programming language used for problem-solving and system-level programming.",
      role: "Practiced data structures and algorithms to strengthen logical thinking.",
    },
    {
      title: "Python",
      percent: 80,
      desc: "A versatile language widely used in development and automation.",
      role: "Used for problem-solving and exploring real-world applications.",
    },
    {
      title: "HTML, CSS, JavaScript",
      percent: 90,
      desc: "Core web technologies used for building responsive and interactive web interfaces.",
      role: "Designed and developed multiple frontend projects with modern UI.",
    },
    {
      title: "React",
      percent: 85,
      desc: "A JavaScript library for building dynamic and component-based user interfaces.",
      role: "Built reusable components and interactive UI in projects like portfolio.",
    },
    {
      title: "SQL & DBMS",
      percent: 98,
      desc: "Used for managing and organizing structured data efficiently.",
      role: "Designed database schemas and handled queries in projects.",
    },
    {
      title: "Data Structures & Algorithms",
      percent: 89,
      desc: "Essential concepts for optimizing problem-solving and coding efficiency.",
      role: "Practiced problems to improve logical thinking and coding performance.",
    },
  ]

  const interpersonalSkills = [
    {
      title: "Team Leadership",
      desc: "Ability to guide and manage a team effectively.",
      role: "Demonstrated strong leadership skills while working as a Junior Head in ISTE, successfully managing team activities and responsibilities.",
    },
    {
      title: "Management & Coordination",
      desc: "Efficient handling of tasks and team coordination.",
      role: "Coordinated multiple events and ensured smooth communication between team members as a POC in ISTE.",
    },
    {
      title: "Decision Making",
      desc: "Ability to take timely and effective decisions.",
      role: "Handled real-time situations during events and made quick decisions to maintain workflow.",
    },
    {
      title: "Adaptability & Flexibility",
      desc: "Ability to adjust to new challenges and environments.",
      role: "Adapted to different roles and responsibilities during projects and team activities.",
    },
    {
      title: "Communication & Public Speaking",
      desc: "Strong ability to communicate ideas clearly and confidently.",
      role: "Actively participated in team discussions, presentations, and event coordination.",
    },
    {
      title: "Creative Thinking",
      desc: "Ability to generate innovative ideas and solutions.",
      role: "Applied creative thinking while designing UI and solving project challenges.",
    },
  ]

  // 🔥 LEVEL 3 → DETAILS
  if (selectedSkill) {
    return (
      <div className="skills page">
        <button onClick={() => setSelectedSkill(null)}>⬅ Back</button>

        <h1>{selectedSkill.title}</h1>

        <p><b>Overview:</b> {selectedSkill.desc}</p>

        <p><b>Experience & Impact:</b> {selectedSkill.role}</p>
      </div>
    )
  }

  // 🔥 LEVEL 2 → LIST
  if (category) {
    const list =
      category === "technical" ? technicalSkills : interpersonalSkills

    return (
      <div className="skills page">
        <button onClick={() => setCategory("")}>⬅ Back</button>

        <h1>
          {category === "technical"
            ? "💻 Technical Skills"
            : "🌸 Interpersonal Skills"}
        </h1>

        <div className="project-grid">
  {list.map((s, i) => (
    <div
      className="card"
      key={i}
      onClick={() => setSelectedSkill(s)}
    >
      <h3>{s.title}</h3>

      {category === "technical" && (
        <>
          <div className="bar">
            <div
              className="progress"
              style={{ width: `${s.percent}%` }}
            ></div>
          </div>

          <p
            style={{
              marginTop: "8px",
              color: "#60a5fa",
              fontWeight: "600"
            }}
          >
            {s.percent}%
          </p>
        </>
      )}

      <p style={{ fontSize: "13px", opacity: 0.8 }}>
        Click to explore
      </p>
    </div>
  ))}
</div>
      </div>
    )
  }

  // 🔥 LEVEL 1 → MAIN
  return (
    <div className="skills page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>My Skills 🚀</h1>

      <div className="project-grid">
        <div className="card" onClick={() => setCategory("technical")}>
          <h2>💻 Technical Skills</h2>
          <p>Programming & development expertise</p>
        </div>

        <div className="card" onClick={() => setCategory("interpersonal")}>
          <h2>🌸 Interpersonal Skills</h2>
          <p>Leadership & personal strengths</p>
        </div>
      </div>
    </div>
  )
}