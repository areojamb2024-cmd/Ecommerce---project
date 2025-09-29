const Footer = () => {

  return (
    <footer className="bg-[#F68B1E] text-white gap-20 place-items-center">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4  py-10  ">
        <div>
          <h3 className="font-bold text-lg mb-3 md:text-2xl">Make Money with <br/> Shoporia</h3>
          <ul className="space-y-2 text-sm font-">
            <li><a href="#" className="hover:underline">Sell on </a></li>
            <li><a href="#" className="hover:underline">Affiliate Program</a></li>
            <li><a href="#" className="hover:underline">Advertise with Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3 md:text-2xl">Customer Service</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline font-bold">Help Center</a></li>
            <li><a href="#" className="hover:underline">How to Shop</a></li>
            <li><a href="#" className="hover:underline">Returns & Refunds</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3 md:text-2xl">About Shoporia </h3>
          <ul className="space-y-2 text-sm font-bold">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Our Services</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold text-lg mb-3 md:text-2xl">Download Our App</h3>
          <p className="text-sm mb-3">Get access to exclusive deals!</p>
          <div className="flex space-x-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-10"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-10"
            />
          </div>
        </div>
      </div>

      <div className="bg-black text-gray-300 text-sm py-4  text-center w-full">
        <p>&copy; {new Date().getFullYear()} Shoporia — Built with React & Tailwind</p>
      </div>
    </footer>
  );
}

export default Footer