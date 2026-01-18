import React from "react";
import "./App.css"

export default function App() {
  const APK_URL =
 
    " https://github.com/Minister-Isaac/OGSAA-Mobile/releases/download/v1.0.0/application-606fc84d-1203-4a0c-b4eb-0715faf3bff0.apk";

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = APK_URL;
    link.download = "OGSAA_2026_App.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo-section">
            <div className="logo-badge">OGSAA</div>
            <span className="logo-text">
              OGUN STATE SIGNAGE AND ADVERTISING AGENCY
            </span>
          </div>
          <nav className="nav">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">New for 2026</div>
            <h1 className="hero-title">
              OGSAA Mobile Advert
              <span className="highlight"> 2026</span>
            </h1>
            <p className="hero-subtitle">
              The official ticket scanning application for Ogun State Signage and
              Advertising Agency. Streamline your verification process with
              advanced QR code scanning technology.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={handleDownload}>
                Download APK
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => window.open("https://ogsaaonline.com/")}
              >
                Learn More
              </button>
            </div>
            <div className="stats">
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Secure</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">Fast</div>
                <div className="stat-label">Scanning</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>

          {/* Placeholder for hero visual */}
          <div className="hero-visual">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="app-preview">
                  <div className="app-header">
                    <div className="app-logo">OGSAA</div>
                    <div className="app-menu"></div>
                  </div>
                  <div className="scan-area">
                    <div className="scan-frame">
                      <div className="corner tl"></div>
                      <div className="corner tr"></div>
                      <div className="corner bl"></div>
                      <div className="corner br"></div>
                    </div>
                  </div>
                  <div className="app-text">Scan Ticket QR Code</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <h2 className="section-title">Powerful Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>QR Code Scanning</h3>
              <p>
                Instantly verify tickets with advanced QR code recognition
                technology
              </p>
            </div>
            <div className="feature-card">
              <h3>Secure Verification</h3>
              <p>
                End-to-end encryption ensures ticket authenticity and data
                protection
              </p>
            </div>
            <div className="feature-card">
              <h3>Real-time Updates</h3>
              <p>
                Instant synchronization with the central database for accurate
                records
              </p>
            </div>
            <div className="feature-card">
              <h3>Seamless Ticket Scanning</h3>
              <p>
                The OGSAA Mobile Advert 2026 app delivers a fast, accurate, and reliable ticket scanning experience. Built with advanced QR code recognition technology, it enables instant verification of tickets with minimal effort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-badge">OGSAA</div>
                <span>Ogun State Signage and Advertising Agency</span>
              </div>
              <p className="footer-desc">
                Official mobile application for ticket verification and
                management in Ogun State.
              </p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#features">Features</a>
              <a href="#about">About Us</a>
              <a href="#support">Support</a>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 OGSAA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
