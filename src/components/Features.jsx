export default function Features() {
  const features = [
    { text: 'Career-wise Roadmaps', icon: 'fa-road' },
    { text: 'Skill Progress Tracking', icon: 'fa-chart-line' },
    { text: 'Step-by-Step Learning Path', icon: 'fa-layer-group' },
    { text: 'Student Friendly Interface', icon: 'fa-graduation-cap' }
  ]

  return (
    <section className="fade-up">
      <div className="container">
        <h2>Features</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <i className={`fa-solid ${f.icon}`}></i>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
