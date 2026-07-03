import React from 'react';
import './ProductShowcase.css';

const ProductShowcase = () => {
  const products = [
    {
      id: 1,
      name: 'Cupcake Morango Mágico',
      description: 'Massa fofinha com cobertura generosa de morango e cereja.',
      image: '/cupcake1.png',
      price: 'R$ 12,00'
    },
    {
      id: 2,
      name: 'Cupcake Ouro Negro',
      description: 'Muito chocolate com ganache e folhas de ouro comestíveis.',
      image: '/cupcake2.png',
      price: 'R$ 15,00'
    },
    {
      id: 3,
      name: 'Cupcake Tutti-Frutti',
      description: 'Uma explosão de cores e sabor na nossa versão especial de festa.',
      image: '/hero.png', // Fallback, would ideally be another cupcake
      price: 'R$ 14,00'
    }
  ];

  return (
    <section id="produtos" className="showcase-section">
      <h2 className="section-title">Nossos Cupcakes Estrelas</h2>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card glass-panel">
            <div className="img-container">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-footer">
                <span className="price">{product.price}</span>
                <button className="btn btn-primary">Pedir</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;
