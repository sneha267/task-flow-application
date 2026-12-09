

const Footer = () => {
  return (
    <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 lg:px-8 mx-auto bg-black mt-2 pb-10">
      <div className="grid grid-cols-1">
        <div className=" items-center py-4 text-3xl sm:text-4xl text-white font-extrabold">
          <span className=" text-indigo-800 ">task</span>Flow
        </div>
        <p className="text-sm sm:text-base text-[#d5ddd6]">
          Make work feel a little more human.
          <br /> A calmer, clearer way for teams to move forward.
        </p>
        <div className="flex gap-4 mt-2 ">
          <a
            href="https://www.linkedin.com/"
            className="w-7 h-7 place-items-center grid font-size-9  text-sm sm:text-base rounded-full border-2 border-[#526056] text-[#d5ddd6]"
          >
            i
          </a>
          <a
            href="https://www.instagram.com/"
            className="w-7 h-7 place-items-center grid font-size-9 text-sm sm:text-base  rounded-full border-2 border-[#526056] text-[#d5ddd6]"
          >
            ig
          </a>
          <a
            href="https://x.com/"
            className="w-7 h-7 place-items-center grid font-size-9  text-sm sm:text-base rounded-full border-2 border-[#526056] text-[#d5ddd6]"
          >
            X
          </a>
        </div>
      </div>
      <div className="flex flex-col pt-4 mt-2 sm:mt-4  ">
        <a href="https://www.linkedin.com/" className="w-30 text-sm sm:text-base  text-[#d5ddd6]">
          Features
        </a>
        <a href="https://www.linkedin.com/" className="w-30  text-sm sm:text-base   text-[#d5ddd6]">
          Dashboard
        </a>
        <a href="https://www.linkedin.com/" className="w-30  text-sm sm:text-base  text-[#d5ddd6]">
          How-it-works
        </a>
        <a href="https://www.linkedin.com/" className="w-30 text-sm sm:text-base text-[#d5ddd6]">
          Pricing
        </a>
      </div>
      <div className="flex flex-col pt-4 mt-2 sm:mt-4 ">
        <a
          href="aboutus"
          className="w-30 text-sm sm:text-base   text-[#d5ddd6]"
        >
          About us
        </a>
        <a
          href="contact"
          className="w-30   text-sm sm:text-base   text-[#d5ddd6]"
        >
          Contact
        </a>
        <a
          href="help-center"
          className="w-30  text-sm sm:text-base   text-[#d5ddd6]"
        >
          help center
        </a>
        <a href="#faq" className="w-30  text-sm sm:text-base text-[#d5ddd6]">
          FAQs
        </a>
      </div>
      <div className="flex flex-col pt-4 mt-2 sm:mt-4 text-white ">
        <p>GET IN TOUCH</p>
        <a href="#" className="w-30 text-sm sm:text-base text-[#d5ddd6]">
          hello@taskflow.example
        </a>
        <span>Made for the team, evrywhere</span>
      </div>
    </div>
  );
}

export default Footer
