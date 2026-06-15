export default function Achievements({ setSection }) {
  const achievements = [
    {
      icon: "🏆",
      text: "Awarded 'Student of the Batch' in 10th standard (2021)",
    },
    {
      icon: "🥇",
      text: "Won multiple Gold Medals in dancing and acting competitions",
    },
    {
      icon: "🥈",
      text: "Silver Medalist in State-Level Badminton",
    },
    {
      icon: "👩‍💼",
      text: "Team Leader in projects & Class Representative (1st year)",
    },
    {
      icon: "🎤",
      text: "Secured 2nd position in Debate Competition (12th)",
    },
  ]

  const interests = [
    "✍️ Writing",
    "💃 Dancing",
    "🌍 Travelling",
    "🎭 Theatre",
    "🎨 Creative Design",
    "🎤 Public Speaking",
  ]

  return (
    <div className="achievements page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>Achievements & Beyond 🌟</h1>

      {/* Achievements Grid */}
      <div className="achieve-grid">
        {achievements.map((item, index) => (
          <div className="achieve-card" key={index}>
            <div className="icon">{item.icon}</div>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      {/* Interests */}
      <div className="interest-box">
        <h2>💫 Interests & Hobbies</h2>
        <div className="chips">
          {interests.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  )
}