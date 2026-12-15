import {useState} from "react"
import { ToggleRight, ToggleLeft } from "lucide-react";
const Pricing = () => {
  const defaultValue=10
  const [data, setData] = useState(defaultValue);
  const [isHighLighted, setIsHighLighted] = useState(false);
  const handleClick=()=>{
    if (!isHighLighted){
      setData(defaultValue - 2);
      setIsHighLighted(true);
    }else{
      setData(defaultValue);
      setIsHighLighted(false);
    }
      
  }
  return (
    <div id="pricing" className="mt-10 bg-white mb-4  text-black max-w-full px-4 mt-2 mx-auto">
      <h1 className="text-4xl mb-2 text-center border-l-4 border-yellow-400 px-4 mt-2 font-extrabold ">
        Pricing
      </h1>
      <div className="text-center max-w-6xl mt-4 mx-auto transition-all animate-appear animation-delay-900">
        <div>SIMPLE, HONEST PRICING</div>
        <h1 className="text-6xl mt-10 ">
          A plan for every <br />
          <span className="font-semibold text-indigo-800">kind of team.</span>
        </h1>
        <p className="mt-4">
          Start free. Find your rhythm. Upgrade when you're ready.
        </p>
        <span
          className={`${!isHighLighted ? "font-extrabold" : "font-normal"}`}
        >
          Monthly
        </span>
        {isHighLighted ? (
          <button
            className={`${isHighLighted ? "text-[#53cf2d]" : "text-[#e81a1a]"}`}
            onClick={handleClick}
          >
            <ToggleRight size={30} strokeWidth={1.5} />
          </button>
        ) : (
          <button
            className={`${!isHighLighted ? "text-[#e81a1a]" : "text-[#53cf2d]"}`}
            onClick={handleClick}
          >
            <ToggleLeft size={30} strokeWidth={1.5} />
          </button>
        )}
        {/* <ToggleLeft /> */}
        <span className={`${isHighLighted ? "font-extrabold" : "font-normal"}`}>
          Yearly
        </span>
        <div className="mt-10 flex flex-col  md:flex-row justify-between gap-20">
          <div className="bg-indigo-800/20 px-4 flex-1 border-indigo-800 hover:border-2   hover:scale-105 rounded-[11px] border-2 ">
            <h1 className="mb-5 font-extrabold px-4 mt-2 mx-auto  underline decoration-2">
              BASIC
            </h1>
            <h2 className="text-xl font-semibold">For the fresh starters.</h2>
            <p>The essentials to get your personal projects in motion.</p>
            <div className="flex items-baseline gap-2 px-10">
              <h1 className="text-6xl font-extrabold mt-4 mb-2">$0</h1>
              <span className="text-sm text-gray-500">/ user / month</span>
            </div>
            <button className="shadow-lg shadow-black cursor-pointer hover:scale-105 scale-95 sm:hover:scale-100  w-full  rounded px-4 bg-indigo-800 text-white py-2">
              Get started for free
            </button>
            <h3 className="text-left font-semibold px-4 mt-4 mx-auto">
              What's Included?
            </h3>
            <ul className="text-left px-6 mt-2 mx-auto text-lg mb-6">
              <li>- Upto three projects</li>
              <li>- Unlimited Task</li>
              <li>- Basic Task views</li>
              <li>- 1GB file storage</li>
              <li>- Community Support</li>
            </ul>
          </div>
          <div className="px-4 border-2 border-indigo-800  flex-1   hover:scale-105  rounded-[11px]">
            <h1 className="mb-5 font-extrabold px-4 mt-2 mx-auto  underline decoration-2 hover:decoration-yellow-900">
              PRO
            </h1>
            <h2 className="text-xl font-semibold">For teams in their flow.</h2>
            <p>More ways to collaborate, plan, and deliver great work.</p>
            <div className="flex items-baseline gap-2  px-10">
              <h1 className="text-6xl font-extrabold mt-4 mb-2">${data}</h1>
              <span className="text-sm text-gray-500">/ user / month</span>
            </div>
            <button className="shadow-lg shadow-black cursor-pointer hover:scale-105 scale-95 sm:hover:scale-100  w-full  rounded px-4 bg-indigo-800 text-white py-2">
              Start 14-day free trial
            </button>
            <h3 className="text-left font-semibold px-4 mt-4 mx-auto">
              What's Included?
            </h3>
            <ul className="text-left px-6 mt-2 mx-auto text-lg">
              <li>- Unlimited projects</li>
              <li>- Timeline and workload views</li>
              <li>- Advance reporting</li>
              <li>- 100GB file storage</li>
              <li>- Priority Support</li>
            </ul>
          </div>
          <div className="flex-1 px-4 border-indigo-800 shadow-lg   hover:scale-105  rounded-[11px] border-2">
            <h1 className="mb-5 font-extrabold px-4 mt-2 mx-auto  text-xl underline decoration-2">
              PREMIUM
            </h1>
            <h2 className="text-xl font-semibold">For work at every scale.</h2>
            <p>Advanced control and support for growing organizations.</p>
            <h1 className="text-4xl font-extrabold mt-4 mb-4">Lets Talk</h1>
            <button className="shadow-lg shadow-black cursor-pointer hover:scale-105 scale-95 sm:hover:scale-100 w-full  rounded px-4 bg-indigo-800 text-white py-2">
              Contact Sales
            </button>
            <h3 className="text-left font-semibold px-4 mt-4 mx-auto">
              What's Included?
            </h3>
            <ul className="text-left px-6 mt-2 mx-auto text-lg overflow-hidden">
              <li>- SSO an avanced security</li>
              <li>- Custom roles & permissions</li>
              <li>- Dedicate success manager</li>
              <li>- unlimited file storage</li>
              <li>- Custom Onboarding</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing
