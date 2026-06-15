export default function Experience({ setSection }) {
  return (
    <div className="experience">
      
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>Experience 💼</h1>

      <div className="exp-card">
        <h2>Training Intern – Pashi Edutech, Mohali</h2>
        <p className="duration">3 Months Industrial Training</p>

        <ul>
          <li>Completed intensive training in full stack web development.</li>
          <li>Built multiple real-world projects using modern technologies.</li>
          <li>Worked on frontend (HTML, CSS, React) and backend basics.</li>
          <li>Improved problem-solving and debugging skills.</li>
          <li>Learned real development workflow and project building.</li>
        </ul>
      </div>

    </div>
  )
}