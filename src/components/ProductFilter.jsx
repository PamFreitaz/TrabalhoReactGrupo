import React, { useState } from 'react';


const ProductFilter = ({ onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const aplicarFiltros = () => {
    onFilterChange({ searchTerm, minPrice, maxPrice });
  };

  const limparFiltros = () => {
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
    onFilterChange({ searchTerm: '', minPrice: '', maxPrice: '' });
  };

  const temFiltrosAtivos = searchTerm || minPrice || maxPrice;

  return (
    <div className="filtro-container">
      <div className="filtro-header">
        <h3>Filtros</h3>
        {temFiltrosAtivos && (
          <button className="filtro-limpar" onClick={limparFiltros}>
            ✕ Limpar filtros
          </button>
        )}
      </div>

      <div className="filtro-grid">
        <div className="filtro-busca">
          <input
            type="text"
            placeholder="Buscar produto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && aplicarFiltros()}
            className="filtro-input"
          />
          <button onClick={aplicarFiltros} title="Clique para buscar">🔍</button>
        </div>

        <input
          type="number"
          placeholder="Preço mínimo"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          onBlur={aplicarFiltros}
          className="filtro-input"
        />
        <input
          type="number"
          placeholder="Preço máximo"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          onBlur={aplicarFiltros}
          className="filtro-input"
        />
      </div>

      <div className="filtro-dica">
        Clique na lupa ou pressione Enter para filtrar
      </div>
    </div>
  );
};

export default ProductFilter;
