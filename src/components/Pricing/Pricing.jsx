import React from "react";

export default function Pricing() {
  const plans = [
    {
      planName: "Free",
      price: "0",
      advantages: ["Basic task management", "Single User", "Limited Support"],
      isPopular: false,
    },
    {
      planName: "Pro",
      price: "20",
      advantages: [
        "Advanced task management",
        "Collaboration Tools",
        "Priority Support",
      ],
      isPopular: true,
    },
    {
      planName: "Team",
      price: "50",
      advantages: [
        "Team Work Space",
        "Unlimited Projects",
        "Dedicated Support",
      ],
      isPopular: false,
    },
  ];

  return (
    <section className="bg-gray-100 fade-section py-16 md:scroll-mt-24" id="plans">
      <div className="container px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-700  font-semibold relative inline-block after:content-[''] after:block after:w-16 after:h-1 after:bg-gradient-to-r after:from-indigo-600 after:to-purple-600 after:mx-auto after:mt-2">
            Pricing Plans
          </h2>
          <p className="text-slate-500  mt-2">
            Choose The Plan That Fits Your Needs
          </p>
        </div>




        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative shadow-xl rounded-2xl py-8 px-6 text-center border hover:-translate-y-3 transition-transform duration-300 ${
                plan.isPopular
                  ? "bg-gradient-to-b from-indigo-600 to-purple-600 text-white border-none scale-105"
                  : "bg-white  border-gray-200 "
              }`}
            >
              {plan.isPopular && (
                <span className="bg-yellow-500 py-1 px-3 text-white text-sm font-semibold absolute right-3 top-3 rounded-full shadow-md flex items-center gap-1">
                  <i className="fa-solid fa-star"></i> Popular
                </span>
              )}

              <h3
                className={`text-2xl font-bold capitalize ${
                  plan.isPopular
                    ? "text-white"
                    : "text-indigo-600 "
                }`}
              >
                {plan.planName}
              </h3>

              <h4
                className={`text-4xl font-bold mt-4 ${
                  plan.isPopular
                    ? "text-white"
                    : "text-gray-800 "
                }`}
              >
                ${plan.price}
                <span
                  className={`text-base font-medium ${
                    plan.isPopular
                      ? "text-gray-200"
                      : "text-gray-500 "
                  }`}
                >
                  /month
                </span>
              </h4>

              <ul
                className={`mt-6 space-y-3 text-left ${
                  plan.isPopular
                    ? "text-gray-100"
                    : "text-gray-600 "
                }`}
              >
                {plan.advantages.map((adv, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-green-400"></i>
                    {adv}
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
                  plan.isPopular
                    ? "bg-white text-indigo-600 hover:bg-gray-100"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {plan.planName === "Free" ? "Get Started" : "Choose Plan"}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
