import { useEffect, useState } from 'react'
 import CartForm from './components/CartForm'
 import CartItem from './components/CartItem'
import './App.css'
import { CartProvider } from './contexts/addCart'

function App() {
const [carts, setCarts] = useState([]);

const addToCart = (item) => {
  setCarts((prev) => [...prev, { id: Date.now(), ...item }]);
};

const updateCart = (id, item) => {
  setCarts((prev) =>
    prev.map((cartItem) => (cartItem.id === id ? { ...cartItem, ...item } : cartItem))
  );
};

const removeFromCart = (id) => {
  setCarts((prev) => prev.filter((cartItem) => cartItem.id !== id));
};

const clearCart = () => {
  setCarts([]);
};  
  

useEffect(() => {
  const carts = JSON.parse(localStorage.getItem("carts"))
  if (carts && carts.length > 0) {
    setCarts(carts)
  }
}, [])

useEffect(() => {
  localStorage.setItem("carts", JSON.stringify(carts))
}, [carts]) 


  return (
    <CartProvider value={{carts, addToCart, updateCart, removeFromCart, clearCart }}>
      <div className='bg-[#6b5142] min-h-screen py-8'>
         <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
        <h1 className='text-2xl font-bold text-center mb-8 mt-2'>Shopping Cart</h1>
        <div className='mt-4'>
          {/* {form } */}
          <CartForm />
          </div>
           <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add cartItem here */}
                        {carts.map((cart) => (
                          <div key={cart.id}
                          className='w-full'
                          >
                            <CartItem cart={cart} />
                          </div>
                        ))}
                    </div>
           </div>
      </div>
    </CartProvider>
  )
}

export default App
