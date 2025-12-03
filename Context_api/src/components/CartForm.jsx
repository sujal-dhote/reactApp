import  { useState } from "react";
import { useCart } from "../contexts/addCart";

function CartForm() {
  const [item, setItem] = useState("");
  const { addToCart } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (item.trim()) {
      addToCart({ name: item });
      setItem("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className='flex gap-2'>
      <input
        type='text'
        value={item}
        onChange={(e) => setItem(e.target.value)}
        className='p-2 border border-gray-300 rounded'
        placeholder='Add item to cart'
      />
      <button type='submit' className='bg-blue-500 text-white p-2 rounded'>
        Add to Cart
      </button>
    </form>
  );
}
export default CartForm;