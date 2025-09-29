import { useEffect, useState } from "react";
import { useCart } from "../context/cartcontext";

// const products = [
//   { id: 1, name: "Sneakers", price: 15000, image: "https://via.placeholder.com/150" },
//   { id: 2, name: "Backpack", price: 8000, image: "https://via.placeholder.com/150" },
//   { id: 3, name: "Smart Watch", price: 25000, image: "https://via.placeholder.com/150" },

//   {
//     id: 1,
//     name: "Infinix Hot 40 Pro (8GB RAM, 256GB ROM)",
//     price: 145000,
//     image: "https://ng.jumia.is/cms/external/pet/Infinix-Hot-40-Pro.jpg",
//   },
//   {
//     id: 2,
//     name: "Tecno Spark 20 (4GB RAM, 128GB ROM)",
//     price: 98000,
//     image: "https://ng.jumia.is/cms/external/pet/Tecno-Spark-20.jpg",
//   },
//   {
//     id: 3,
//     name: "Samsung Galaxy A15 (6GB RAM, 128GB ROM)",
//     price: 165000,
//     image: "https://ng.jumia.is/cms/external/pet/Samsung-Galaxy-A15.jpg",
//   },
//   {
//     id: 4,
//     name: "Oraimo Power Bank 27,000mAh",
//     price: 18500,
//     image: "https://ng.jumia.is/cms/external/pet/Oraimo-Powerbank.jpg",
//   },
//   {
//     id: 5,
//     name: "Sony Wireless Bluetooth Headset",
//     price: 22000,
//     image: "https://ng.jumia.is/cms/external/pet/Sony-Headset.jpg",
//   },
//   {
//     id: 6,
//     name: "HP 255 G8 Laptop Ryzen 5, 8GB RAM",
//     price: 365000,
//     image: "https://ng.jumia.is/cms/external/pet/HP-Laptop.jpg",
//   },
//   {
//     id: 7,
//     name: "Men's Corporate Oxford Shoes",
//     price: 18000,
//     image: "https://ng.jumia.is/cms/external/pet/Men-Oxford-Shoes.jpg",
//   },
//   {
//     id: 8,
//     name: "Women's Leather Handbag",
//     price: 13500,
//     image: "https://ng.jumia.is/cms/external/pet/Women-Handbag.jpg",
//   },
//   {
//     id: 9,
//     name: "LG 3HP Split Air Conditioner",
//     price: 415000,
//     image: "https://ng.jumia.is/cms/external/pet/LG-AirConditioner.jpg",
//   },
//   {
//     id: 10,
//     name: "Nexus Double Door Refrigerator 200L",
//     price: 210000,
//     image: "https://ng.jumia.is/cms/external/pet/Nexus-Refrigerator.jpg",
//   },
//   {
//     id: 11,
//     name: "Binatone Standing Fan 18”",
//     price: 24500,
//     image: "https://ng.jumia.is/cms/external/pet/Binatone-Fan.jpg",
//   },
//   {
//     id: 12,
//     name: "Men's Polo T-Shirt Classic",
//     price: 5500,
//     image: "https://ng.jumia.is/cms/external/pet/Men-Polo.jpg",
//   },
//   {
//     id: 13,
//     name: "Adidas Unisex Sneakers",
//     price: 19500,
//     image: "https://ng.jumia.is/cms/external/pet/Adidas-Sneakers.jpg",
//   },
//   {
//     id: 14,
//     name: "Hisense 50'' Smart 4K TV",
//     price: 320000,
//     image: "https://ng.jumia.is/cms/external/pet/Hisense-TV.jpg",
//   },
//   {
//     id: 15,
//     name: "iPhone 13 Pro Max 256GB",
//     price: 690000,
//     image: "https://ng.jumia.is/cms/external/pet/iPhone-13-ProMax.jpg",
//   },
//   {
//     id: 16,
//     name: "Men's Stainless Steel Wristwatch",
//     price: 11000,
//     image: "https://ng.jumia.is/cms/external/pet/Men-Watch.jpg",
//   },
//   {
//     id: 17,
//     name: "Women's Heels Sandals",
//     price: 12500,
//     image: "https://ng.jumia.is/cms/external/pet/Women-Heels.jpg",
//   },
//   {
//     id: 18,
//     name: "3-Seater Leather Sofa",
//     price: 275000,
//     image: "https://ng.jumia.is/cms/external/pet/Leather-Sofa.jpg",
//   },
//   {
//     id: 19,
//     name: "Nexus 4-Burner Gas Cooker",
//     price: 105000,
//     image: "https://ng.jumia.is/cms/external/pet/Nexus-Cooker.jpg",
//   },
//   {
//     id: 20,
//     name: "Baby Stroller Lightweight",
//     price: 48000,
//     image: "https://ng.jumia.is/cms/external/pet/Baby-Stroller.jpg",
//   },
// ];


 const Products = () => {
   const [products, setProducts ] = useState([]);
   const {addToCart} = useCart();

  useEffect(() => {
      fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => setProducts(data));
    }, [])

   return (

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-3  my-4 ">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg p-2 shaw-sm hover:shadow-md transition">
          <div clas>
            <img src={product.image} alt={product.name} className="w-full h-32 sm-h-40 md:h-48 object-cover rouned" />
          </div>
          <h2 className="text-sm sm:text-base font-semibold mt-2 truncate">{product.title}</h2>
          <p className="text-orange-600 font-bold text-sm sm:text-base">Price : ₦{product.price}</p>
          <button onClick={() => addToCart(product)}
           className="bg-orange-600 hover:bg-orange-700 text-white w-full rounded py-1 mt-2 text-sm sm:text-base">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
   );
  }


export default Products