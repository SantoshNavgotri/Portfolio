// import React, { useState, useEffect } from "react";
// import image from "../ass/dev.jpeg";
// // Resume Import (Make sure file exists in src/ass/resume.pdf)
// import resumePDF from "../ass/Dev_Soni_Resume.pdf"; 

// const skills = [
//   { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
//   { name: "JS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
//   { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
//   { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
//   { name: "Tailwind", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
//   { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
//   { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
//   { name: "VSCode", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
// ];

// const loops = ["Dev Soni Ji", "A Frontend Developer", "A React.js Developer", "A UI-UX Designer"];

// function Hero() {
//   const [text, setText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [loopNum, setLoopNum] = useState(0);
//   const [typingSpeed, setTypingSpeed] = useState(100);
//   const [showResume, setShowResume] = useState(false); // Modal State

//   useEffect(() => {
//     const handleTyping = () => {
//       const i = loopNum % loops.length;
//       const fullText = loops[i];
//       setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
//       setTypingSpeed(isDeleting ? 40 : 100);
//       if (!isDeleting && text === fullText) { setTimeout(() => setIsDeleting(true), 1500); }
//       else if (isDeleting && text === "") { setIsDeleting(false); setLoopNum(loopNum + 1); }
//     };
//     const timer = setTimeout(handleTyping, typingSpeed);
//     return () => clearTimeout(timer);
//   }, [text, isDeleting, loopNum, typingSpeed]);

//   return (
//     <>
//       <section id="home" className="hero-section">
//         <div className="aurora-bg"></div>
//         <div className="stars"></div>

//         <div className="hero-container">
//           <div className="hero-content">
//             <div className="glass-badge"><span className="dot"></span> Available for Work</div>
//             <h1 className="main-title">Hello, I am <br /><span className="typing-wrapper">{text}<span className="cursor">|</span></span></h1>
//             <p className="hero-desc">Building responsive and interactive web experiences using <strong>HTML, CSS, JavaScript, and React</strong>.</p>
            
//             <div className="cta-group">
//               {/* Download CV Button */}
//               <button className="btn-glow" onClick={() => setShowResume(true)}>
//                 <span className="btn-text">View & Download CV</span>
//                 <div className="shine"></div>
//               </button>
//             </div>
//           </div>

//           <div className="hero-visual">
//             <div className="orbit-system">
//               <div className="profile-container">
//                 <img src={image} alt="Dev Soni" className="profile-img" />
//                 <div className="scan-line"></div>
//               </div>
//               <div className="orbit orbit-1">{skills.slice(0, 4).map((skill, index) => (<div key={index} className="planet-box" style={{ transform: `rotate(${index * 90}deg)` }}><div className="planet-icon" style={{ transform: `rotate(-${index * 90}deg)` }}><img src={skill.src} alt={skill.name} /></div></div>))}</div>
//               <div className="orbit orbit-2">{skills.slice(4, 8).map((skill, index) => (<div key={index} className="planet-box" style={{ transform: `rotate(${index * 90 + 45}deg)` }}><div className="planet-icon" style={{ transform: `rotate(-${index * 90 + 45}deg)` }}><img src={skill.src} alt={skill.name} /></div></div>))}</div>
//             </div>
//           </div>
//         </div>

//         {/* Scroll Icon */}
//         <div className="scroll-icon"><div className="scroll-wheel"></div></div>

//         {/* --- PREMIUM RESUME MODAL --- */}
//         {showResume && (
//           <div className="modal-backdrop" onClick={() => setShowResume(false)}>
//             <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
              
//               <div className="modal-header">
//                 <h3>My Resume</h3>
//                 <button className="close-icon" onClick={() => setShowResume(false)}>✕</button>
//               </div>

//               <div className="modal-body">
//                 {/* PDF Viewer (Embed) */}
//                 <iframe src={resumePDF} className="pdf-frame" title="Resume"></iframe>
                
//                 {/* Fallback for mobile (if iframe doesn't load well) */}
//                 <div className="mobile-pdf-link">
//                   <p>Preview not available on small screens.</p>
//                   <a href={resumePDF} target="_blank" rel="noreferrer" className="btn-primary">Open PDF</a>
//                 </div>
//               </div>

//               <div className="modal-footer">
//                 <button className="btn-secondary" onClick={() => setShowResume(false)}>Close</button>
//                 <a href={resumePDF} download="Dev_Soni_Resume.pdf" className="btn-primary download-btn">
//                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
//                   Download PDF
//                 </a>
//               </div>

//             </div>
//           </div>
//         )}

//       </section>

//       {/* --- CSS STYLES --- */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap');
//         :root { --bg: #030712; --primary: #3b82f6; --accent: #a855f7; --text: #f8fafc; --glass: rgba(255, 255, 255, 0.05); --border: rgba(255, 255, 255, 0.1); }
//         .hero-section { position: relative; min-height: 100vh; background-color: var(--bg); font-family: 'Outfit', sans-serif; color: var(--text); display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 80px 20px; }
//         .aurora-bg { position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15), transparent 50%), radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.15), transparent 40%); animation: aurora 15s linear infinite; z-index: 0; }
//         @keyframes aurora { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
//         .hero-container { display: flex; align-items: center; justify-content: space-between; width: 100%; max-width: 1200px; position: relative; z-index: 10; gap: 40px; }
//         .hero-content { flex: 1.2; }
//         .glass-badge { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; background: var(--glass); border: 1px solid var(--border); border-radius: 50px; font-size: 0.85rem; color: #94a3b8; margin-bottom: 25px; backdrop-filter: blur(10px); }
//         .dot { width: 6px; height: 6px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 10px #22c55e; }
//         .main-title { font-size: 4rem; font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
//         .typing-wrapper { background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 4.5rem; }
//         .cursor { display: inline-block; width: 4px; height: 50px; background: var(--primary); margin-left: 5px; animation: blink 1s infinite; vertical-align: middle; }
//         @keyframes blink { 50% { opacity: 0; } }
//         .hero-desc { font-size: 1.15rem; color: #94a3b8; line-height: 1.6; max-width: 550px; margin-bottom: 40px; }
//         .btn-glow { position: relative; padding: 14px 32px; background: #fff; color: #000; font-weight: 700; border-radius: 12px; border: none; cursor: pointer; transition: 0.3s; overflow: hidden; }
//         .btn-glow:hover { transform: translateY(-2px); box-shadow: 0 0 30px rgba(59, 130, 246, 0.6); }
//         .shine { position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent); transition: 0.5s; }
//         .btn-glow:hover .shine { left: 100%; }
        
//         .hero-visual { flex: 1; display: flex; justify-content: center; perspective: 1000px; }
//         .orbit-system { width: 500px; height: 500px; position: relative; display: flex; justify-content: center; align-items: center; }
//         .profile-container { width: 220px; height: 220px; border-radius: 50%; position: relative; z-index: 20; background: #111; border: 2px solid rgba(255,255,255,0.2); box-shadow: 0 0 50px rgba(59, 130, 246, 0.3); overflow: hidden; }
//         .profile-img { width: 100%; height: 100%; object-fit: cover; }
//         .orbit { position: absolute; border-radius: 50%; border: 1px dashed var(--border); }
//         .orbit-1 { width: 340px; height: 340px; animation: spin 25s linear infinite; }
//         .orbit-2 { width: 500px; height: 500px; animation: spin 35s linear infinite reverse; opacity: 0.6; }
//         @keyframes spin { 100% { transform: rotate(360deg); } }
//         .planet-box { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }
//         .planet-icon { position: absolute; top: -24px; left: 50%; margin-left: -24px; width: 48px; height: 48px; background: rgba(15, 23, 42, 0.9); border: 1px solid var(--border); border-radius: 50%; display: flex; justify-content: center; align-items: center; box-shadow: 0 4px 15px rgba(0,0,0,0.5); animation: fixRotate 25s linear infinite; }
//         .planet-icon img { width: 26px; }
//         @keyframes fixRotate { 100% { transform: rotate(-360deg); } }

//         /* --- MODAL STYLES (NEW) --- */
//         .modal-backdrop {
//           position: fixed; top: 0; left: 0; width: 100%; height: 100%;
//           background: rgba(0, 0, 0, 0.8);
//           backdrop-filter: blur(8px); /* Glass Blur */
//           display: flex; justify-content: center; align-items: center;
//           z-index: 10000;
//           animation: fadeIn 0.3s ease-out;
//         }
//         @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

//         .resume-modal {
//           background: #0f172a; /* Slate 900 */
//           width: 90%; max-width: 900px; height: 85vh;
//           border-radius: 16px;
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
//           display: flex; flex-direction: column;
//           overflow: hidden;
//           animation: slideUp 0.3s ease-out;
//         }
//         @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

//         .modal-header {
//           padding: 20px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);
//           display: flex; justify-content: space-between; align-items: center;
//           background: rgba(255,255,255,0.02);
//         }
//         .modal-header h3 { font-size: 1.5rem; color: #fff; margin: 0; }
//         .close-icon { background: none; border: none; color: #aaa; font-size: 1.5rem; cursor: pointer; transition: 0.2s; }
//         .close-icon:hover { color: #fff; }

//         .modal-body {
//           flex: 1; background: #1e293b; padding: 0; overflow: hidden; position: relative;
//         }
//         .pdf-frame { width: 100%; height: 100%; border: none; }
        
//         .mobile-pdf-link { display: none; text-align: center; padding: 50px; color: #ccc; }

//         .modal-footer {
//           padding: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1);
//           display: flex; justify-content: flex-end; gap: 15px;
//           background: rgba(255,255,255,0.02);
//         }

//         .btn-primary {
//           background: #3b82f6; color: #fff; padding: 10px 24px; border-radius: 8px;
//           font-weight: 600; text-decoration: none; display: flex; align-items: center; gap: 8px;
//           transition: 0.3s;
//         }
//         .btn-primary:hover { background: #2563eb; transform: translateY(-2px); }
        
//         .btn-secondary {
//           background: transparent; color: #ccc; padding: 10px 24px; border-radius: 8px;
//           border: 1px solid #334155; cursor: pointer; transition: 0.3s;
//         }
//         .btn-secondary:hover { border-color: #fff; color: #fff; }

//         @media (max-width: 768px) {
//           .pdf-frame { display: none; } /* Hide iframe on mobile */
//           .mobile-pdf-link { display: block; display: flex; flex-direction: column; align-items: center; gap: 20px; height: 100%; justify-content: center; }
//           .modal-content { height: auto; min-height: 300px; }
//           .main-title { font-size: 3rem; }
//           .orbit-system { transform: scale(0.65); }
//         }
//       `}</style>
//     </>
//   );
// }

// export default Hero;



import React, { useState, useEffect } from "react";
import image from "../ass/dev.jpeg";
// Resume Import (Make sure file exists in src/ass/resume.pdf)
import resumePDF from "../ass/Dev_Soni_Resume.pdf"; 

// ... (Skills Array & Loops Array Same as Before)
const skills = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "JS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Tailwind", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "VSCode", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
];

const loops = ["Dev Soni Ji", "A Frontend Developer", "A React.js Developer", "A UI-UX Designer"];

function Hero() {
  // ... (State & Effect Logic Same as Before)
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % loops.length;
      const fullText = loops[i];
      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 40 : 100);
      if (!isDeleting && text === fullText) { setTimeout(() => setIsDeleting(true), 1500); }
      else if (isDeleting && text === "") { setIsDeleting(false); setLoopNum(loopNum + 1); }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <>
      <section id="home" className="hero-section">
        <div className="aurora-bg"></div>
        <div className="stars"></div>

        <div className="hero-container">
          
          {/* --- LEFT CONTENT --- */}
          <div className="hero-content">
            <div className="glass-badge"><span className="dot"></span> Available for Work</div>
            
            <h1 className="main-title">
              Hello, I am <br />
              <span className="typing-wrapper">
                {text}
                <span className="cursor">|</span>
              </span>
            </h1>

            <p className="hero-desc">
              Building responsive and interactive web experiences using 
              <strong> HTML, CSS, JavaScript, and React</strong>. 
              Transforming ideas into scalable and modern UI.
            </p>

            <div className="cta-group">
              <button className="btn-glow" onClick={() => setShowResume(true)}>
                <span className="btn-text">View & Download CV</span>
                <div className="shine"></div>
              </button>
            </div>
          </div>

          {/* --- RIGHT VISUAL (SKILL ORBITS) --- */}
          <div className="hero-visual">
            <div className="orbit-system">
              <div className="profile-container">
                <img src={image} alt="Dev Soni" className="profile-img" />
                <div className="scan-line"></div>
              </div>
              <div className="orbit orbit-1">{skills.slice(0, 4).map((skill, index) => (<div key={index} className="planet-box" style={{ transform: `rotate(${index * 90}deg)` }}><div className="planet-icon" style={{ transform: `rotate(-${index * 90}deg)` }}><img src={skill.src} alt={skill.name} /></div></div>))}</div>
              <div className="orbit orbit-2">{skills.slice(4, 8).map((skill, index) => (<div key={index} className="planet-box" style={{ transform: `rotate(${index * 90 + 45}deg)` }}><div className="planet-icon" style={{ transform: `rotate(-${index * 90 + 45}deg)` }}><img src={skill.src} alt={skill.name} /></div></div>))}</div>
            </div>
          </div>
        </div>

        {/* Scroll Icon (Hidden on small mobile) */}
        <div className="scroll-icon"><div className="scroll-wheel"></div></div>

        {/* --- RESUME MODAL POPUP --- */}
        {showResume && (
          <div className="modal-backdrop" onClick={() => setShowResume(false)}>
            <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>My Resume</h3>
                <button className="close-icon" onClick={() => setShowResume(false)}>✕</button>
              </div>
              <div className="modal-body">
                <iframe src={resumePDF} className="pdf-frame" title="Resume"></iframe>
                <div className="mobile-pdf-link">
                  <p>Preview not available on small screens.</p>
                  <a href={resumePDF} target="_blank" rel="noreferrer" className="btn-primary">Open PDF</a>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn-secondary" onClick={() => setShowResume(false)}>Close</button>
                <a href={resumePDF} download="Dev_Soni_Resume.pdf" className="btn-primary download-btn">
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        )}

      </section>

      {/* --- CSS STYLES --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap');
        :root { --bg: #030712; --primary: #3b82f6; --accent: #a855f7; --text: #f8fafc; --glass: rgba(255, 255, 255, 0.05); --border: rgba(255, 255, 255, 0.1); }
        
        .hero-section { position: relative; min-height: 100vh; background-color: var(--bg); font-family: 'Outfit', sans-serif; color: var(--text); display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 100px 20px; }
        
        .aurora-bg { position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15), transparent 50%), radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.15), transparent 40%); animation: aurora 15s linear infinite; z-index: 0; }
        @keyframes aurora { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        .hero-container { display: flex; align-items: center; justify-content: space-between; width: 100%; max-width: 1200px; position: relative; z-index: 10; gap: 40px; }
        .hero-content { flex: 1.2; }
        
        .glass-badge { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; background: var(--glass); border: 1px solid var(--border); border-radius: 50px; font-size: 0.85rem; color: #94a3b8; margin-bottom: 25px; backdrop-filter: blur(10px); }
        .dot { width: 6px; height: 6px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 10px #22c55e; }
        
        .main-title { font-size: 4rem; font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
        .typing-wrapper { background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 4.5rem; }
        .cursor { display: inline-block; width: 4px; height: 50px; background: var(--primary); margin-left: 5px; animation: blink 1s infinite; vertical-align: middle; }
        @keyframes blink { 50% { opacity: 0; } }
        
        .hero-desc { font-size: 1.15rem; color: #94a3b8; line-height: 1.6; max-width: 550px; margin-bottom: 40px; }
        .btn-glow { position: relative; padding: 14px 32px; background: #fff; color: #000; font-weight: 700; border-radius: 12px; border: none; cursor: pointer; transition: 0.3s; overflow: hidden; }
        .btn-glow:hover { transform: translateY(-2px); box-shadow: 0 0 30px rgba(59, 130, 246, 0.6); }
        .shine { position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent); transition: 0.5s; }
        .btn-glow:hover .shine { left: 100%; }
        
        /* Orbit & Visual */
        .hero-visual { flex: 1; display: flex; justify-content: center; perspective: 1000px; }
        .orbit-system { width: 500px; height: 500px; position: relative; display: flex; justify-content: center; align-items: center; transform-style: preserve-3d; }
        .profile-container { width: 220px; height: 220px; border-radius: 50%; position: relative; z-index: 20; background: #111; border: 2px solid rgba(255,255,255,0.2); box-shadow: 0 0 50px rgba(59, 130, 246, 0.3); overflow: hidden; }
        .profile-img { width: 100%; height: 100%; object-fit: cover; }
        
        .scan-line { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to bottom, transparent 30%, rgba(59, 130, 246, 0.2) 50%, transparent 70%); transform: translateY(-100%); animation: scan 3s infinite linear; z-index: 2; pointer-events: none; }
        @keyframes scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
        
        .orbit { position: absolute; border-radius: 50%; border: 1px dashed var(--border); }
        .orbit-1 { width: 340px; height: 340px; animation: spin 25s linear infinite; }
        .orbit-2 { width: 500px; height: 500px; animation: spin 35s linear infinite reverse; opacity: 0.6; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        
        .planet-box { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }
        .planet-icon { position: absolute; top: -24px; left: 50%; margin-left: -24px; width: 48px; height: 48px; background: rgba(15, 23, 42, 0.9); border: 1px solid var(--border); border-radius: 50%; display: flex; justify-content: center; align-items: center; box-shadow: 0 4px 15px rgba(0,0,0,0.5); animation: fixRotate 25s linear infinite; }
        .planet-icon img { width: 26px; }
        @keyframes fixRotate { 100% { transform: rotate(-360deg); } }

        /* Scroll Icon */
        .scroll-icon { position: absolute; bottom: 30px; width: 24px; height: 40px; border: 2px solid var(--border); border-radius: 20px; display: flex; justify-content: center; left: 50%; transform: translateX(-50%); }
        .scroll-wheel { width: 4px; height: 8px; background: #fff; border-radius: 2px; margin-top: 6px; animation: drop 1.5s infinite; }
        @keyframes drop { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(12px); } }

        /* --- MODAL STYLES --- */
        .modal-backdrop { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(8px); display: flex; justify-content: center; align-items: center; z-index: 10000; animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .resume-modal { background: #0f172a; width: 90%; max-width: 900px; height: 85vh; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); display: flex; flex-direction: column; overflow: hidden; animation: slideUp 0.3s ease-out; }
        @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .modal-header { padding: 20px; border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.02); }
        .modal-body { flex: 1; background: #1e293b; padding: 0; overflow: hidden; position: relative; }
        .pdf-frame { width: 100%; height: 100%; border: none; }
        .mobile-pdf-link { display: none; text-align: center; padding: 50px; color: #ccc; }
        .modal-footer { padding: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: flex-end; gap: 15px; background: rgba(255,255,255,0.02); }
        .btn-primary { background: #3b82f6; color: #fff; padding: 10px 24px; border-radius: 8px; font-weight: 600; text-decoration: none; display: flex; align-items: center; gap: 8px; transition: 0.3s; }
        .btn-secondary { background: transparent; color: #ccc; padding: 10px 24px; border-radius: 8px; border: 1px solid #334155; cursor: pointer; transition: 0.3s; }

        /* --- RESPONSIVE MEDIA QUERIES --- */
        
        /* Tablet & Small Desktop (1024px) */
        @media (max-width: 1024px) {
          .hero-container { flex-direction: column-reverse; text-align: center; gap: 60px; padding-top: 40px; }
          .hero-content { align-items: center; display: flex; flex-direction: column; width: 100%; }
          .main-title { font-size: 3rem; }
          .typing-wrapper { font-size: 3.2rem; display: block; height: auto; }
          .cursor { height: 35px; }
          .hero-visual { width: 100%; height: 400px; display: flex; align-items: center; justify-content: center; }
          .orbit-system { transform: scale(0.7); }
        }

        /* Mobile (600px) */
        @media (max-width: 600px) {
          .hero-section { padding: 40px 15px; }
          .glass-badge { font-size: 0.75rem; padding: 6px 12px; margin-bottom: 15px; }
          .main-title { font-size: 2.2rem; line-height: 1.2; margin-bottom: 15px; }
          .typing-wrapper { font-size: 2.4rem; height: auto; display: block; }
          .cursor { height: 28px; width: 3px; }
          .hero-desc { font-size: 1rem; margin-bottom: 30px; }
          
          /* Visual adjustments */
          .hero-visual { height: 320px; }
          .orbit-system { transform: scale(0.55); width: 100%; height: 100%; }
          .profile-container { width: 180px; height: 180px; }
          
          /* Simplify orbit for mobile performance */
          .orbit-2 { opacity: 0.3; } 
          
          /* Modal on mobile */
          .pdf-frame { display: none; } /* Hide iframe on mobile */
          .mobile-pdf-link { display: flex; flex-direction: column; align-items: center; gap: 20px; height: 100%; justify-content: center; }
          .modal-content { height: auto; min-height: 250px; }
          
          .scroll-icon { display: none; } /* Hide scroll icon on small screens */
        }
      `}</style>
    </>
  );
}

export default Hero;