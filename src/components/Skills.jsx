import React, { useEffect, useRef, useState } from "react";

const Skills = () => {
  const skills = [
    { name: "HTML5", percentage: 95, color: "#ff5722", iconPath: "M12 2L2 5.5L3.5 19L12 22L20.5 19L22 5.5L12 2ZM18.5 17.5L12 19.5L5.5 17.5L4.5 7H19.5L18.5 17.5Z" },
    { name: "CSS3", percentage: 90, color: "#2965f1", iconPath: "M12 2L2 5.5L3.5 19L12 22L20.5 19L22 5.5L12 2ZM18.5 17.5L12 19.5L5.5 17.5L4.5 7H19.5L18.5 17.5Z" },
    { name: "JavaScript", percentage: 85, color: "#f7df1e", iconPath: "M3 3H21V21H3V3ZM12.5 16.5C12.5 15 13.5 14.5 14.5 14.5C15.5 14.5 16 15 16 16.5V19H18V16C18 13.5 16.5 12.5 14.5 12.5C12.5 12.5 11 13.5 11 15.5H12.5ZM7 19H9V12.5H7V19Z" },
    { name: "React JS", percentage: 80, color: "#61dafb", iconPath: "M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12 10.5C11.17 10.5 10.5 11.17 10.5 12C10.5 12.83 11.17 13.5 12 13.5C12.83 13.5 13.5 12.83 13.5 12C13.5 11.17 12.83 10.5 12 10.5Z" },
    { name: "Git", percentage: 75, color: "#f05032", iconPath: "M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM14.5 14.5L12 17L9.5 14.5L11 13V9H13V13L14.5 14.5Z" },
    { name: "Tailwind", percentage: 90, color: "#38bdf8", iconPath: "M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM8 14C6.9 14 6 13.1 6 12C6 10.9 6.9 10 8 10C9.1 10 10 10.9 10 12C10 13.1 9.1 14 8 14ZM16 14C14.9 14 14 13.1 14 12C14 10.9 14.9 10 16 10C17.1 10 18 10.9 18 12C18 13.1 17.1 14 16 14Z" }
  ];

  return (
    <section id="skills" className="skills-wrapper">
      
      {/* Background Elements */}
      <div className="bg-mesh"></div>
      <div className="bg-particles"></div>

      <div className="content-container">
        
        <div className="header-group">
          <h2 className="title">
            Tech <span className="title-glitch" data-text="Arsenal">Arsenal</span>
          </h2>
          <p className="subtitle">High-performance tools for building scalable, responsive, and modern web applications..</p>
        </div>

        <div className="card-grid">
          {skills.map((skill, index) => (
            <HoloCard key={index} skill={skill} index={index} />
          ))}
        </div>
      </div>

      <Styles />
    </section>
  );
};

