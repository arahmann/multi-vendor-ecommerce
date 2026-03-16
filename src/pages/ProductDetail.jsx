import { useParams } from 'react-router-dom';

function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <div className="py-20 text-center text-2xl">Product not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-96 object-cover rounded-lg shadow-lg"
        />
        
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <p className="text-sm text-gray-500 mb-2">Sold by: <span className="font-medium">{product.vendor}</span></p>
          
          <div className="flex items-center mb-6">
            <span className="text-yellow-500 text-2xl">★</span>
            <span className="ml-2 text-xl">{product.rating}</span>
          </div>
          
          <p className="text-4xl font-bold text-indigo-600 mb-6">${product.price.toFixed(2)}</p>
          
          <p className="text-gray-700 mb-8">{product.description}</p>
          
          <button 
            onClick={() => addToCart(product)}
            className="bg-indigo-600 text-white px-12 py-5 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;