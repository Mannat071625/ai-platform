import { useMemo, useState } from "react";
import { getPricing } from "../data/pricing";

export default function Pricing() {

  const [currency, setCurrency] = useState("USD");
  const [yearly, setYearly] = useState(false);

  const plans = useMemo(() => {
    return getPricing(currency, yearly);
  }, [currency, yearly]);

  return (

    <section
      id="pricing"
      className="section py-28"
    >

      {/* Heading */}

      <div className="max-w-3xl mx-auto text-center">

        <div className="badge">
          PRICING
        </div>

        <h2 className="mt-6 text-5xl font-extrabold">
          Simple Pricing.
          <br />
          Powerful Features.
        </h2>

        <p className="mt-6 text-[#D9E8E2] leading-8">
          Start free. Upgrade whenever your team grows.
          No hidden charges. Cancel anytime.
        </p>

      </div>

      {/* Controls */}

      <div className="mt-12 flex flex-wrap justify-center items-center gap-5">

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="glass px-6 py-3 rounded-full bg-transparent outline-none"
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="INR">INR</option>
        </select>

        <button
          onClick={() => setYearly(!yearly)}
          className="secondary-btn"
        >
          {yearly ? "Annual Billing (Save 20%)" : "Monthly Billing"}
        </button>

      </div>

      {/* Cards */}

      <div className="grid lg:grid-cols-3 gap-8 mt-20">

        {plans.map((plan) => (

  <div
    key={plan.id}
    className={`relative card p-8 flex flex-col ${
      plan.popular
        ? "border-[#FFC801] border-2 scale-105"
        : ""
    }`}
  >

    {plan.popular && (

      <div className="absolute top-5 right-5 rounded-full bg-gradient-to-r from-[#FFC801] to-[#FF9932] px-4 py-1 text-xs font-bold text-black">

        MOST POPULAR

      </div>

    )}

    <h3 className="text-3xl font-bold">

      {plan.name}

    </h3>

    <div className="mt-8 flex items-end gap-2">

      <span className="text-6xl font-extrabold">

        {plan.symbol}
        {plan.price}

      </span>

      <span className="pb-3 text-[#D9E8E2]">

        /{yearly ? "year" : "month"}

      </span>

    </div>

    <div className="mt-10 space-y-5">

      <div className="flex items-center gap-3">

        <div className="h-2 w-2 rounded-full bg-[#FFC801]" />

        <span>{plan.users}</span>

      </div>

      <div className="flex items-center gap-3">

        <div className="h-2 w-2 rounded-full bg-[#FFC801]" />

        <span>{plan.automations}</span>

      </div>

      <div className="flex items-center gap-3">

        <div className="h-2 w-2 rounded-full bg-[#FFC801]" />

        <span>{plan.support}</span>

      </div>

      <div className="flex items-center gap-3">

        <div className="h-2 w-2 rounded-full bg-[#FFC801]" />

        <span>Free Updates</span>

      </div>

      <div className="flex items-center gap-3">

        <div className="h-2 w-2 rounded-full bg-[#FFC801]" />

        <span>24×7 Dashboard</span>

      </div>

    </div>

    <div className="flex-1" />

    <button
      className={`mt-10 rounded-xl py-4 font-semibold transition-all duration-300 ${
        plan.popular
          ? "bg-gradient-to-r from-[#FFC801] to-[#FF9932] text-black hover:scale-105"
          : "border border-[#FFC801] text-[#FFC801] hover:bg-[#FFC801] hover:text-black"
      }`}
    >

      Start Free Trial

    </button>

  </div>

))}

      </div>

    </section>

  );

}