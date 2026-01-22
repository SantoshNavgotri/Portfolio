import { useState, useEffect } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 1. Scroll Detection
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Prevent Body Scroll when Menu Open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  // 3. Smooth Scroll
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""} ${isOpen ? "menu-open" : ""}`}>
        
        {/* --- LOGO --- */}
        <div className="logo" onClick={(e) => handleNavClick(e, 'home')}>
          Santosh<span className="accent">Portfolio</span>
          <div className="logo-dot"></div>
        </div>

        {/* --- DESKTOP LINKS --- */}
        <div className="desktop-menu">
          {["home", "about", "skills", "projects"].map((item) => (
            <a 
              key={item} 
              href={`#${item}`} 
              className="nav-link"
              onClick={(e) => handleNavClick(e, item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
          
          <a href="#contact" className="contact-btn" onClick={(e) => handleNavClick(e, 'contact')}>
            Let's Talk
            <div className="shine"></div>
          </a>
        </div>

        {/* --- HAMBURGER ICON --- */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span className={`bar ${isOpen ? "open" : ""}`}></span>
          <span className={`bar ${isOpen ? "open" : ""}`}></span>
          <span className={`bar ${isOpen ? "open" : ""}`}></span>
        </div>

        {/* --- MODERN MOBILE MENU --- */}
        <div className={`mobile-menu ${isOpen ? "active" : ""}`}>
          
          {/* Floating Background Blobs */}
          <div className="menu-blob blob-1"></div>
          <div className="menu-blob blob-2"></div>

          <div className="menu-content">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item, index) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={(e) => handleNavClick(e, item.toLowerCase())}
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
                className="mobile-link"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="mobile-footer">
            <p>Designed & Built by Santosh Navgotri</p>
          </div>
        </div>

      </nav>

      {/* --- CSS STYLES --- */}
      <style>{`
        /* Reset & Font */
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Outfit', sans-serif; }

        /* --- NAVBAR CONTAINER --- */
        .navbar {
          position: fixed; top: 0; left: 0; width: 100%;
          display: flex; justify-content: space-between; align-items: center;
          padding: 20px 5%; z-index: 1000;
          transition: all 0.4s ease;
          background: transparent;
        }

        /* Scrolled Glass Effect */
        .navbar.scrolled {
          background: rgba(10, 10, 20, 0.8);
          backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding: 15px 5%;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
        }

        /* --- LOGO --- */
        .logo {
          font-size: 24px; font-weight: 800; color: #fff; cursor: pointer;
          display: flex; align-items: center; gap: 4px; z-index: 1002;
        }
        .accent { 
          background: linear-gradient(135deg, #00d4ff, #4f46e5);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .logo-dot { width: 8px; height: 8px; background: #00d4ff; border-radius: 50%; margin-top: 5px; }

        /* --- DESKTOP MENU --- */
        .desktop-menu { display: flex; align-items: center; gap: 40px; }

        .nav-link {
          text-decoration: none; color: #cbd5e1; font-size: 16px; font-weight: 500;
          position: relative; transition: 0.3s;
        }
        .nav-link:hover { color: #fff; }
        
        .nav-link::before {
          content: ''; position: absolute; bottom: -5px; left: 50%; width: 0; height: 2px;
          background: #00d4ff; transition: 0.3s; transform: translateX(-50%);
        }
        .nav-link:hover::before { width: 100%; }

        /* Contact Button */
        .contact-btn {
          position: relative; text-decoration: none; padding: 10px 24px;
          background: linear-gradient(135deg, #00d4ff, #2563eb);
          color: #fff; border-radius: 50px; font-weight: 600;
          overflow: hidden; transition: 0.3s;
        }
        .contact-btn:hover { transform: translateY(-2px); box-shadow: 0 0 20px rgba(0, 212, 255, 0.4); }
        .shine {
          position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
          transition: 0.5s;
        }
        .contact-btn:hover .shine { left: 100%; }

        /* --- HAMBURGER ICON (Minimal 2 Lines) --- */
        .hamburger { 
          display: none; flex-direction: column; gap: 6px; cursor: pointer; z-index: 1002; 
          padding: 10px;
        }
        
        .bar { 
          width: 30px; height: 2px; background: #fff; border-radius: 2px; transition: 0.4s ease-in-out; 
        }
        
        /* Hamburger Animation (Cross) */
        .bar.open:nth-child(1) { transform: rotate(45deg) translate(6px, 6px); background: #00d4ff; }
        .bar.open:nth-child(2) { transform: rotate(-45deg) translate(0px, 0px); background: #00d4ff; }

        /* --- MOBILE MENU OVERLAY --- */
        .mobile-menu {
          position: fixed; top: 0; left: 0; width: 100%; height: 100vh;
          background: #050505;
          display: flex; flex-direction: column; justify-content: center; align-items: center;
          opacity: 0; visibility: hidden; transition: 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 1001; overflow: hidden;
        }
        
        .mobile-menu.active { opacity: 1; visibility: visible; }

        /* Background Blobs for Mobile */
        .menu-blob {
          position: absolute; width: 300px; height: 300px; border-radius: 50%;
          filter: blur(80px); opacity: 0.15;
        }
        .blob-1 { background: #4f46e5; top: -50px; left: -50px; animation: move 10s infinite alternate; }
        .blob-2 { background: #00d4ff; bottom: -50px; right: -50px; animation: move 10s infinite alternate-reverse; }

        @keyframes move { from { transform: translate(0,0); } to { transform: translate(30px, 30px); } }

        .menu-content { display: flex; flex-direction: column; gap: 30px; text-align: center; z-index: 2; }

        .mobile-link {
          text-decoration: none; color: #fff; font-size: 2.5rem; font-weight: 700;
          opacity: 0; transform: translateY(30px); transition: 0.4s ease;
          display: block; letter-spacing: -1px;
        }
        
        .mobile-menu.active .mobile-link { opacity: 1; transform: translateY(0); }
        
        .mobile-link:hover { 
          color: transparent; 
          -webkit-text-stroke: 1px #00d4ff; 
          letter-spacing: 2px;
        }

        .mobile-footer {
          position: absolute; bottom: 40px; color: #666; font-size: 0.9rem;
          opacity: 0; transition: 1s;
        }
        .mobile-menu.active .mobile-footer { opacity: 1; }

        /* --- RESPONSIVE QUERIES --- */
        @media (max-width: 900px) {
          .desktop-menu { display: none; }
          .hamburger { display: flex; }
          .navbar { padding: 15px 20px; }
        }
      `}</style>
    </>
  );
}

export default Navbar;