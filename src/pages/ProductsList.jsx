import { useState, useEffect } from 'react';
import api from '../services/api.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm.jsx';

function ProductsList(){
    const navigate = useNavigate();
    const [produtos, setProdutos] = useState([])
    
    
    useEffect( ()=>{
        api.get('/api/produtos')
            .then((res) => setProdutos(res.data))
            .catch((erro) => console.log('Erro ao buscar produtos', erro));
    }, []
);

return (
    <div className="container">
        <h2>Produtos</h2>
        <div className="grid">
            {produtos.map((produto) => (
                <ProductCard key = {produto.id} produto={produto}/>
            )
        )}
         </div>
    </div>
);
}

export default ProductsList;









    

   
  
  