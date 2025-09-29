import { useCart } from "../context/cartcontext"

const Cart = () => {
    const {cart, removeFromCart, updateQuantity, inCreaseQuantity, deCreaseQuantity, clearCart } = useCart();
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return(
        <div className=" container mx-auto p-4">
            <h1 className="text-xl md:text-2xl font-bold mb-4">Your Cart</h1>
            {cart.length === 0 ? (<p className="text-gray-500">No items in cart.</p>) : ( 
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {cart.map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white shadow rounded-lg justify-between gap-10  border p-3 mb-2 w-[100%]" > 
                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded"/>
                                <h2 className="text-sm md:text-base font-semibold">{item.titl} </h2>
                            <div >
                                <p className="text-orange-600 font-semibold md:mb-8">₦{item.price}</p>
                                <button onClick={() => removeFromCart(item.id)} className="sm:mt-0 bg-red-500 text-white px-3 py-1 rounded   hover:bg-red-600 text-sm mt-6 ">
                                    Remove
                                </button> 
                            </div>
                                <div>
                                    <p className="md:mb-8">Total:₦{item.price * item.quantity}</p>
                                    <button onClick={() => deCreaseQuantity(item.id)} className=" bg-gray-300 px-2 rounded">-</button>
                                    <span onChange={(e) => updateQuantity(item.id, Number(e.target.value))} className="w-16  mx-2">{item.quantity}</span>
                                    <button onClick={() => inCreaseQuantity(item.id)} className=" bg-gray-300 px-2 rounded">+</button> 
                                </div>
                        </div>
                    ))}
                    <h2 className="text-lg font-bold">Grand Total: ₦{total}</h2>
                </div> 
            )}
        </div>
    );          
}



export default Cart