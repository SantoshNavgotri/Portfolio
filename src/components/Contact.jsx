import React, { useState, useRef } from "react";
// import emailjs from "@emailjs/browser"; 

function Contact() {
  const form = useRef(); 
  const [formStatus, setFormStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    const SERVICE_ID = "service_f285v2q"; 
    const TEMPLATE_ID = "template_8o1o3cu";
    const PUBLIC_KEY = "2KlR_Xumk3twIm1MU";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          setFormStatus("success");
          e.target.reset(); 
          setTimeout(() => setFormStatus("idle"), 5000);
      }, (error) => {
          setFormStatus("error");
          setTimeout(() => setFormStatus("idle"), 3000);
      });
  };

  return (
    <>
      <section id="contact" className="contact-section">
        
        {/* Background Atmosphere */}
        <div className="bg-glow one"></div>
        <div className="bg-glow two"></div>
        <div className="grid-lines"></div>

        <div className="container">
          <div className="contact-wrapper">
            
            {/* --- LEFT CONTENT --- */}
            <div className="content-side">
              <h2 className="main-heading">
                Let's Work <br />
                <span className="gradient-text">Together.</span>
              </h2>
              <p className="sub-text">
                Have a project in mind? I build scalable, high-performance web applications.
              </p>

              <div className="info-cards">
                <div className="glass-info">
                  <div className="icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p>santoshnavgotri@gmail.com</p>
                  </div>
                </div>
                <div className="glass-info">
                  <div className="icon">📍</div>
                  <div>
                    <h4>Location</h4>
                    <p>India (Remote)</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="social-row">
                <a href="https://github.com/SantoshNavgotri" target="_blank" className="s-icon">GitHub</a>
                <a href="inkedin.com/in/santosh-navgotri-3b25b426b" target="_blank" className="s-icon">LinkedIn</a>
                <a href="#" target="_blank" className="s-icon">Twitter</a>
              </div>
            </div>

            {/* --- RIGHT SIDE: ANIMATED BORDER FORM --- */}
            <div className="form-box-wrapper">
              
              {/* ✨ THE MOVING LIGHT BORDER ✨ */}
              <div className="animated-border"></div>

              {/* The Actual Form Card */}
              <div className="form-card">
                <h3 className="form-title">Send a Message</h3>
                
                <form ref={form} onSubmit={sendEmail}>
                  
                  <div className="input-field">
                    <input type="text" name="user_name" required placeholder="Your Name" />
                  </div>

                  <div className="input-field">
                    <input type="email" name="user_email" required placeholder="Your Email" />
                  </div>

                  <div className="input-field">
                    <textarea name="message" required placeholder="Tell me about your project..." rows="4"></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className={`submit-btn ${formStatus}`}
                    disabled={formStatus === 'submitting'}
                  >
                    <span className="btn-text">
                      {formStatus === 'idle' ? 'Send Message 🚀' : formStatus === 'submitting' ? 'Sending...' : 'Sent Successfully!'}
                    </span>
                    <div className="liquid-bg"></div>
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- CSS STYLES --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;700;800&display=swap');

        :root {
          --bg-dark: #050505;
          --primary: #00f0ff;
          --secondary: #7000ff;
        }

        .contact-section {
          position: relative;
          padding: 100px 20px;
          background-color: var(--bg-dark);
          color: #fff;
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }

        .container { max-width: 1200px; width: 100%; position: relative; z-index: 10; }

        /* --- BACKGROUNDS --- */
        .bg-glow {
          position: absolute; width: 600px; height: 600px; border-radius: 50%;
          filter: blur(150px); opacity: 0.15; z-index: 0;
          animation: floatGlow 10s infinite alternate;
        }
        .one { top: -20%; left: -20%; background: var(--primary); }
        .two { bottom: -20%; right: -20%; background: var(--secondary); animation-delay: -5s; }

        @keyframes floatGlow { from { transform: translate(0,0); } to { transform: translate(50px, 50px); } }

        .grid-lines {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
          z-index: 0;
        }

        /* --- LAYOUT --- */
        .contact-wrapper {
          display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
        }

        /* --- LEFT SIDE --- */
        .main-heading { font-size: 4rem; font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
        .gradient-text {
          background: linear-gradient(135deg, #fff, var(--primary));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .sub-text { color: #94a3b8; font-size: 1.2rem; margin-bottom: 40px; }

        .glass-info {
          display: flex; align-items: center; gap: 15px;
          padding: 15px; background: rgba(255,255,255,0.03);
          border-radius: 12px; margin-bottom: 15px; border: 1px solid rgba(255,255,255,0.05);
          transition: 0.3s;
        }
        .glass-info:hover { border-color: var(--primary); background: rgba(255,255,255,0.08); }
        
        .social-row { display: flex; gap: 15px; margin-top: 30px; }
        .s-icon {
          color: #94a3b8; text-decoration: none; font-weight: 600; padding: 10px 20px;
          border: 1px solid rgba(255,255,255,0.1); border-radius: 50px; transition: 0.3s;
        }
        .s-icon:hover { color: #fff; border-color: var(--primary); background: rgba(0, 240, 255, 0.1); }

        /* --- RIGHT SIDE: ANIMATED BORDER FORM --- */
        .form-box-wrapper {
          position: relative;
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          padding: 3px; /* Space for the light border */
          background: rgba(255,255,255,0.02);
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        }

        /* ✨ THE MAGIC LIGHT ✨ */
        .animated-border {
          position: absolute;
          top: -50%; left: -50%;
          width: 200%; height: 200%;
          background: conic-gradient(
            transparent, 
            transparent, 
            transparent, 
            var(--primary), 
            var(--secondary),
            transparent
          );
          animation: rotateBorder 4s linear infinite;
          z-index: 1;
        }

        @keyframes rotateBorder {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .form-card {
          position: relative;
          background: #0a0a0f; /* Inner card color */
          border-radius: 18px; /* Slightly less than wrapper */
          padding: 40px;
          z-index: 2; /* Sit on top of the spinning light */
        }

        .form-title { font-size: 2rem; margin-bottom: 30px; font-weight: 700; color: #fff; }

        .input-field { margin-bottom: 20px; }
        .input-field input, .input-field textarea {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 15px 20px;
          border-radius: 10px;
          color: #fff;
          font-family: inherit; font-size: 1rem;
          outline: none; transition: 0.3s;
        }
        .input-field input:focus, .input-field textarea:focus {
          border-color: var(--primary);
          background: rgba(255,255,255,0.06);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
        }

        .submit-btn {
          position: relative; width: 100%; padding: 16px;
          background: transparent; color: #fff; font-weight: 700; font-size: 1rem;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 10px; cursor: pointer; overflow: hidden;
          transition: 0.3s; margin-top: 10px;
        }

        .liquid-bg {
          position: absolute; top: 100%; left: 0; width: 100%; height: 100%;
          background: linear-gradient(90deg, var(--secondary), var(--primary));
          transition: 0.4s ease-in-out; z-index: 0;
        }
        .submit-btn:hover .liquid-bg { top: 0; }
        .submit-btn:hover { border-color: transparent; }
        .btn-text { position: relative; z-index: 1; }

        /* Success State */
        .submit-btn.success .liquid-bg { top: 0; background: #10b981; }

        /* --- RESPONSIVE --- */
        @media (max-width: 900px) {
          .contact-wrapper { grid-template-columns: 1fr; text-align: center; gap: 50px; }
          .main-heading { font-size: 2.8rem; }
          .social-row { justify-content: center; }
          .glass-info { justify-content: center; text-align: left; }
          .form-card { padding: 30px 20px; }
        }
      `}</style>
    </>
  );
}

export default Contact;