export default function Careers() {
const careers = [
  { name: 'Frontend Developer', image: '/images/frontend.png' },
  { name: 'Java Developer', image: '/images/java.png' },
  { name: 'Data Analyst', image: '/images/data-analyst.png' },
  { name: 'UI/UX Designer', image: '/images/ui-ux.png' }
]


  return (
    <section className="fade-up">
      <div className="container">
        <h2>Career Options</h2>
        <h2>Learning git and github</h2>
        <div className="career-grid">
  {careers.map((c, i) => (
    <div key={i} className="career-card">
      <img src={c.image} alt={c.name} className="career-image" />
      <h3>{c.name}</h3>
    </div>
  ))}
</div>
      </div>
    </section>
  )
}
