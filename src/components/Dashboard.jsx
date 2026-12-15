import React from 'react'

const Dashboard = () => {
  return (
    <div className="bg-[#f3f6ef] py-6 sm:py-8 lg:py-10 mt-10 mb-4 w-full px-4 sm:px-6  mx-auto">
      <div className="flex flex-col lg:flex-row max-w-6xl mt-4 mx-auto gap-6 lg:gap-10 lg:text-start text-center ">
        <div className="flex-1 lg:flex-row max-w-3xl mt-4 mx-auto gap-6 lg:gap-10  ">
          <p>THE CALMER WAY TO GET WORK DONE</p>
          <h1 className="text-6xl   mt-2 font-extrabold ">
            Big plans.<p className="text-indigo-800"> Clear progress.</p>
          </h1>
          <p className="text-justify mt-5">
            Bring your projects, people, and priorities together. TaskFlow gives
            your team the clarity to focus on work that moves you forward.
          </p>
          <div className="mt-6 min-w-0">
            <button className="shadow-lg shadow-indigo-100 hover:scale-105 sm:hover:scale-110 cursor-pointer rounded bg-black text-white p-1 sm:p-2 sm:mb-2  text-sm sm:text-base ">
              Get Started <span className="text-2xl">↗</span>
            </button>
          </div>
        </div>
        <div className="flex-1 lg:flex-row max-w-3xl mt-4 mx-auto gap-6 lg:gap-10 ">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2 px-4 mt-2 font-extrabold ">
            <img src="https://www.getly.store/_next/image?url=https%3A%2F%2Fpub-94bac7ffddcd49979b3fd722ae492e58.r2.dev%2Fimages%2F7a72d80a-a834-4eef-958e-5b05906652a2%2FZawjnh92wN0wEc5HOXzJN.png&w=1920&q=80"/>
          </h1>
        </div>
      </div>
      <div className=" mt-10 w-full mx-auto">
        <hr className="text-indigo-800/20" />
      </div>
      <div className="text-center mt-10 w-full ">
        <p>TEAMS MOVE FORWARD WITH TASKFLOW</p>
        <div className="flex ">
          {/* <ul className="flex text-xl mt-10 mx-auto text-[oklch(70.9%_0.01_56.259)] sm:flex md:flex-col  font-semibold gap-60"> */}
          <ul className="flex flex-col mt-10 md:flex-row items-center justify-center flex-wrap gap-6 md:gap-12 lg:gap-24 xl:gap-36 mx-auto text-lg md:text-xl font-semibold text-[oklch(70.9%_0.01_56.259)]">
            <li>NorthStar</li>
            <li>Layers</li>
            <li>Vertex</li>
            <li>Orbit</li>
            <li>Brightside</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard
