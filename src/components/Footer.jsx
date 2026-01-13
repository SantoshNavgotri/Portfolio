import React from "react";

function Footer() {
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        
        <div className="footer-content">
          
          {/* --- 1. BRAND & INFO --- */}
          <div className="footer-brand">
            <div className="logo">
              Dev<span className="accent">Portfolio</span>
            </div>
            <p className="description">
              Building scalable and pixel-perfect digital experiences with a focus on performance and design.
            </p>
            
            {/* Social Icons (Clickable - Open New Tab) */}
            <div className="social-icons">
              
              {/* Github */}
              <a 
                href="https://github.com/soniji203" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="icon"
                aria-label="GitHub"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              
              {/* LinkedIn (Add your link here) */}
              <a 
                href="https://www.linkedin.com/in/your-profile" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="icon"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>

            </div>
          </div>

          {/* --- 2. MENU (Non-Clickable) --- */}
          <div className="footer-list">
            <h4>Menu</h4>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* --- 3. SERVICES (Non-Clickable) --- */}
          <div className="footer-list">
            <h4>Services</h4>
            <ul>
              <li>Frontend Dev</li>
              <li>UI/UX Design</li>
              <li>Web Optimization</li>
              <li>React Development</li>
            </ul>
          </div>

        </div>

        <div className="divider"></div>

        {/* --- BOTTOM BAR --- */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} DevPortfolio. All rights reserved.</p>
          
          <button onClick={scrollToTop} className="scroll-top">
            Back to Top ↑
          </button>
        </div>

      </div>

      {/* --- CSS STYLES --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');

        .footer {
          /* New Modern Gradient Background */
          background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
          color: #fff;
          font-family: 'Outfit', sans-serif;
          padding: 80px 20px 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* --- CONTENT GRID --- */
        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr; /* Brand takes more space */
          gap: 60px;
          margin-bottom: 60px;
        }

        /* Brand */
        .footer-brand .logo {
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 15px;
          letter-spacing: -0.5px;
        }
        .accent { color: #38bdf8; } /* Light Blue */

        .description {
          color: #94a3b8; /* Slate 400 */
          line-height: 1.6;
          font-size: 1rem;
          margin-bottom: 25px;
          max-width: 350px;
        }

        /* Socials */
        .social-icons {
          display: flex;
          gap: 15px;
        }
        .icon {
          width: 40px; height: 40px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: #cbd5e1;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .icon:hover {
          background: #38bdf8;
          color: #0f172a;
          border-color: #38bdf8;
          transform: translateY(-3px);
        }

        /* Lists (Menu & Services) */
        .footer-list h4 {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 20px;
          color: #fff;
        }
        .footer-list ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-list li {
          color: #94a3b8;
          margin-bottom: 12px;
          font-size: 0.95rem;
          cursor: default; /* Non-clickable cursor */
        }
        
        /* Divider */
        .divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          width: 100%;
          margin-bottom: 25px;
        }

        /* Bottom */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #64748b;
          font-size: 0.9rem;
        }
        .scroll-top {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          padding: 8px 16px;
          border-radius: 50px;
          cursor: pointer;
          font-size: 0.85rem;
          transition: 0.3s;
        }
        .scroll-top:hover {
          background: #38bdf8;
          color: #0f172a;
          border-color: #38bdf8;
        }

        /* --- RESPONSIVE --- */
        @media (max-width: 900px) {
          .footer-content { grid-template-columns: 1fr; gap: 40px; }
          .footer-bottom { flex-direction: column; gap: 15px; }
        }
      `}</style>
    </footer>
  );
}

export default Footer;