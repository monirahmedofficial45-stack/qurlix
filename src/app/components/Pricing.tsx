const plans = [
  {
    name: "Free Trial",
    price: "$0",
    period: "3 Days",
    color: "border-gray-700",
    features: [
      "50 Short Links",
      "150K Click Tracking",
      "QR Code Generator",
      "Basic Analytics",
      "Email Support",
    ],
  },
  {
    name: "Pro",
    price: "$15",
    period: "Monthly",
    color: "border-green-500",
    features: [
      "Unlimited Links",
      "Unlimited Clicks",
      "Unlimited QR Codes",
      "API Access",
      "1 Custom Domain",
      "Priority Support",
    ],
  },
  {
    name: "Business",
    price: "$75",
    period: "6 Months",
    color: "border-blue-500",
    features: [
      "Everything in Pro",
      "5 Custom Domains",
      "Team Members",
      "Bulk Link Creator",
      "Premium Analytics",
      "Priority Support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center mb-14">
        <h2 className="text-5xl font-black">Simple Pricing</h2>
        <p className="mt-4 text-gray-400">
          Start free, upgrade when your business grows.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-3xl border ${plan.color} bg-[#171B29] p-8`}
          >
            <h3 className="text-2xl font-bold">{plan.name}</h3>

            <div className="mt-5">
              <span className="text-5xl font-black text-green-400">
                {plan.price}
              </span>
              <span className="text-gray-400 ml-2">/ {plan.period}</span>
            </div>

            <div className="mt-8 space-y-3">
              {plan.features.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-green-400">✔</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button className="mt-10 w-full rounded-xl bg-green-500 py-4 font-bold text-black hover:bg-green-400">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}