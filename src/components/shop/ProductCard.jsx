function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <img 
        src={product.image} 
        alt={product.title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">{product.title}</h3>
        <p className="text-sm text-gray-500">Sold by: {product.vendor}</p>
        <div className="flex items-center mt-1">
          <span className="text-yellow-500">★</span>
          <span className="ml-1 text-sm">{product.rating}</span>
        </div>
        <p className="mt-2 text-xl font-bold text-indigo-600">${product.price.toFixed(2)}</p>
        
        <button 
          onClick={() => onAddToCart(product)}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;