import { Link } from "react-router-dom";
import FeaturedPro from "../Components/featuredproduct";

const Home = () => {
  return (
    <div>
     
      <section className="bg-[url('https://i.pinimg.com/736x/99/b5/82/99b5829dea68eb419ea9629ad4fe53cb.jpg ')] bg-cover bg-center text-black py-20 px-6 text-center md:h-screen place-content-center">
        <h1 className="text-4xl md:text-7xl font-bold mb-4 text-[#e7d6c5]">
          Welcome to Mini Shoporia🛒
        </h1>
        <p className="text-lg mb-7 font-bold text-[#d5bea8]">
          Shop the latest products at the best prices. Fast delivery, secure checkout!
        </p>
        <Link
          to="/products"
          className="bg-[#bf7a35] text-white px-8 py-5 rounded-md font-bold">
           Start Shopping
        </Link>
      </section>

      <section className="py-12 px-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gray-100 p-6 text-center rounded shadow hover:shadow-lg hover:bg-[#bf7a35] hover:text-white hover:cursor-pointer">
            <p className="font-semibold">Electronics</p>
          </div>
          <div className="bg-gray-100 p-6 text-center rounded shadow hover:shadow-lg hover:bg-[#bf7a35] hover:text-white hover:cursor-pointer">
            <p className="font-semibold">Fashion</p>
          </div>
          <div className="bg-gray-100 p-6 text-center rounded shadow hover:shadow-lg hover:bg-[#bf7a35] hover:text-white hover:cursor-pointer">
            <p className="font-semibold">Home & Kitchen</p>
          </div>
          <div className="bg-gray-100 p-6 text-center rounded shadow hover:shadow-lg hover:bg-[#bf7a35] hover:text-white hover:cursor-pointer">
            <p className="font-semibold">Sports</p>
          </div>
        </div>
      </section>

      
      <section className="py-12 px-6 bg-gray-50 place-content-center items-center">
        <FeaturedPro/>
        <div className="text-center mt-6">
          <Link
            to="/products"
            className="bg-[#bf7a35] text-white px-6 py-2 rounded-md"
          >
            View All Products →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;