import { useEffect, useRef, useState } from "react";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Scroll Detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="about" className="about-section" ref={sectionRef}>
        
        {/* Animated Grid Background */}
        <div className="grid-bg"></div>
        <div className="particles"></div>

        <div className={`about-container ${isVisible ? "animate-in" : ""}`}>
          
          {/* --- LEFT: 3D HOLOGRAPHIC CUBE --- */}
          <div className="cube-wrapper">
            <div className="cube-container">
              <div className="cube">
                <div className="face front"><img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" /></div>
                <div className="face back"><img src="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" alt="JS" /></div>
                <div className="face right"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" /></div>
                <div className="face left"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" /></div>
                <div className="face top"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" /></div>
                <div className="face bottom"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node" /></div>
              </div>
            </div>
            
            {/* Hologram Base */}
            <div className="holo-base"></div>
            <div className="holo-light"></div>
          </div>

          {/* --- RIGHT: TEXT CONTENT --- */}
          <div className="content-wrapper">
            <h4 className="top-tag">Who Am I?</h4>
            
            <h2 className="main-heading">
              Building The <br/>
              <span className="glitch-text" data-text="Future Web">Future Web</span>
            </h2>

            <p className="bio-text">
            I am a passionate Frontend Developer specializing in React and modern UI engineering. I design and develop scalable, high-performance, and user-centric web applications that combine clean architecture with intuitive experiences.
            </p>

            {/* Modern Stats */}
            <div className="stats-grid">
              <div className="stat-box">
                <h3>1+</h3>
                <p>Years Coding</p>
              </div>
              <div className="stat-box">
                <h3>10+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-box">
                <h3>100%</h3>
                <p>Passion</p>
              </div>
            </div>

            {/* Button */}
            <div className="btn-container">
              <a href="#contact" className="cyber-btn">
                Connect With Me
                <span className="glitch-effect"></span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* --- CSS STYLES --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Outfit:wght@300;500;700&display=swap');

        :root {
          --bg-color: #020617;
          --neon-blue: #00f3ff;
          --neon-purple: #bc13fe;
        }

        * { box-sizing: border-box; }

        .about-section {
          background-color: var(--bg-color);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 20px;
          position: relative;
          overflow: hidden;
          color: #fff;
          font-family: 'Outfit', sans-serif;
        }

        /* --- BACKGROUND --- */
        .grid-bg {
          position: absolute; inset: 0;
          background-image: 
            linear-gradient(rgba(0, 243, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 243, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(circle, black 40%, transparent 80%);
          z-index: 0;
        }

        /* --- LAYOUT --- */
        .about-container {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          max-width: 1200px;
          width: 100%;
          z-index: 2;
          opacity: 0; transform: translateY(50px);
          transition: 1s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .about-container.animate-in { opacity: 1; transform: translateY(0); }

        /* --- 3D CUBE ANIMATION --- */
        .cube-wrapper {
          position: relative;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          height: 400px; perspective: 1000px;
        }

        .cube-container {
          width: 150px; height: 150px;
          transform-style: preserve-3d;
          animation: spinCube 15s infinite linear;
        }

        .cube {
          position: relative; width: 100%; height: 100%;
          transform-style: preserve-3d;
        }

        .face {
          position: absolute; width: 150px; height: 150px;
          background: rgba(0, 243, 255, 0.1);
          border: 2px solid var(--neon-blue);
          display: flex; align-items: center; justify-content: center;
          font-size: 3rem; color: white;
          box-shadow: 0 0 20px rgba(0, 243, 255, 0.2);
        }
        .face img { width: 80px; height: 80px; filter: drop-shadow(0 0 10px var(--neon-blue)); }

        .front  { transform: translateZ(75px); }
        .back   { transform: rotateY(180deg) translateZ(75px); }
        .right  { transform: rotateY(90deg) translateZ(75px); }
        .left   { transform: rotateY(-90deg) translateZ(75px); }
        .top    { transform: rotateX(90deg) translateZ(75px); }
        .bottom { transform: rotateX(-90deg) translateZ(75px); }

        @keyframes spinCube {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }

        /* Hologram Base */
        .holo-base {
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(0,243,255,0.2) 0%, transparent 70%);
          border-radius: 50%;
          transform: rotateX(70deg) translateY(100px);
          filter: blur(10px);
          animation: pulseBase 2s infinite;
        }
        .holo-light {
          position: absolute; bottom: 50px;
          width: 2px; height: 150px;
          background: linear-gradient(to top, var(--neon-blue), transparent);
          opacity: 0.5;
        }

        @keyframes pulseBase {
          0%, 100% { opacity: 0.5; transform: rotateX(70deg) translateY(100px) scale(1); }
          50% { opacity: 0.8; transform: rotateX(70deg) translateY(100px) scale(1.1); }
        }

        /* --- RIGHT CONTENT --- */
        .content-wrapper { display: flex; flex-direction: column; justify-content: center; }
        .top-tag { color: var(--neon-blue); font-family: 'Orbitron', sans-serif; letter-spacing: 2px; margin-bottom: 10px; text-transform: uppercase;}
        
        .main-heading { font-size: 3.5rem; line-height: 1.1; font-weight: 800; margin-bottom: 25px; }
        
        .glitch-text {
          position: relative; color: #fff;
        }
        .glitch-text::before, .glitch-text::after {
          content: attr(data-text); position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: var(--bg-color);
        }
        .glitch-text::before { left: 2px; text-shadow: -1px 0 red; clip: rect(44px, 450px, 56px, 0); animation: glitch 3s infinite linear alternate-reverse; }
        .glitch-text::after { left: -2px; text-shadow: -1px 0 blue; clip: rect(44px, 450px, 56px, 0); animation: glitch 2s infinite linear alternate-reverse; }
        
        @keyframes glitch {
          0% { clip: rect(38px, 9999px, 81px, 0); }
          20% { clip: rect(10px, 9999px, 50px, 0); }
          40% { clip: rect(60px, 9999px, 10px, 0); }
          60% { clip: rect(80px, 9999px, 90px, 0); }
          80% { clip: rect(20px, 9999px, 60px, 0); }
          100% { clip: rect(50px, 9999px, 30px, 0); }
        }

        .bio-text { color: #aaa; font-size: 1.1rem; line-height: 1.8; margin-bottom: 35px; max-width: 90%; }
        .bio-text strong { color: var(--neon-blue); }

        /* Stats Grid */
        .stats-grid { display: flex; gap: 30px; margin-bottom: 40px; }
        .stat-box { text-align: left; }
        .stat-box h3 { font-family: 'Orbitron'; font-size: 2rem; color: #fff; margin: 0; }
        .stat-box p { font-size: 0.9rem; color: #888; text-transform: uppercase; letter-spacing: 1px; }

        /* Cyber Button */
        .cyber-btn {
          position: relative; padding: 15px 30px;
          background: transparent; color: var(--neon-blue);
          text-decoration: none; font-family: 'Orbitron'; font-weight: 700;
          text-transform: uppercase; letter-spacing: 2px;
          border: 1px solid var(--neon-blue);
          transition: 0.3s;
          overflow: hidden;
          display: inline-block;
        }
        .cyber-btn:hover { background: var(--neon-blue); color: #000; box-shadow: 0 0 20px var(--neon-blue); }

        /* --- RESPONSIVE --- */
        @media (max-width: 900px) {
          .about-container { grid-template-columns: 1fr; text-align: center; gap: 60px; }
          .cube-wrapper { height: 300px; transform: scale(0.8); }
          .stats-grid { justify-content: center; }
          .bio-text { margin: 0 auto 30px; }
        }
      `}</style>
    </>
  );
}

export default About;