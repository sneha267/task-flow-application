import {useState} from 'react'

const Faqs1 = () => {
    const [openIndex, setOpenIndex]=useState(null);
    const questions = [
      {
        question: "Can I try taskflow for free?",
        answer:
          "Absolutely. Our Basic plan is free forever, and Professional includes a 14-day free trial. You can explore the workspace before deciding what works best for your team.",
      },
      {
        question: "Do I need a credit card to sign up?",
        answer:
          "No credit card is needed to create a Basic workspace or begin your Professional trial. You can upgrade whenever you're ready.",
      },
      {
        question: "Can I invite people from outside my company?",
        answer:
          "Yes. Invite clients, contractors, or partners to collaborate. You control who can access each project and what they can see.",
      },
      { question: "Can I change or cancel my plan anytime?", answer: "Of course. You can change plans or cancel your paid subscription at any time from your workspace settings." },
    ];
  return (
    <div id="faqs" className="bg-white mb-4 transition-all delay-150 duration-300 ease-in-out text-black max-w-full px-4 mt-2 mx-auto">
      <h1 className="text-4xl mb-2 text-center border-l-4 border-yellow-400 px-4 mt-2 font-extrabold ">
        FAQs
      </h1>
      <div className="max-w-6xl mt-4 mx-auto">
        <div className="mt-4  ">
          {questions.map((faq, index) => (
            <div key={index} className="border-b border-[#dfe7dc]">
              <button
                aria-expanded={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="text-left cursor-pointer w-full flex justify-between items-center font-bold text-[14px] py-4"
              >
                {faq.question}
                <span className="font-normal text-xl">
                    {openIndex===index?"-":"+"}
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openIndex===index ? "grid-rows-[1fr]":"grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                    <p className="pb-4 text-sm">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Faqs1
