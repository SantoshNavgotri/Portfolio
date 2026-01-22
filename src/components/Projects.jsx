import React from "react";

function Projects() {
    const projectData = [
        {
          title: "Amazon Clone",
          category: "E-Commerce",
          desc: "E-commerce UI inspired by Amazon with product listings, cart functionality, and responsive design.",
          tech: ["React JS", "Firebase", "Stripe"],
          image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
          liveLink: "https://github.com/soniji203/Amazon_Clone",
          codeLink: "https://github.com/soniji203/Amazon_Clone",
          color: "#ff9900",
        },
        {
          title: "Blinkit Clone",
          category: "Quick Commerce",
          desc: "Quick commerce web app with product browsing, cart management, and fast UI updates.",
          tech: ["React JS", "Redux"],
          image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop",
          liveLink: "#",
          codeLink: "#",
          color: "#f8cb46",
        },
        {
          title: "Tour & Travel Website",
          category: "Travel Platform",
          desc: "A responsive tour and travel booking website with destination listings, inquiry forms, and admin management.",
          tech: ["MERN Stack", "React.js", "MongoDB"],
          image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1000&auto=format&fit=crop",
          liveLink: "#",
          codeLink: "#",
          color: "#20c997",
        },
        {
          title: "Student Management System",
          category: "Admin Dashboard",
          desc: "MERN-based student management system with CRUD operations, authentication, and role-based access.",
          tech: ["MERN Stack", "Node.js", "Express", "MongoDB"],
          image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1000&auto=format&fit=crop",
          liveLink: "#",
          codeLink: "#",
          color: "#0d6efd",
        },
        {
          title: "Smart Calculator",
          category: "Utility Tool",
          desc: "A modern calculator application built with React featuring clean UI and real-time calculations.",
          tech: ["JavaScript", "React", "CSS Grid"],
          image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=1000&auto=format&fit=crop",
          liveLink: "#",
          codeLink: "#",
          color: "#00d4ff",
        },
        {
        title: "Meesho Clone",
        category: "Social Commerce",
        desc: "MERN-based reselling platform with authentication, product management, and scalable backend.",
        tech: ["MERN Stack", "JWT Auth", "Node.js"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
        liveLink: "#",
        codeLink: "#",
        color: "#d63384",
      }
    ];


  return (
    <>
      <section id="projects" className="projects-section">
        
        {/* --- BACKGROUND GLOWS --- */}
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>

        <div className="container">
          
          <div className="header-box">
            <span className="subtitle">My Portfolio</span>
            <h2 className="section-title">Selected <span className="highlight">Works</span></h2>
            <p className="description">Explore projects built with passion and precision.</p>
          </div>

          <div className="projects-grid">
            {projectData.map((project, index) => (
              <div 
                key={index} 
                className="project-card"
                style={{ "--theme-color": project.color }}
              >
                
                {/* 1. Image Container */}
                <div className="image-wrapper">
                  <div className="glow-bg"></div>
                  <img src={project.image} alt={project.title} />
                  
                  {/* Floating Action Buttons */}
                  <div className="action-buttons">
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn live">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                    <a href={project.codeLink} target="_blank" rel="noreferrer" className="btn code">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                    </a>
                  </div>
                </div>

                {/* 2. Text Content */}
                <div className="text-content">
                  <span className="category">{project.category}</span>
                  <h3 className="title">{project.title}</h3>
                  <p className="desc">{project.desc}</p>
                  
                  <div className="tags">
                    {project.tech.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- CSS STYLES --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;700&display=swap');

        .projects-section {
          position: relative;
          padding: 120px 20px;
          background-color: #030014; /* Deep Space Black */
          color: #fff;
          font-family: 'Outfit', sans-serif;
          overflow: hidden;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* --- BACKGROUND ORBS --- */
        .bg-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.2;
          z-index: 0;
        }
        .orb-1 { width: 500px; height: 500px; background: #7000ff; top: -100px; left: -100px; }
        .orb-2 { width: 600px; height: 600px; background: #00d4ff; bottom: -200px; right: -200px; }

        /* --- HEADER --- */
        .header-box { margin-bottom: 80px; text-align: center; }
        .subtitle { font-size: 0.9rem; color: #00d4ff; text-transform: uppercase; letter-spacing: 2px; font-weight: 600; display: block; margin-bottom: 10px; }
        .section-title { font-size: 4rem; font-weight: 700; margin-bottom: 15px; line-height: 1; }
        .highlight { color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.5); }
        .description { font-size: 1.2rem; color: #94a3b8; max-width: 500px; margin: 0 auto; }

        /* --- GRID --- */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 50px;
        }

        /* --- CARD DESIGN --- */
        .project-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          overflow: hidden;
          transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-10px);
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255,255,255,0.1);
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
        }

        /* --- IMAGE SECTION --- */
        .image-wrapper {
          position: relative;
          height: 240px;
          overflow: hidden;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .image-wrapper img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.6s ease;
        }
        .project-card:hover img { transform: scale(1.1); }

        .glow-bg {
          position: absolute; inset: 0;
          background: radial-gradient(circle at center, var(--theme-color), transparent 70%);
          opacity: 0;
          transition: 0.4s;
          mix-blend-mode: overlay;
          z-index: 1;
        }
        .project-card:hover .glow-bg { opacity: 0.4; }

        /* Floating Buttons */
        .action-buttons {
          position: absolute; top: 15px; right: 15px;
          display: flex; gap: 10px; opacity: 0;
          transform: translateY(-10px);
          transition: 0.3s;
          z-index: 10;
        }
        .project-card:hover .action-buttons { opacity: 1; transform: translateY(0); }

        .btn {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(5px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.1);
          transition: 0.2s;
        }
        .btn:hover { background: var(--theme-color); color: #000; transform: scale(1.1); }

        /* --- TEXT CONTENT --- */
        .text-content { padding: 30px; display: flex; flex-direction: column; flex-grow: 1; }

        .category {
          font-size: 0.8rem; color: var(--theme-color);
          text-transform: uppercase; letter-spacing: 1px; font-weight: 700;
          margin-bottom: 10px;
        }

        .title { font-size: 1.8rem; margin-bottom: 10px; font-weight: 700; }
        
        .desc { font-size: 1rem; color: #94a3b8; line-height: 1.6; margin-bottom: 25px; flex-grow: 1; }

        .tags { display: flex; flex-wrap: wrap; gap: 10px; }
        
        .tag {
          font-size: 0.8rem;
          padding: 6px 14px;
          background: rgba(255,255,255,0.05);
          border-radius: 20px;
          color: #cbd5e1;
          border: 1px solid rgba(255,255,255,0.05);
          transition: 0.3s;
        }
        .project-card:hover .tag { border-color: var(--theme-color); color: #fff; }

        /* --- RESPONSIVE --- */
        @media (max-width: 768px) {
          .section-title { font-size: 2.5rem; }
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}

export default Projects;