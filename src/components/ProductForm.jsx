import React, { useState } from 'react';
import ValidatedInput from './ValidatedInput';

const ProductForm = ({ onSubmit, initialData = {}, onCancel }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    price: initialData.price || '',
    category: initialData.category || '',
    description: initialData.description || '',
    stock: initialData.stock || '',
    image: initialData.image || '',
  });

  // Funções de validação
  const validateName = (value) => {
    if (value.length < 3) {
      return 'O nome deve ter pelo menos 3 caracteres';
    }
    if (value.length > 100) {
      return 'O nome deve ter no máximo 100 caracteres';
    }
    return '';
  };

  const validatePrice = (value) => {
    const price = parseFloat(value);
    if (isNaN(price)) {
      return 'Digite um preço válido';
    }
    if (price <= 0) {
      return 'O preço deve ser maior que zero';
    }
    return '';
  };

  const validateStock = (value) => {
    const stock = parseInt(value);
    if (isNaN(stock)) {
      return 'Digite uma quantidade válida';
    }
    if (stock < 0) {
      return 'O estoque não pode ser negativo';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Valida todos os campos
    const errors = {
      name: validateName(formData.name),
      price: validatePrice(formData.price),
      stock: validateStock(formData.stock),
    };

    const hasErrors = Object.values(errors).some(error => error !== '');
    
    if (!hasErrors) {
      const formattedData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      };
      onSubmit(formattedData);
    } else {
      alert('Por favor, corrija os erros no formulário');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">
        {initialData.id ? 'Editar Produto' : 'Novo Produto'}
      </h3>

      <ValidatedInput
        label="Nome do Produto"
        name="name"
        value={formData.name}
        onChange={handleChange}
        validation={validateName}
        placeholder="Ex: Notebook Dell Inspiron"
        required
      />

      <ValidatedInput
        label="Preço (R$)"
        name="price"
        type="number"
        value={formData.price}
        onChange={handleChange}
        validation={validatePrice}
        placeholder="0.00"
        required
      />

      <ValidatedInput
        label="Categoria"
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Ex: Eletrônicos"
        required
      />

      <ValidatedInput
        label="Quantidade em Estoque"
        name="stock"
        type="number"
        value={formData.stock}
        onChange={handleChange}
        validation={validateStock}
        placeholder="0"
        required
      />

      <ValidatedInput
        label="URL da Imagem"
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="https://exemplo.com/imagem.jpg"
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Descrição
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Descrição detalhada do produto..."
          rows="4"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          {initialData.id ? 'Atualizar' : 'Cadastrar'}
        </button>
        
        {onCancel && (
          <button
            onClick={onCancel}
            className="px-6 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancelar
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductForm;