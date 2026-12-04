import { useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'

const projects = [
  {
    title: 'Real-Time Fraud Detection',
    category: 'Machine Learning',
    icon: '🛡️',
    description:
      'A streaming fraud detection pipeline that scores transactions, identifies suspicious activity, and displays real-time monitoring metrics.',
    technologies: ['Python', 'Scikit-learn', 'Kafka', 'Streamlit', 'Grafana'],
    result: 'Random Forest classification',
    link: 'https://github.com/Abirami041104/Real-Time-Fraud-Detection',
  },
  {
    title: 'Customer Churn & LTV Engine',
    category: 'Machine Learning',
    icon: '📊',
    description:
      'Predicts customer churn, explains risk factors with SHAP, and estimates customer lifetime value to support business decisions.',
    technologies: ['Python', 'XGBoost', 'SHAP', 'FastAPI', 'SQL'],
    result: 'ROC-AUC: 0.8439',
    link: 'https://github.com/Abirami041104',
  },
  {
    title: 'Amazon Sales Dashboard',
    category: 'Data Analytics',
    icon: '📈',
    description:
      'An interactive Excel dashboard exploring sales trends, product categories, payment methods, and regional performance.',
    technologies: ['Excel', 'PivotTables', 'PivotCharts', 'Slicers'],
    result: '₹23M+ sales represented',
    link: 'https://github.com/Abirami041104',
  },
  {
    title: 'Phishing URL Detection',
    category: 'Machine Learning',
    icon: '🔐',
    description:
      'A machine-learning project that analyses URL features to help distinguish phishing URLs from legitimate URLs.',
    technologies: ['Python', 'Scikit-learn', 'Data Analysis'],
    result: 'Approximately 92% accuracy',
    link: 'https://github.com/Abirami041104',
  },
]

const skills = [
  { name: 'Python', level: 'Analytics & scripting' },
  { name: 'SQL', level: 'Queries & data analysis' },
  { name: 'Excel', level: 'Dashboards & PivotTables' },
  { name: 'Power BI', level: 'Business intelligence' },
  { name: 'Pandas & NumPy', level: 'Data manipulation' },
  { name: 'Scikit-learn', level: 'Machine learning' },
  { name: 'XGBoost & SHAP', level: 'Prediction & explainability' },
  { name: 'Kafka', level: 'Streaming data' },
  { name: 'Streamlit', level: 'Interactive dashboards' },
  { name: 'Git & GitHub', level: 'Version control' },
]

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [flippedCards, setFlippedCards] = useState({})

  const filters = ['All', 'Data Analytics', 'Machine Learning']
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  const toggleCard = (title) => {
    setFlippedCards((previous) => ({
      ...previous,
      [title]: !previous[title],
    }))
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="portfolio">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">A.</span>
          <span>
            ABIRAMI<span className="brand-dot">.</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="mailto:abirami.jeevajothi.0410@gmail.com?subject=Resume%20Request"
            onClick={closeMenu}
          >
            Contact me ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="availability">
              <span className="status-dot" />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M ABIRAMI</p>

            <h1>
              Turning data
              <br />
              into <span className="gradient-text">impact.</span>
            </h1>

            <p className="hero-description">
              I'm a Computer Science graduate passionate about data analytics,
              Python, SQL, and machine learning. I turn raw data into meaningful
              insights and practical solutions.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>
              <a className="button button-secondary" href="#contact">
                Let's connect
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Abirami041104"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/abi-rami-04b862268"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                LinkedIn ↗
              </a>
              <a href="mailto:abirami.jeevajothi.0410@gmail.com">
                Email ↗
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.82, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="hero-orb">
              <div className="orb-symbol">✳</div>
              <div className="orb-caption">DATA · LOGIC · IMPACT</div>
            </div>
            <div className="float-card float-card-top">
              <span className="float-icon">⌘</span>
              <span>
                <strong>Python</strong>
                <small>Data &amp; ML</small>
              </span>
            </div>
            <div className="float-card float-card-bottom">
              <span className="float-icon">▥</span>
              <span>
                <strong>SQL + BI</strong>
                <small>Insights that matter</small>
              </span>
            </div>
            <span className="spark spark-one">✦</span>
            <span className="spark spark-two">✧</span>
          </motion.div>

          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>
              Curious mind.{' '}
              <span className="gradient-text">Data-driven heart.</span>
            </h2>
          </div>

          <div className="about-grid">
            <motion.div
              className="about-copy"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <p>
                I’m a B.Tech Computer Science graduate specializing in
                Cybersecurity, with a growing focus on data analytics and
                machine learning.
              </p>
              <p>
                I enjoy exploring datasets, finding patterns, building
                predictive models, and presenting results through dashboards
                that help people make better decisions.
              </p>
              <p>
                My cybersecurity background also inspires me to think about
                data quality, suspicious patterns, and trustworthy systems.
              </p>
              <a className="text-link" href="#contact">
                Get in touch <span>→</span>
              </a>
            </motion.div>

            <motion.div
              className="education-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div className="education-icon">🎓</div>
              <p className="card-label">EDUCATION</p>
              <h3>B.Tech — Computer Science</h3>
              <p className="muted">Cybersecurity specialization</p>
              <div className="education-divider" />
              <div className="education-meta">
                <span>Kalasalingam Academy of Research and Education</span>
                <strong>CGPA 8.04 / 10</strong>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>
              Skills I bring <span className="gradient-text">to the table.</span>
            </h2>
            <p className="section-description">
              Tools and technologies I use to explore, understand, and
              communicate data.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: (index % 5) * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <span className="skill-symbol">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{skill.name}</h3>
                <p>{skill.level}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>
              Projects with <span className="gradient-text">purpose.</span>
            </h2>
            <p className="section-description">
              A selection of analytics and machine-learning projects I've
              worked on.
            </p>
          </div>

          <div className="project-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={
                  activeFilter === filter
                    ? 'filter-button active'
                    : 'filter-button'
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <motion.div layout className="projects-grid">
            {visibleProjects.map((project, index) => {
              const isFlipped = Boolean(flippedCards[project.title])

              return (
                <motion.article
                  className={`project-card ${isFlipped ? 'is-flipped' : ''}`}
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                >
                  <div className="project-card-inner">
                    <div className="project-card-face project-card-front">
                      <div className="project-card-top">
                        <span className="project-icon">{project.icon}</span>
                        <span className="project-category">
                          {project.category}
                        </span>
                        <a
                          className="project-link"
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          ↗
                        </a>
                      </div>

                      <h3>{project.title}</h3>
                      <p className="project-description">
                        {project.description}
                      </p>

                      <div className="tech-list">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>

                      <div className="project-result">
                        <span>✦</span> {project.result}
                      </div>

                      <button
                        type="button"
                        className="flip-button"
                        aria-label={`Explore details for ${project.title}`}
                        aria-pressed={isFlipped}
                        onClick={() => toggleCard(project.title)}
                      >
                        Explore project <span>↻</span>
                      </button>
                    </div>

                    <div
                      className="project-card-face project-card-back"
                      aria-hidden={!isFlipped}
                    >
                      <span className="project-back-icon">{project.icon}</span>
                      <span className="project-category">PROJECT DETAILS</span>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>

                      <p className="project-back-result">
                        <strong>Key highlight</strong>
                        <br />
                        {project.result}
                      </p>

                      <div className="tech-list">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>

                      <div className="project-back-actions">
                        <button
                          type="button"
                          className="flip-button"
                          onClick={() => toggleCard(project.title)}
                        >
                          ↶ Back to card
                        </button>

                        <a
                          className="project-back-link"
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View GitHub ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </section>

        <section className="contact section-wrap" id="contact">
          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>
              Have an opportunity?{' '}
              <span className="gradient-text">Let’s talk.</span>
            </h2>
            <p className="section-description">
              I’m open to entry-level opportunities in data analytics,
              Python, and machine learning. I’d love to connect.
            </p>
            <a
              className="button button-primary"
              href="mailto:abirami.jeevajothi.0410@gmail.com?subject=Opportunity%20for%20Abirami"
            >
              Email me <span>↗</span>
            </a>
            <div className="contact-links">
              <a
                href="https://github.com/Abirami041104"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/abi-rami-04b862268"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">A.</span>
          <span>
            ABIRAMI<span className="brand-dot">.</span>
          </span>
        </a>
        <p>Designed &amp; built with curiosity.</p>
        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}

export default App
