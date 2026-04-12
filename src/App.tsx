import './App.css';

function App() {
  return (
    <div className="app">
      {/* Header Section */}
      <header className="header">
  <img src="/profile.jpg" alt="Samuel's profile" className="profile-image" />
  <h1 className="name">ONYEMA SAMUEL CHUKWUEBUKA</h1>
        <h2 className="title">DevOps & Cloud Engineer</h2>
        <p className="bio">
          A passionate professional focused on cloud infrastructure, automation, and scalable deployments. 
          Looking for opportunities to apply my skills in real-world DevOps environments.
        </p>
      </header>

      {/* Skills Section */}
      <section className="skills">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>☁️ Cloud & Infrastructure</h3>
            <ul className="skill-list">
              <li>AWS (EC2, S3, Lambda, Amplify)</li>
              <li>Infrastructure as Code (Terraform, CloudFormation)</li>
              <li>Containerization (Docker, Kubernetes)</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>⚙️ CI/CD & Automation</h3>
            <ul className="skill-list">
              <li>GitHub Actions, Jenkins</li>
              <li>Configuration Management (Ansible)</li>
              <li>Scripting (Bash, Python)</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>📊 Monitoring & Version Control</h3>
            <ul className="skill-list">
              <li>Prometheus, Grafana</li>
              <li>Git, GitHub</li>
              <li>Linux, Windows OS</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>☁️ Cloud Infrastructure Automation</h3>
            <p>Developed automated deployment pipelines for cloud resources using Terraform and AWS services, reducing manual intervention by 80%.</p>
            <div className="tech-stack">
              <span className="tech-tag">Terraform</span>
              <span className="tech-tag">AWS</span>
              <span className="tech-tag">Bash</span>
            </div>
          </div>
          <div className="project-card">
            <h3>🐳 Containerized Application Deployment</h3>
            <p>Built and deployed containerized applications using Docker and Kubernetes for scalable microservices architecture.</p>
            <div className="tech-stack">
              <span className="tech-tag">Docker</span>
              <span className="tech-tag">Kubernetes</span>
              <span className="tech-tag">Python</span>
            </div>
          </div>
          <div className="project-card">
            <h3>📈 Monitoring Dashboard</h3>
            <p>Implemented comprehensive monitoring solutions with Prometheus and Grafana for real-time system insights and alerting.</p>
            <div className="tech-stack">
              <span className="tech-tag">Prometheus</span>
              <span className="tech-tag">Grafana</span>
              <span className="tech-tag">Ansible</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="contact-content">
          <h2>Let's Connect</h2>
          <p>I'm actively looking for DevOps and Cloud Engineering opportunities. Feel free to reach out!</p>
          <div className="contact-links">
            <a href="mailto:sammytech600@gmail.com" className="contact-link">📧 Email Me</a>
            <a href="https://github.com/samgit-205" target="_blank" rel="noopener noreferrer" className="contact-link">🐙 GitHub</a>
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="contact-link">🔗 LinkedIn</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;