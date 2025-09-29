import { useEffect, useState } from "react";
import { useCart } from "../context/cartcontext";




 const FeaturedPro = () => {
   const [products, setProducts ] = useState([]);
   const {addToCart} = useCart();

  useEffect(() => {
      fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => setProducts(data.slice(0,5)));
    }, [])

   return (

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 px-4 my-4">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg p-2 shaw-sm hover:shadow-md transition">
          <div clas>
            <img src={product.image} alt={product.title} className="w-full h-32 sm-h-40 md:h-48 object-cover rouned" />
          </div>
          <h2 className="text-sm sm:text-base font-semibold mt-2 truncate">{product.title}</h2>
          <p className="text-orange-600 font-bold text-sm sm:text-base">Price : ₦{product.price}</p>
        </div>
      ))}
    </div>
   );
  }


export default FeaturedPro