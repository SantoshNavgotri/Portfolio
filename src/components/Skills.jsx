import React, { useEffect, useRef, useState } from "react";

const Skills = () => {

  const skills = [
  {
    name: "HTML5",
    percentage: 95,
    color: "#ff5722",
    iconPath: "M12 2L2 5.5L3.5 19L12 22L20.5 19L22 5.5L12 2Z"
  },
  {
    name: "CSS3",
    percentage: 90,
    color: "#2965f1",
    iconPath: "M12 2L2 5.5L3.5 19L12 22L20.5 19L22 5.5L12 2Z"
  },
  {
    name: "JavaScript",
    percentage: 88,
    color: "#f7df1e",
    iconPath: "M3 3H21V21H3V3Z"
  },
  {
    name: "React.js",
    percentage: 85,
    color: "#61dafb",
    iconPath: "M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2Z"
  },
  {
    name: "Node.js",
    percentage: 80,
    color: "#3c873a",
    iconPath: "M12 2L21 7V17L12 22L3 17V7L12 2Z"
  },
  {
    name: "Express.js",
    percentage: 75,
    color: "#000000",
    iconPath: "M4 12H20"
  },
  {
    name: "MongoDB",
    percentage: 78,
    color: "#4db33d",
    iconPath: "M12 2C10 6 8 10 8 14C8 18 12 22 12 22C12 22 16 18 16 14C16 10 14 6 12 2Z"
  },
  {
    name: "Git",
    percentage: 75,
    color: "#f05032",
    iconPath: "M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2Z"
  },
  {
    name: "Tailwind CSS",
    percentage: 85,
    color: "#38bdf8",
    iconPath: "M12 6C9 6 7 8 7 11C7 14 9 16 12 16C15 16 17 14 17 11C17 8 15 6 12 6Z"
  }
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