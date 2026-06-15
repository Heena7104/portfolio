export default function Certifications({ setSection }) {
  return (
    <div className="certifications page">
      <button onClick={() => setSection("")}>⬅ Back</button>

      <h1>Certification</h1>

      <div className="cert-card">
        <h2>Full Stack Development</h2>

        <p>
          Successfully completed Full Stack Development training covering
          HTML, CSS, JavaScript, React.js, SQL, DBMS and modern web
          application development.
        </p>

        <img
        src="/certificate.jpg"
        className="cert-img"
        />

        <a
          href="/fullstack-certificate.jpeg"
          target="_blank"
          rel="noreferrer"
          className="cert-btn"
        >
          View Certificate
        </a>
      </div>
    </div>
  );
}