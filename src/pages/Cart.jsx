function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: newQty } : item
    ));
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8">Start shopping and add some products!</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        {cart.map(item => (
          <div key={item.id} className="flex items-center border-b py-6 last:border-b-0">
            <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded" />
            
            <div className="ml-6 flex-1">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-gray-600">Sold by: {item.vendor}</p>
              <p className="text-indigo-600 font-bold mt-1">${item.price.toFixed(2)}</p>
            </div>
            
            <div className="flex items-center mx-8">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >-</button>
              <span className="mx-4 font-medium">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >+</button>
            </div>
            
            <div className="text-right">
              <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:text-red-800 text-sm mt-2"
              >Remove</button>
            </div>
          </div>
        ))}
        
        <div className="mt-8 flex justify-between items-center border-t pt-6">
          <div>
            <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
          </div>
          <button className="bg-green-600 text-white px-10 py-4 rounded-lg hover:bg-green-700">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;