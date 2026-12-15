
// import { type } from './../../node_modules/lucide-react/dist/lucide-react.d';

const Contact = () => {
  return (
    <div id="contact" className="">
      <div className=" mb-4 text-center text-black bg-[#f3f6ef] max-w-full p-10 px-4 mt-6 ">
        <div className="bg-indigo-800/20 max-w-7xl rounded p-10 mt-4 mx-auto">
          <p>Your Next Chapter Starts here.</p>
          <h1 className="text-6xl mb-10  border-l-4 border-yellow-400 px-4 mt-10 font-extrabold ">
            Make room for <br />
            <span className="text-indigo-800 "> great work</span>
          </h1>
          <p>
            Get Your Team on the same page amd make y our next big thing happen
          </p>
          <form className="mt-10 mb-10">
            <input
              type="text"
              placeholder="Enter your work here..."
              className="rounded border border-indigo-800 p-2 lg:w-100 md:w-50 "
            />
            <button className="hover:scale-105 sm:hover:scale-110 cursor-pointer rounded bg-indigo-800 text-white lg:p-2 md:p-1 sm:p-4 ml-4 text-sm sm:text-base md:mt-2 xs:mt-2 sm:mt-2">
              Get Started <span className="text-2xl md:text-md">↗</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact
