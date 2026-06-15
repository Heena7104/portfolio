export default function About({ setSection }) {
  return (
    <div className="about page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>About Me</h1>

      <p>
        🌐 <b>Full Stack Web Developer | Leader | Innovator in Progress</b>
      </p>

      <p>
        Hey there! 👋 I’m a passionate <b>Full Stack Web Development student</b> 
        who loves turning ideas into real, working digital experiences. From designing 
        smooth frontends to building powerful backends, I enjoy working across the 
        entire stack and constantly pushing my limits.
      </p>

      <h2>💻 What I Do</h2>
      <ul>
        <li>Build responsive and user-friendly web applications</li>
        <li>Work with modern technologies to create efficient solutions</li>
        <li>Continuously learn and experiment with new tools & frameworks</li>
      </ul>

      <h2>🚀 Beyond Coding</h2>
      <ul>
        <li>🎯 Served as a <b>Junior Head</b> and learned leadership & responsibility</li>
        <li>🔗 Worked as a <b>Point of Contact (POC)</b> in ISTE</li>
        <li>🛠️ Actively involved in projects and events for real-world experience</li>
      </ul>

      <h2>🌱 My Mindset</h2>
      <ul>
        <li>💡 Learning by doing</li>
        <li>🔥 Taking ownership</li>
        <li>📈 Growing through challenges</li>
      </ul>

      <p>
        ✨ Whether it’s coding a feature, leading a team, or solving real-world problems 
        — I’m always ready to step up and make things happen.
      </p>

      <p>
        💬 <i>Let’s build something amazing together!</i>
      </p>
    </div>
  )
}