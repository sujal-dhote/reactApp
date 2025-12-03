import React, {useState} from 'react'
import { useCart } from '../contexts';

function CartItem({ cart }) {
    const [iscartEditable, setIscartEditable] = useState(false);
    const [itemName, setItemName] = useState(cart.cart);
    const { updateCartItem, removeCartItem, clearCart } = useCart();
const editCartItem = () => {   
    updateCartItem(cart.id, { ...cart, cart: itemName });
    setIscartEditable(false); 
}

const clearCartAll = () => {
    clearCart();
}



    return (
        <div className={`cart-item border p-4 rounded-lg shadow-md flex items-center gap-4 mb-4 ${cart.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`}>

            <input type="button"
            className='border p-2 rounded-lg bg-red-500 text-white'
            checked={cart.completed}
            onClick={clearCartAll}
             />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${iscartEditable ? "border-black/10 px-2" : "border-transparent"} ${cart.completed ? "line-through" : ""}`}
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                readOnly={!iscartEditable}
            />  
             <button  className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
             onClick={() => {
                if (cart.completed) return;

                if (iscartEditable) {
                    editCartItem();
                } else setIscartEditable((prev) => !prev);
            }}
            disabled={cart.completed}           
             >
                {iscartEditable ? "📁" : "✏️"}

             </button>
                <button className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => removeCartItem(cart.id)}
                disabled={cart.completed}
                >
                    🗑️
                </button>

        </div>
    );
}

export default CartItem;
