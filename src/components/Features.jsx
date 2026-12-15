

const Features = () => {
  return (
    <div
      id="features"
      className="bg-white mt-10 mb-10 transition-all delay-150 duration-300 ease-in-out text-black max-w-full px-4 mt-2 mx-auto"
    >
      <h1 className="text-4xl mb-2 text-center border-l-4 border-yellow-400 px-4 mt-2 font-extrabold ">
        Features
      </h1>
      <div className="max-w-6xl mt-10 mx-auto text-center">
        <div>Less chaos more momentum</div>
        <h1 className="text-6xl mt-10 text-center">
          Everything your team needs <br />
          to
          <span className="font-semibold text-indigo-800">make progress</span>
        </h1>
        <p className="mt-4">
          One thoughtfull workspace to turn scattered task into meaningfull
          outcomes
        </p>
        <div className="mt-10 text-left animate-appear animation-delay-300">
          <div className="flex">
            <span className="text-3xl icons lavender">▦ </span>
            <h3 className="text-2xl font-bold">Plan with purpose</h3>
          </div>

          <p className="mb-2">
            Turn big goals into clear and managable work. Set priorities,
            owners, and timelines everyone understands.
          </p>
          <button
            className="cursor-pointer hover:scale-105 sm:hover:scale-110 rounded-full text-white bg-indigo-800 px-6 py-2 mt-2
            shadow-lg shadow-black hover:shadow-none outline-black  hover:bg-black hover:text-white hover:scale-105 sm:hover:scale-110 transition-all"
            href="how-it-works"
          >
            Explore Planning
          </button>
        </div>

        <div className="mt-6 place-items-end text-right animate-appear animation-delay-600">
          <div className="flex">
            <span className="text-3xl icons mint">⌘</span>
            <h3 className="text-2xl font-bold">Work as one team</h3>
          </div>

          <p className="mb-2">
            Keep convertions, files, and decisions connected to the work - not
            buried in another app
          </p>
          <button
            className="cursor-pointer hover:scale-105 sm:hover:scale-110 rounded-full text-white bg-indigo-800 px-6 py-2 mt-2
            shadow-lg shadow-black hover:shadow-none outline-black  hover:bg-black hover:text-white hover:scale-105 sm:hover:scale-110 transition-all"
            href="how-it-works"
          >
            Explore Collaborations
          </button>
        </div>
        <div className="text-left mt-6 animate-appear animation-delay-900">
          <div className="flex">
            <span className="text-3xl icons peach">◷</span>
            <h3 className="text-2xl font-bold">Stay ahead of time</h3>
          </div>

          <p className="mb-2">
            See whats due, whats block and whats need attention with a shared
            view of every timeline.
          </p>
          <button
            className="cursor-pointer hover:scale-105 sm:hover:scale-110 rounded-full text-white bg-indigo-800 px-6 py-2 mt-2
            shadow-lg shadow-black hover:shadow-none outline-black  hover:bg-black hover:text-white hover:scale-105 sm:hover:scale-110 transition-all "
            href="how-it-works"
          >
            Explore timelines
          </button>
        </div>
        <div className="mt-6 place-items-end text-right animate-appear animation-delay-1200">
          <div className="flex  items-end">
            <span className="text-3xl icons blue">↗</span>
            <h3 className="text-2xl font-bold">Make smarter moves</h3>
          </div>

          <p className="mb-2">
            Spot Patterns and track progress with simple reports which help your
            team make confident decision.
          </p>
          <button
            className="cursor-pointer hover:scale-105 sm:hover:scale-110 rounded-full text-white bg-indigo-800 px-6 py-2 mt-2
            shadow-lg shadow-black hover:shadow-none outline-black  hover:bg-black hover:text-white hover:scale-105 sm:hover:scale-110 transition-all"
            href="how-it-works"
          >
            Explore insights
          </button>
        </div>
      </div>
    </div>
  );
}

export default Features
