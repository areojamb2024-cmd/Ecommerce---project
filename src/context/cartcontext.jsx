import { useContext, useEffect, useState } from "react";
import CartContext from "./createcart";


export const useCart = () => useContext(CartContext);


export const CartProvider = ({ children}) => {
    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
    });
    useEffect(()=>{
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);
    const addToCart = (product) => {
        setCart((prev) => {
            const exists = prev.find((item)=> item.id === product.id);
            if (exists) {
                return prev.map((item) => item.id === product.id
                    ? {...item, quantity:item.quantity + 1 } :item);
                }
                return[...prev, {...product, quantity: 1 }];
         } 
        );
    };


    const removeFromCart = (id) => {
        console.log("removing from Cart:",id);
        setCart((prev) => prev.filter((item) => item.id !== id));
    };


    const UpdateQUantity = (id, quantity ) => {
        if (quantity < 1) return(
            setCart((prev) => prev.map((item) => item.id === id ? {...item,quantity} : item)
        ));
    };
    

    const inCreaseQuantity = (id) => {
        setCart((prev) =>   
            prev.map((item) => item.id === id ? {...item,quantity : item.quantity + 1 } : item)
        );
    };

    const deCreaseQuantity =(id) => {
            setCart((prev) => prev.map((item) => item.id === id ? {...item, quantity : item.quantity - 1} : item)
            .filter((item) => item.quantity > 0 )
        );
    }

    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart,UpdateQUantity,inCreaseQuantity,deCreaseQuantity,clearCart }}>
            {children}
        </CartContext.Provider>
    );
};