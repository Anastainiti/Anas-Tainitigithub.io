import React, { useEffect } from 'react';
import $ from 'jquery';
import { cvData } from './data/cvData';
import ProjectCard from './components/ProjectCard';
import Formation from './components/Formation';
import ContactForm from './components/ContactForm'; // تأكد بلي كرييتي هاد الملف
import './styles/App.css'; 

function App() {
  
  // تحريك مهاراتك بـ jQuery
  useEffect(() => {
    $('.skill-bar').each(function() {
      const level = $(this).attr('data-level'); 
      $(this).animate({
        width: level
      }, 1500); 
    });
  }, []);

  return (
    <div className="portfolio-container">
      {/* 3.1 الرأس - Header */}
      <header className="header">
        <img src={cvData.header.photo} alt="Profil" className="profile-photo" />
        <h1>{cvData.header.nom}</h1>
        <h2>{cvData.header.titre}</h2>
        <div className="contact-links">
          {/* Email باستخدام mailto الصحيحة */}
          <a href={`mailto:${cvData.header.email}`}>
            <i className="fas fa-envelope"></i> Email
          </a>
          <a href={cvData.header.linkedin} target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>
          <a href={cvData.header.github} target="_blank" rel="noreferrer">
            <i className="fab fa-github"></i> GitHub
          </a>
        </div>
      </header>

      {/* 3.2 نبذة عني - À propos */}
      <section className="about">
        <h2>À propos</h2>
        <p>{cvData.apropos}</p>
      </section>

      {/* 3.3 المهارات مع تحريك jQuery */}
      <section className="skills">
        <h2>Compétences</h2>
        {cvData.skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-info">
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>
            <div className="progress-bg">
              <div className="skill-bar" data-level={skill.level}></div>
            </div>
          </div>
        ))}
      </section>

      {/* 3.4 قسم التعليم - Formation */}
      <Formation etudes={cvData.formation} />

      {/* 3.5 المشاريع - Projects */}
      <section className="projects">
        <h2>Mes Projets</h2>
        <div className="projects-grid">
          {cvData.projets.map(proj => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </section>

      {/* 3.6 نموذج الاتصال - Contact Form */}
      <ContactForm />

      <footer className="footer">
        <p>© 2026 {cvData.header.nom} - Tous droits réservés</p>
      </footer>
    </div>
  );
}

export default App;