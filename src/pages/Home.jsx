import ProductCard from '../components/shop/ProductCard';

function Home({ products, addToCart }) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">Multi-Vendor Marketplace</h1>
          <p className="text-xl mb-10">Shop from trusted vendors in one place • Secure • Fast</p>
          <button className="bg-white text-indigo-600 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100">
            Browse Products
          </button>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Featured Products</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;