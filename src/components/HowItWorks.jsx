

const HowItWorks = () => {
  return (
    <div id="how-it-works" className="bg-[#f3f6ef] py-6 sm:py-8 lg:py-10 mt-10 mb-4 transition-all delay-150 duration-300 ease-in-out text-black w-full px-3 sm:px-6 lg:px-8 mt-2 mx-auto">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2 text-center border-l-4 border-yellow-400 px-4 mt-2 font-extrabold ">
        How it works?
      </h1>
      <div className="flex flex-col lg:flex-row max-w-6xl mt-4 mx-auto gap-6 lg:gap-10">
        <div className="flex-1 mt-4 w-full lg:text-start text-center">
          <p className="lg:text-start text-center">GET Up and keep running</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4">
            From "what if"
            <br /> to <span className="text-indigo-800"> what's next? </span>
          </h2>
          <p className="w-full max-w-md mt-4 text-sm sm:text-base">
            Getting organized shouldn't become another project. Start small,
            invite your team, and build momentum together.
          </p>
          <button className="shadow-lg shadow-black hover:scale-105 sm:hover:scale-110 rounded bg-black text-white p-3 sm:p-4 mt-6 sm:mt-8 text-sm sm:text-base">
            Create your workspace <span className="text-2xl">↗</span>
          </button>
        </div>
        <div className="flex mt-4 ">
          <div className="flex-1 ">
            <div className="flex border-b border-t px-2 sm:px-4 py-4 sm:py-6">
              <span className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl  ">
                01
              </span>
              <div className="flex-1 ml-2 min-w-0">
                <h1 className="text-base sm:text-lg lg:text-xl">
                  Bring your work together
                </h1>

                <p className="text-xs sm:text-sm lg:text-base">
                  Create a workspace and add the projects your team is already
                  working on.
                </p>
              </div>
              <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons lavender">
                ▦{" "}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex border-b px-2 sm:px-4 py-4 sm:py-6">
                <span className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl">
                  02
                </span>
                <div className="flex-1 ml-2 min-w-0">
                  <h1 className="text-base sm:text-lg lg:text-xl">
                    Make ownership clear
                  </h1>
                  <p className="text-xs sm:text-sm lg:text-base">
                    Break projects into tasks, assign owners, and agree on what
                    matters most.
                  </p>
                </div>
                <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons peach">
                  ⌘
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex border-b px-2 sm:px-4 py-4 sm:py-6">
                <span className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl">
                  03
                </span>
                <div className="flex-1 ml-2 min-w-0">
                  <h1 className="text-base sm:text-lg lg:text-xl">
                    Move forward, together
                  </h1>
                  <p className="text-xs sm:text-sm lg:text-base">
                    Share updates, follow progress, and celebrate the milestones
                    along the way.
                  </p>
                </div>
                <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons blue">
                  ↗
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks
