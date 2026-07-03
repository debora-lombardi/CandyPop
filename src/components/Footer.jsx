import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content glass-panel">
        <div className="footer-logo">
          <h2>Candy<span>Pop</span></h2>
          <p>Trazendo mais cor e sabor para os seus dias.</p>
        </div>
        <div className="footer-links">
          <p>&copy; 2026 CandyPop. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
