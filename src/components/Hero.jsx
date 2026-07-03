import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Adoce o seu dia com magia!</h1>
        <p className="hero-subtitle">
          Descubra os doces e cupcakes mais deliciosos e coloridos, feitos com amor e muita diversão para você.
        </p>
        <button className="btn btn-accent btn-large">Quero Provar!</button>
      </div>
      
      <div className="hero-images">
        {/* Usando a imagem gerada de doces e balas */}
        <img src="/hero.png" alt="Doces Flutuantes" className="hero-main-img animate-float" />
        
        {/* Detalhes de decoração - elementos div simulando balas */}
        <div className="candy-decor candy-1 animate-float-reverse"></div>
        <div className="candy-decor candy-2 animate-float"></div>
        <div className="candy-decor candy-3 animate-float-reverse"></div>
      </div>
    </section>
  );
};

export default Hero;
