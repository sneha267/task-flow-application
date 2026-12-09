// import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <>
      <nav className="sticky to-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-indigo-900/50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div to="/" className="flex justify-between items-center text-white">
            <div className="flex-1 min-w-0">
              <div className="flex text-2xl sm:text-3xl md:text-4xl font-extrabold">
                <span className="flex text-indigo-800 ">task</span>
                Flow
              </div>
              <p className="text-xs sm:text-sm ">
                Smart Project Management Platform
              </p>
            </div>
            <ul className="flex flex-wrap justify-end gap-2 sm:gap-3 md:gap-5 font-md items-center max-w-lg cursor-pointer">
              <li className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 shadow-lg shadow-indigo-500/50 hover:shadow-none outline-indigo-900 rounded-full hover:bg-indigo-800 hover:scale-105 sm:hover:scale-110 transition-all">
                <a href="#features"> Home</a>
              </li>
              <li className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 shadow-lg shadow-indigo-500/50 hover:shadow-none outline-indigo-900 rounded-full hover:bg-indigo-800 hover:scale-105 sm:hover:scale-110 transition-all">
                <a href="#features">Features</a>
              </li>
              <li className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 shadow-lg shadow-indigo-500/50 hover:shadow-none outline-indigo-900 rounded-full hover:bg-indigo-800 hover:scale-105 sm:hover:scale-110 transition-all">
                <a href="#pricing">Pricing</a>
              </li>
              <li className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 shadow-lg shadow-indigo-500/50 hover:shadow-none outline-indigo-900 rounded-full hover:bg-indigo-800 hover:scale-105 sm:hover:scale-110 transition-all">
                <a href="#howitworks">How it works</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
