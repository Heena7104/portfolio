export default function Education({ setSection }) {
  const educationData = [
    {
      title: "Bachelors in Computer Science Engineering",
      place: "Chandigarh University, Gharuan",
      session: "2023 - 2027",
      score: "7.63 CGPA",
    },
    {
      title: "Intermediate (CBSE)",
      place: "GMSSS-16D, Chandigarh",
      session: "2022 - 2023",
      score: "74.2%",
    },
    {
      title: "Matriculation (CBSE)",
      place: "Hallmark Public School, Panchkula",
      session: "2020 - 2021",
      score: "85.6%",
    },
  ]

  return (
    <div className="education page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>My Education 🎓</h1>

      <div className="timeline">
        {educationData.map((edu, index) => (
          <div className="timeline-item" key={index}>
            <h2>{edu.title}</h2>
            <p><b>{edu.place}</b></p>
            <p>{edu.session}</p>
            <p className="score">Score: {edu.score}</p>
          </div>
        ))}
      </div>
    </div>
  )
}