// import React from "react";

// function Projects() {
//   const projectData = [
//     {
//       title: "Amazon Clone",
//       category: "E-Commerce",
//       desc: "Full-stack replica with Stripe payments, real-time database, and user authentication.",
//       tech: ["React", "Firebase", "Stripe"],
//       image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
//       liveLink: "https://github.com/soniji203/Amazon_Clone",
//       codeLink: "#",
//       color: "#ff9900",
//     },
//     {
//       title: "Blinkit Clone",
//       category: "Quick Commerce",
//       desc: "Hyper-local delivery simulation with geolocation logic and rapid inventory updates.",
//       tech: ["React", "Redux", "Tailwind"],
//       image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop",
//       liveLink: "#",
//       codeLink: "#",
//       color: "#f8cb46",
//     },
//     {
//       title: "Meesho Clone",
//       category: "Social Commerce",
//       desc: "Scalable reselling platform with product catalog sharing and supplier dashboards.",
//       tech: ["MERN Stack", "JWT", "Node"],
//       image: "https://images.unsplash.com/photo-1472851294608-4155f2118c03?q=80&w=1000&auto=format&fit=crop",
//       liveLink: "#",
//       codeLink: "#",
//       color: "#d63384",
//     },
//     {
//       title: "Smart Calculator",
//       category: "Utility Tool",
//       desc: "Neumorphic design calculator with history tracking and complex computations.",
//       tech: ["JavaScript", "CSS Grid", "React"],
//       image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=1000&auto=format&fit=crop",
//       liveLink: "#",
//       codeLink: "#",
//       color: "#00d4ff",
//     }
//   ];

//   return (
//     <>
//       <section id="projects" className="projects-section">
        
//         {/* --- MOVING BACKGROUND TEXT (Marquee) --- */}
//         <div className="marquee-container">
//           <div className="marquee-text">
//             FEATURED WORK • SELECTED PROJECTS • INNOVATION • CODE • DESIGN • 
//             FEATURED WORK • SELECTED PROJECTS • INNOVATION • CODE • DESIGN •
//           </div>
//         </div>

//         <div className="container">
          
//           <div className="header-box">
//             <h2 className="section-title">
//               Crafted with <span className="gradient-text">Excellence</span>
//             </h2>
//             <p className="section-desc">
//               Transforming ideas into digital reality.
//             </p>
//           </div>

//           <div className="projects-grid">
//             {projectData.map((project, index) => (
//               <div 
//                 key={index} 
//                 className="card-wrapper"
//                 style={{ "--accent": project.color, animationDelay: `${index * 0.2}s` }}
//               >
//                 <div className="project-card">
                  
//                   {/* Holographic Border */}
//                   <div className="holo-border"></div>

//                   <div className="card-inner">
//                     {/* Image */}
//                     <div className="image-box">
//                       <div className="overlay"></div>
//                       <img src={project.image} alt={project.title} />
                      
//                       <div className="floating-links">
//                         <a href={project.liveLink} target="_blank" rel="noreferrer" className="link-btn">
//                           View Live ↗
//                         </a>
//                         <a href={project.codeLink} target="_blank" rel="noreferrer" className="link-btn code">
//                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
//                         </a>
//                       </div>
//                     </div>

//                     {/* Content */}
//                     <div className="content-box">
//                       <div className="meta-tag">{project.category}</div>
//                       <h3 className="title">{project.title}</h3>
//                       <p className="desc">{project.desc}</p>
                      
//                       <div className="tech-row">
//                         {project.tech.map((t, i) => (
//                           <span key={i} className="pill">{t}</span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* --- CSS STYLES --- */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;700;900&display=swap');

//         .projects-section {
//           position: relative;
//           padding: 120px 20px;
//           background-color: #050505;
//           color: #fff;
//           font-family: 'Outfit', sans-serif;
//           overflow: hidden;
//         }

//         .container {
//           max-width: 1250px;
//           margin: 0 auto;
//           position: relative;
//           z-index: 2;
//         }

//         /* --- MARQUEE BACKGROUND --- */
//         .marquee-container {
//           position: absolute;
//           top: 50px;
//           left: 0;
//           width: 100%;
//           overflow: hidden;
//           opacity: 0.03;
//           pointer-events: none;
//           z-index: 0;
//         }
//         .marquee-text {
//           font-size: 8rem;
//           font-weight: 900;
//           white-space: nowrap;
//           animation: scrollText 30s linear infinite;
//         }
//         @keyframes scrollText { from { transform: translateX(0); } to { transform: translateX(-50%); } }

//         /* --- HEADER --- */
//         .header-box { text-align: center; margin-bottom: 80px; position: relative; z-index: 2; }
        
//         .section-title {
//           font-size: 3.5rem;
//           font-weight: 800;
//           line-height: 1.1;
//           margin-bottom: 10px;
//         }
//         .gradient-text {
//           background: linear-gradient(135deg, #fff 0%, #00d4ff 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }
//         .section-desc { color: #888; font-size: 1.2rem; }

//         /* --- GRID --- */
//         .projects-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
//           gap: 60px;
//         }

//         /* --- 3D CARD WRAPPER --- */
//         .card-wrapper {
//           opacity: 0;
//           animation: fadeUp 0.8s ease-out forwards;
//           perspective: 1000px; /* Enables 3D */
//         }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(50px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .project-card {
//           position: relative;
//           background: #0a0a0a;
//           border-radius: 24px;
//           padding: 3px; /* Creates space for holographic border */
//           transition: transform 0.5s ease;
//           transform-style: preserve-3d;
//         }

