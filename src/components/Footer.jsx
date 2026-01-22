import React from "react";

function Footer() {

  const handleFooterClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          {/* --- BRAND --- */}
          <div className="footer-brand">
            <div className="logo">
              Santosh<span className="accent">Portfolio</span>
            </div>

            <p className="description">
              Building scalable and pixel-perfect digital experiences with a focus on performance and design.
            </p>

            {/* ===== SOCIAL ICONS (FIXED) ===== */}
            <div className="social-icons">

              {/* GitHub */}
              <a
                href="https://github.com/SantoshNavgotri"
                target="_blank"
                rel="noreferrer"
                className="icon"
                aria-label="GitHub"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.43 7.86 10.96.58.11.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.21 1.79 1.21 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.75-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.45.11-3.03 0 0 .97-.31 3.18 1.18a11.02 11.02 0 012.9-.39c.99 0 1.99.13 2.9.39 2.2-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.74.11 3.03.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 5.4-5.25 5.68.42.36.8 1.09.8 2.2v3.27c0 .31.21.67.8.56A11.52 11.52 0 0023.5 12C23.5 5.74 18.27.5 12 .5z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/santosh-navgotri-3b25b426b"
                target="_blank"
                rel="noreferrer"
                className="icon"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.07c.67-1.27 2.3-2.6 4.73-2.6 5.06 0 6 3.33 6 7.67V24h-5v-7.68c0-1.83-.03-4.18-2.55-4.18-2.55 0-2.94 1.99-2.94 4.05V24h-5V8z"/>
                </svg>
              </a>

            </div>
          </div>

          {/* --- MENU --- */}
          <div className="footer-list">
            <h4>Menu</h4>
            <ul>
              <li><a href="#home" onClick={(e) => handleFooterClick(e, "home")}>Home</a></li>
              <li><a href="#about" onClick={(e) => handleFooterClick(e, "about")}>About</a></li>
              <li><a href="#projects" onClick={(e) => handleFooterClick(e, "projects")}>Projects</a></li>
              <li><a href="#contact" onClick={(e) => handleFooterClick(e, "contact")}>Contact</a></li>
            </ul>
          </div>

          {/* --- SERVICES --- */}
          <div className="footer-list">
            <h4>Services</h4>
            <ul>
              <li>MERN Stack Development</li>
              <li>Frontend Development (React)</li>
              <li>Backend Development (Node & Express)</li>
              <li>MongoDB Database Design</li>
              <li>API Development</li>
            </ul>
          </div>

        </div>

        <div className="divider"></div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()}  SantoshPortfolio. All rights reserved.</p>
          <button className="scroll-top" onClick={scrollToTop}>
            Back to Top ↑
          </button>
        </div>

      </div>

      {/* ===== SAME CSS (NO CHANGE) ===== */}
      <style>{`
        .footer {
          background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
          color: #fff;
          padding: 80px 20px 30px;
        }

        .container { max-width: 1200px; margin: auto; }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 60px;
        }

        .logo { font-size: 26px; font-weight: 700; }
        .accent { color: #38bdf8; }

        .description {
          color: #94a3b8;
          max-width: 350px;
          margin: 15px 0 25px;
        }

        .social-icons { display: flex; gap: 12px; }

        .icon {
          width: 40px;
          height: 40px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #cbd5e1;
          transition: 0.3s;
        }

        .icon:hover {
          background: #38bdf8;
          color: #0f172a;
        }

        .footer-list h4 { margin-bottom: 20px; }

        .footer-list ul { list-style: none; padding: 0; }

        .footer-list li {
          margin-bottom: 12px;
          color: #94a3b8;
        }

        .footer-list a {
          color: #94a3b8;
          text-decoration: none;
        }

        .footer-list a:hover { color: #38bdf8; }

        .divider {
          height: 1px;
          background: rgba(255,255,255,0.1);
          margin: 30px 0;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #64748b;
        }

        .scroll-top {
          padding: 8px 16px;
          border-radius: 50px;
          border: 1px solid rgba(255,255,255,0.2);
          background: transparent;
          color: #fff;
        }

        @media (max-width: 900px) {
          .footer-content { grid-template-columns: 1fr; gap: 40px; }
          .footer-bottom { flex-direction: column; gap: 15px; }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
