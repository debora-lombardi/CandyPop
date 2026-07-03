import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass-panel">
      <div className="logo">
        <h2>Candy<span>Pop</span></h2>
      </div>
      <nav className="nav-links">
        <a href="#home">Início</a>
        <a href="#produtos">Nossos Doces</a>
        <a href="#sobre">Sobre Nós</a>
      </nav>
      <div className="cta-header">
        <button className="btn btn-primary">Fazer Pedido</button>
      </div>
    </header>
  );
};

export default Header;