//         .project-card:hover {
//           transform: translateY(-10px) rotateX(2deg) rotateY(2deg);
//           box-shadow: 0 20px 50px -10px rgba(0,0,0,0.7);
//         }

//         /* Holographic Border Animation */
//         .holo-border {
//           position: absolute; inset: 0; border-radius: 24px;
//           background: linear-gradient(45deg, transparent, var(--accent), transparent);
//           z-index: 0;
//           animation: borderSpin 4s linear infinite;
//           opacity: 0.3;
//         }
//         .project-card:hover .holo-border { opacity: 1; }

//         @keyframes borderSpin {
//           0% { background-position: 0% 50%; }
//           100% { background-position: 100% 50%; }
//         }

//         .card-inner {
//           background: #0f0f11;
//           border-radius: 22px;
//           overflow: hidden;
//           position: relative;
//           z-index: 1;
//           height: 100%;
//           display: flex; flex-direction: column;
//         }

//         /* --- IMAGE AREA --- */
//         .image-box {
//           height: 240px;
//           position: relative;
//           overflow: hidden;
//         }
        
//         .image-box img {
//           width: 100%; height: 100%; object-fit: cover;
//           transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
//         }
        
//         .project-card:hover img { transform: scale(1.1); }

//         .overlay {
//           position: absolute; inset: 0;
//           background: linear-gradient(to bottom, transparent 0%, #0f0f11 100%);
//           z-index: 1;
//         }

//         /* Floating Links */
//         .floating-links {
//           position: absolute; top: 20px; right: 20px;
//           display: flex; gap: 10px; z-index: 10;
//           opacity: 0; transform: translateY(-10px);
//           transition: 0.3s;
//         }
//         .project-card:hover .floating-links { opacity: 1; transform: translateY(0); }

//         .link-btn {
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(10px);
//           color: #fff;
//           text-decoration: none;
//           padding: 8px 16px;
//           border-radius: 50px;
//           font-size: 0.85rem;
//           font-weight: 600;
//           border: 1px solid rgba(255,255,255,0.2);
//           transition: 0.2s;
//           display: flex; align-items: center;
//         }
//         .link-btn:hover { background: var(--accent); color: #000; border-color: var(--accent); }
        
//         .link-btn.code { padding: 8px; }

//         /* --- CONTENT --- */
//         .content-box { padding: 30px; flex-grow: 1; display: flex; flex-direction: column; }

//         .meta-tag {
//           color: var(--accent);
//           font-size: 0.75rem; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;
//           margin-bottom: 10px;
//         }

//         .title { font-size: 1.8rem; font-weight: 700; margin-bottom: 12px; color: #fff; }
        
//         .desc {
//           font-size: 1rem; color: #94a3b8; line-height: 1.6;
//           margin-bottom: 25px; flex-grow: 1;
//         }

//         .tech-row { display: flex; flex-wrap: wrap; gap: 10px; }
        
//         .pill {
//           font-size: 0.8rem;
//           background: rgba(255,255,255,0.03);
//           border: 1px solid rgba(255,255,255,0.1);
//           padding: 6px 14px;
//           border-radius: 20px;
//           color: #cbd5e1;
//           transition: 0.3s;
//         }
        
//         .project-card:hover .pill { border-color: var(--accent); color: #fff; }

//         /* --- RESPONSIVE --- */
//         @media (max-width: 768px) {
//           .section-title { font-size: 2.5rem; }
//           .marquee-text { font-size: 4rem; }
//           .projects-grid { grid-template-columns: 1fr; }
//         }
//       `}</style>
//     </>
//   );
// }

// export default Projects;


import React from "react";

function Projects() {
  const projectData = [
    {
      title: "Amazon Clone",
      category: "Full Stack Commerce",
      desc: "A powerful e-commerce platform featuring real-time database, secure Stripe payments, and dynamic cart management.",
      tech: ["React JS", "Firebase", "Stripe"],
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      liveLink: "https://github.com/soniji203/Amazon_Clone",
      codeLink: "#",
      color: "#ff9900", // Amazon Orange
    },
    {
      title: "Blinkit Clone",
      category: "Quick Commerce",
      desc: "Hyper-local delivery simulation with geolocation tracking and ultra-fast inventory updates.",
      tech: ["React JS", "Redux", "Maps API"],
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop",
      liveLink: "#",
      codeLink: "#",
      color: "#f8cb46", // Blinkit Yellow
    },
    {
      title: "Meesho Clone",
      category: "Social Reselling",
      desc: "A mobile-first reselling platform designed for scalability, featuring catalog sharing and supplier dashboards.",
      tech: ["MERN Stack", "JWT Auth", "Node"],
      image: "https://images.unsplash.com/photo-1472851294608-4155f2118c03?q=80&w=1000&auto=format&fit=crop",
      liveLink: "#",
      codeLink: "#",
      color: "#d63384", // Meesho Pink
    },
    {
      title: "Smart Calculator",
      category: "Utility Tool",
      desc: "An advanced neumorphic calculator with history memory and instant mathematical computations.",
      tech: ["JavaScript", "CSS Grid", "React"],
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=1000&auto=format&fit=crop",
      liveLink: "#",
      codeLink: "#",
      color: "#00d4ff", // Cyan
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