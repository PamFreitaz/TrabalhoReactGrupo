import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api.jsx';
import ProductFilter from '../components/ProductFilter.jsx';
import ProductForm from '../components/ProductForm.jsx';
import ProductCard from '../components/ProductCard.jsx';

const ProductsList = () => {
  const [produtos, setProdutos] = useState([]);
  const [produtosFiltrados, setProdutosFiltrados] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarProdutos();
  }, []);

  const buscarProdutos = async () => {
    try {
      setLoading(true);
      const response = await api.get('/produtos');
      
      const produtosFormatados = response.data.map(produto => ({
        id: produto.id,
        nome: produto.name || produto.nome, 
        preco: produto.price || produto.preco, 
        categoria: produto.category || produto.categoria, 
        descricao: produto.description || produto.descricao, 
        image: produto.image 
      }));
      
      setProdutos(produtosFormatados);
      setProdutosFiltrados(produtosFormatados);
    } catch (erro) {
      console.error('Erro ao buscar produtos:', erro);
      
      const mockProdutos = [
        {
          id: 1,
          nome: 'Smartphone X Pro',
          preco: 2899.9,
          categoria: 'Eletrônicos',
          descricao: 'Tela 6,5, 128GB, câmera tripla',
          image: 'https://via.placeholder.com/300'
        },
        {
          id: 2,
          nome: 'Fone Bluetooth 4',
          preco: 349.9,
          categoria: 'Eletrônicos',
          descricao: 'Cancelamento ruído, 30h de bateria',
          image: 'https://via.placeholder.com/300'
        },
        {
          id: 3,
          nome: 'Fone LED Packard',
          preco: 199.9,
          categoria: 'Eletrônicos',
          descricao: 'Iluminação RGB, som surround',
          image: 'https://via.placeholder.com/300'
        },
        {
          id: 4,
          nome: 'Livro: Aprendendo Java',
          preco: 89.9,
          categoria: 'Livros',
          descricao: 'Guia prático e atualizado de Java para iniciantes',
          image: 'https://via.placeholder.com/300'
        },
        {
          id: 5,
          nome: 'Cafeteira Elétrica 12X',
          preco: 249.5,
          categoria: 'Eletrodomésticos',
          descricao: 'Capacidade 1,2L, painel digital',
          image: 'https://via.placeholder.com/300'
        },
        {
          id: 6,
          nome: 'Camiseta Básica Algodão',
          preco: 39.9,
          categoria: 'Roupas',
          descricao: 'Camisa unissex, várias cores',
          image: 'https://via.placeholder.com/300'
        }
      ];
      setProdutos(mockProdutos);
      setProdutosFiltrados(mockProdutos);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = useCallback((filters) => {
    let filtrados = [...produtos];

    if (filters.searchTerm && filters.searchTerm.trim() !== '') {
      const termo = filters.searchTerm.toLowerCase();
      filtrados = filtrados.filter(produto =>
        produto.nome.toLowerCase().includes(termo) ||
        (produto.descricao && produto.descricao.toLowerCase().includes(termo))
      );
    }

    if (filters.category && filters.category !== '') {
      filtrados = filtrados.filter(produto =>
        produto.categoria === filters.category
      );
    }

    if (filters.minPrice !== null && filters.minPrice !== '') {
      filtrados = filtrados.filter(produto =>
        produto.preco >= parseFloat(filters.minPrice)
      );
    }

    if (filters.maxPrice !== null && filters.maxPrice !== '') {
      filtrados = filtrados.filter(produto =>
        produto.preco <= parseFloat(filters.maxPrice)
      );
    }

    setProdutosFiltrados(filtrados);
  }, [produtos]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Carregando produtos...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <ProductFilter 
          onFilterChange={handleFilterChange} 
          categories={[...new Set(produtos.map(p => p.categoria))]}
        />

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            Produtos Encontrados: {produtosFiltrados.length}
          </h3>

          {produtosFiltrados.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Nenhum produto encontrado.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {produtosFiltrados.map(produto => (
                <div key={produto.id}>
                  <ProductCard 
                    produto={produto}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsList;