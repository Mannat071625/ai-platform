const exchangeRates = {
  USD: 1,
  INR: 83,
  EUR: 0.92,
};

const currencySymbol = {
  USD: "$",
  INR: "₹",
  EUR: "€",
};

const plans = [
  {
    id: 1,
    name: "Starter",
    monthly: 19,
    users: "5 Users",
    automations: "100 Automations",
    support: "Email Support",
  },
  {
    id: 2,
    name: "Pro",
    monthly: 49,
    users: "25 Users",
    automations: "Unlimited",
    support: "Priority Support",
    popular: true,
  },
  {
    id: 3,
    name: "Enterprise",
    monthly: 99,
    users: "Unlimited",
    automations: "Unlimited",
    support: "Dedicated Manager",
  },
];

export function getPricing(currency, yearly) {
  return plans.map((plan) => {
    const monthlyPrice = plan.monthly * exchangeRates[currency];

    const finalPrice = yearly
      ? Math.round(monthlyPrice * 12 * 0.8) // 20% discount
      : Math.round(monthlyPrice);

    return {
      ...plan,
      price: finalPrice,
      symbol: currencySymbol[currency],
    };
  });
}