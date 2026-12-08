
const projects = [
  // Project 1: TastyGo
  {
    title: 'TastyGo – Food Ordering & Delivery Platform',
    live: 'https://tastygo-project.vercel.app/',
    image: 'img/p1.png',
    imageAlt: 'TastyGo Food Ordering and Delivery Platform',
    imageStyle: null,
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Bootstrap 5'],
    text: 'A full-stack food ordering platform featuring restaurant browsing, food search, cart management, secure authentication, payment integration, order tracking, and dedicated customer, restaurant partner, and admin dashboards.',
    code: 'https://github.com/dharmik-03/tastyGo',
  },

  // Project 2: Construction Website
  {
    title: 'Construction Website',
    live: 'https://brikly-construction.vercel.app/',
    image: 'img/p2.png',
    imageAlt: 'Construction Website',
    imageStyle: null,
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    text: 'A professional construction business website showcasing company services, completed projects, business information, and attractive layouts with a modern responsive design for a smooth browsing experience across all devices.',
    code: 'https://github.com/dharmik-03/brikly-construction',
  },

  // Project 3: Oral Care Dental Hospital
  {
    title: 'Oral Care Dental Hospital',
    live: 'https://oral-care-studio.vercel.app/',
    image: '/img/p3.png',
    imageAlt: 'Oral Care Dental Hospital Website',
    imageStyle: {
      background: 'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    text: 'A modern dental hospital website presenting dental treatments, healthcare services, doctor information, and appointment details through a clean, responsive interface designed to provide visitors with a professional experience.',
    code: 'https://github.com/dharmik-03/OralCare-Studio',
  },

  // Project 4: E-Commerce Website
  {
    title: 'E-Commerce Website',
    live: 'https://e-commerce-1p.netlify.app/',
    image: 'img/p4.png',
    imageAlt: 'E-Commerce Website',
    imageStyle: null,
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    text: 'A responsive online shopping website featuring product listings, product details, shopping cart functionality, and interactive elements with a clean interface designed to deliver a convenient shopping experience.',
    code: 'https://github.com/dharmik-03/Javascript/tree/main/E-Commerce',
  },

  // Project 5: Greenly Landscaping
  {
    title: 'Greenly Landscaping',
    live: 'https://greenly-project.netlify.app/',
    image: '/img/p5.png',
    imageAlt: 'Greenly Landscaping Website',
    imageStyle: {
      background: 'linear-gradient(135deg,#0a1f0e,#1a3a1a,#2d5a27)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'Responsive'],
    text: 'A modern landscaping business website featuring gardening services, customer testimonials, project galleries, FAQ sections, and professional layouts designed to showcase services and create a strong online presence.',
    code: 'https://github.com/dharmik-03/web-flow-compitition',
  },

  // Project 6: Weather App
  {
    title: 'Weather App',
    live: 'https://weather-api033.netlify.app/',
    image: '/img/p6.png',
    imageAlt: 'Weather Application',
    imageStyle: {
      background: 'linear-gradient(135deg,#1a1a3e,#2d1b69,#3a0ca3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    text: 'A responsive weather application integrated with the OpenWeather API, featuring city search, real-time weather updates, temperature details, and current conditions through a clean and user-friendly interface.',
    code: 'https://github.com/dharmik-03/Javascript/tree/main/weather-API',
  },
]

export default function Projects() {
  return (
    <section className="projects-section section-alt" id="projects">
      <div className="container">
        <div className="section-header" data-aos="fade-up" data-aos-duration="600">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Things I've built from the ground up</p>
        </div>

        <div className="projects-grid" data-aos="fade-up" data-aos-duration="700">
          {projects.map(project => (
            <div
              className="project-card"
              key={project.title}
              onClick={() => window.open(project.live, '_blank')}
            >
              <div className="project-image" style={project.imageStyle || undefined}>
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <div className="project-overlay"></div>
                <span className="project-status">Live</span>
              </div>

              <div className="project-body">
                <h4>{project.title}</h4>

                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>

                <p>{project.text}</p>

                <div className="project-actions">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium btn-premium-primary"
                    onClick={event => event.stopPropagation()}
                  >
                    <i className="fas fa-external-link-alt"></i> Live
                  </a>

                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium btn-premium-outline"
                    onClick={event => event.stopPropagation()}
                  >
                    <i className="fab fa-github"></i> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