// --- 3D Holographic Card Component ---
const HoloCard = ({ skill, index }) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Rotation Calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -15; // Max 15deg tilt
    const rotateY = ((x - centerX) / centerX) * 15;

    // Glare Position
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setRotation({ x: rotateX, y: rotateY });
    setGlare({ x: glareX, y: glareY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  // Circular Progress Logic
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

  return (
    <div 
      className="card-perspective" 
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div 
        ref={cardRef}
        className="holo-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
          "--accent": skill.color
        }}
      >
        
        {/* Animated Neon Border */}
        <div className="neon-border"></div>

        {/* Glare Effect */}
        <div 
          className="card-glare"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.3), transparent 50%)`,
            opacity: glare.opacity
          }}
        ></div>

        <div className="card-content">
          {/* Floating Icon */}
          <div className="icon-3d">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d={skill.iconPath} />
            </svg>
            <div className="icon-shadow"></div>
          </div>

          <div className="info-3d">
            <h3>{skill.name}</h3>
            
            {/* Sci-Fi Circular Loader */}
            <div className="hud-loader">
              <svg width="70" height="70">
                <circle className="bg-ring" cx="35" cy="35" r={radius} />
                <circle 
                  className="progress-ring" 
                  cx="35" cy="35" r={radius} 
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="hud-text">{skill.percentage}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- CSS Styles ---
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Outfit:wght@300;500;700&display=swap');

    :root {
      --bg-dark: #030014;
      --card-glass: rgba(20, 20, 35, 0.4);
      --border-glass: rgba(255, 255, 255, 0.1);
    }

    .skills-wrapper {
      position: relative;
      background-color: var(--bg-dark);
      padding: 120px 20px;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: 'Outfit', sans-serif;
      overflow: hidden;
    }

    /* Moving Grid Background */
    .bg-mesh {
      position: absolute; inset: 0;
      background-image: 
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 50px 50px;
      mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      z-index: 0;
      animation: gridMove 20s linear infinite;
    }
    @keyframes gridMove { 0% { transform: translateY(0); } 100% { transform: translateY(50px); } }

    .content-container {
      width: 100%; max-width: 1200px; position: relative; z-index: 10;
    }

    .header-group { text-align: center; margin-bottom: 80px; }
    
    .title {
      font-size: 3.5rem; font-weight: 800; color: #fff; margin: 0;
    }
    
    .title-glitch {
      color: #00d4ff; position: relative; display: inline-block;
    }
    .title-glitch::before {
      content: attr(data-text); position: absolute; left: 2px; text-shadow: -1px 0 #ff00c1; 
      overflow: hidden; animation: glitch 3s infinite linear alternate-reverse;
    }
    @keyframes glitch { 0% { clip: rect(44px, 999px, 56px, 0); } 100% { clip: rect(10px, 999px, 80px, 0); } }

    .subtitle { color: #94a3b8; font-size: 1.1rem; margin-top: 10px; }

    /* Grid */
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 40px;
    }

    /* 3D Card Scene */
    .card-perspective {
      perspective: 1000px;
      opacity: 0; animation: fadeUp 0.8s ease-out forwards;
    }
    @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } from { opacity: 0; transform: translateY(50px); } }

    .holo-card {
      position: relative;
      height: 250px;
      background: var(--card-glass);
      border-radius: 20px;
      border: 1px solid var(--border-glass);
      backdrop-filter: blur(12px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.5);
      transition: transform 0.1s;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      transform-style: preserve-3d;
      overflow: hidden;
      cursor: pointer;
    }

    .holo-card:hover {
      box-shadow: 0 0 30px var(--accent), 0 0 10px var(--accent);
      border-color: rgba(255,255,255,0.3);
    }

    /* Moving Neon Border */
    .neon-border {
      position: absolute; inset: 0;
      background: conic-gradient(from 0deg, transparent 70%, var(--accent));
      animation: spin 4s linear infinite;
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      padding: 1.5px;
      opacity: 0.5;
    }
    .holo-card:hover .neon-border { opacity: 1; animation-duration: 2s; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

    /* Glare Effect */
    .card-glare {
      position: absolute; inset: 0; pointer-events: none; z-index: 5;
      mix-blend-mode: overlay;
    }

    .card-content {
      transform: translateZ(50px); /* Lifts content off card */
      display: flex; flex-direction: column; align-items: center; gap: 20px;
      z-index: 10;
    }

    /* 3D Icon */
    .icon-3d {
      width: 70px; height: 70px;
      display: flex; align-items: center; justify-content: center;
      color: var(--accent);
      filter: drop-shadow(0 0 10px var(--accent));
      transition: 0.3s;
      position: relative;
    }
    .icon-3d svg { width: 100%; height: 100%; }
    .holo-card:hover .icon-3d { transform: translateZ(30px) scale(1.1); filter: drop-shadow(0 0 20px var(--accent)); }

    /* Icon Shadow */
    .icon-shadow {
      position: absolute; bottom: -20px; width: 40px; height: 10px;
      background: var(--accent); filter: blur(15px); opacity: 0.4;
      transform: rotateX(90deg);
    }

    .info-3d { text-align: center; }
    .info-3d h3 { font-size: 1.5rem; font-weight: 700; color: #fff; margin-bottom: 15px; }

    /* HUD Loader */
    .hud-loader {
      position: relative; width: 70px; height: 70px;
      display: flex; align-items: center; justify-content: center;
    }
    .hud-loader svg { transform: rotate(-90deg); }
    .bg-ring {
      fill: none; stroke: rgba(255,255,255,0.1); stroke-width: 6;
    }
    .progress-ring {
      fill: none; stroke: var(--accent); stroke-width: 6; stroke-linecap: round;
      transition: stroke-dashoffset 1.5s ease-in-out;
      filter: drop-shadow(0 0 5px var(--accent));
    }
    .hud-text {
      position: absolute; font-family: 'Orbitron', sans-serif;
      font-size: 0.85rem; color: #fff; font-weight: bold;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .title { font-size: 2.5rem; }
      .card-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
      .holo-card { height: 220px; }
    }
    @media (max-width: 480px) {
      .card-grid { grid-template-columns: 1fr; }
    }
  `}</style>
);

export default Skills;