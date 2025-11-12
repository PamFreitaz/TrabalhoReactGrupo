import React, { useState } from 'react';

// Certifique-se de que a prop 'categories' foi removida do componente pai
const ProductFilter = ({ onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      aplicarFiltros();
    }
  };

  const handleLupaClick = () => {
    aplicarFiltros();
  };

  const handleMinPriceChange = (e) => {
    const value = e.target.value;
    setMinPrice(value);
    // Remove a chamada a aplicarFiltros() para que só filtre no Enter/Lupa
  };

  const handleMaxPriceChange = (e) => {
    const value = e.target.value;
    setMaxPrice(value);
    // Remove a chamada a aplicarFiltros() para que só filtre no Enter/Lupa
  };

  const aplicarFiltros = () => {
    onFilterChange({
      searchTerm: searchTerm,
      minPrice: minPrice,
      maxPrice: maxPrice,
    });
  };

  const limparFiltros = () => {
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
    onFilterChange({
      searchTerm: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  const temFiltrosAtivos = searchTerm || minPrice || maxPrice;

  return (
    
    < div className = "filter-panel-card" >

      <div className="filter-header">
        <h3 className="filter-title">Filtros</h3>
        {temFiltrosAtivos && (
          <button
            onClick={limparFiltros}
            className="btn-clear-filters"
          >
            ✕ Limpar filtros
          </button>
        )}
      </div>

 
      <div className="filter-controls-group"> 
 
       <div className="form-group search-input-container">
            <label htmlFor="searchProduct">Buscar produto...</label>
          <input
                id="searchProduct"
            type="text"
           placeholder="Ex: Smartphone, Fone..."
            value={searchTerm}
           onChange={handleSearchChange}
           onKeyPress={handleSearchKeyPress}
           className="input" 
          />
          <button
            type="button"
            onClick={handleLupaClick}
            className="search-button" 
          >
            🔍
          </button>
        </div>


        <div className="form-group">
            <label htmlFor="minPrice">Preço Mínimo</label>
             <input
                id="minPrice"
              type="number"
              value={minPrice}
              onChange={handleMinPriceChange}
              onKeyPress={handleSearchKeyPress}
              step="0.01"
              className="input input-small" 
              />
         </div>

 
        <div className="form-group">
            <label htmlFor="maxPrice">Preço Máximo</label>
<               input
                id="maxPrice"
            type="number"
          value={maxPrice}
          onChange={handleMaxPriceChange}
          onKeyPress={handleSearchKeyPress}
           min="0"
           step="0.01"
          className="input input-small" 
          />
          </div>
          </div>

       <div className="filter-tip">
        <span>
           Clique na lupa ou pressione Enter para filtrar
        </span>
      </div>
    </div >
 );
};

export default ProductFilter;