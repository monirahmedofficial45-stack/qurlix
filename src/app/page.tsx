const pricing = [
  {
    name: "Free Trial",
    price: "$0",
    period: "3 Days",
    desc: "Test Qurlix with real analytics before upgrading.",
    features: [
      "50 Short Links",
      "150K Click Tracking",
      "QR Code Generator",
      "Basic Analytics",
      "No API Access",
      "No Custom Domain",
    ],
  },
  {
    name: "Pro",
    price: "$15",
    period: "Monthly",
    desc: "For creators, marketers and small businesses.",
    features: [
      "Unlimited Links",
      "Unlimited Clicks",
      "Unlimited QR Codes",
      "Advanced Analytics",
      "API Access",
      "1 Custom Domain",
    ],
  },
  {
    name: "Business",
    price: "$75",
    period: "6 Months",
    desc: "For teams, agencies and high-volume campaigns.",
    features: [
      "Everything in Pro",
      "5 Custom Domains",
      "Team Members",
      "Bulk Link Creator",
      "Webhooks",
      "Premium Reports",
    ],
  },
];

const countries = [
  ["🇧🇩", "Bangladesh", "42%"],
  ["🇺🇸", "United States", "21%"],
  ["🇮🇳", "India", "16%"],
  ["🇦🇪", "UAE", "11%"],
];

const liveFeed = [
  "🇧🇩 Bangladesh • Android • Chrome • /promo2026",
  "🇺🇸 USA • iPhone • Safari • /offer",
  "🇮🇳 India • Windows • Edge • /youtube",
  "🇦🇪 UAE • Android • Chrome • /sale",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <nav className="flex items-center justify-between px-6 py-6 lg:px-14">
        <h1 className="text-3xl font-black text-green-400">Qurlix</h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#dashboard">Live Dashboard</a>
          <a href="#">Login</a>
        </div>

        <button className="rounded-full bg-green-500 px-6 py-3 font-bold text-black">
          Start Free
        </button>
      </nav>

      <section className="grid items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-14">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm text-green-300">
            🚀 3 Days Free Trial • 150K Click Tracking
          </div>

          <h2 className="text-5xl font-black leading-tight md:text-7xl">
            Smart Links.
            <br />
            <span className="text-green-400">Real-Time Analytics.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Create short links, QR codes and track every click with live country,
            device, browser and traffic analytics.
          </p>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                className="min-h-14 flex-1 rounded-2xl bg-black/30 px-5 outline-none"
                placeholder="Paste your long URL here..."
              />
              <button className="rounded-2xl bg-green-500 px-8 py-4 font-black text-black">
                Shorten Link
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-green-500/10 p-4 text-sm text-green-200">
              qurlix.com/A8xP29
              <button className="ml-4 rounded-lg bg-green-500 px-3 py-1 font-bold text-black">
                Copy
              </button>
            </div>
          </div>
        </div>

        <div id="dashboard" className="rounded-[2rem] border border-white/10 bg-white/10 p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black">Live World Dashboard</h3>
              <p className="text-sm text-gray-400">Real-time click tracking</p>
            </div>
            <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-300">
              Live
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Total Clicks", "150K"],
              ["Live Visitors", "1,248"],
              ["Countries", "180+"],
              ["Devices", "12"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl bg-black/35 p-5">
                <p className="text-sm text-gray-400">{label}</p>
                <h4 className="mt-2 text-3xl font-black">{value}</h4>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-3xl bg-black/35 p-5">
            <p className="mb-4 text-sm text-gray-400">🌍 Live World Map</p>
            <div className="relative flex h-56 items-center justify-center rounded-2xl bg-[#07111f]">
              <div className="absolute left-[20%] top-[40%] h-4 w-4 rounded-full bg-green-400 shadow-lg shadow-green-400" />
              <div className="absolute left-[48%] top-[35%] h-4 w-4 rounded-full bg-green-400 shadow-lg shadow-green-400" />
              <div className="absolute left-[62%] top-[48%] h-4 w-4 rounded-full bg-green-400 shadow-lg shadow-green-400" />
              <div className="absolute left-[75%] top-[42%] h-4 w-4 rounded-full bg-green-400 shadow-lg shadow-green-400" />
              <span className="text-6xl opacity-30">🌍</span>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-black/35 p-5">
              <p className="mb-4 text-sm text-gray-400">Top Countries</p>
              {countries.map(([flag, name, percent]) => (
                <div key={name} className="mb-3 flex justify-between text-sm">
                  <span>{flag} {name}</span>
                  <span className="text-green-400">{percent}</span>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-black/35 p-5">
              <p className="mb-4 text-sm text-gray-400">Live Activity Feed</p>
              {liveFeed.map((item) => (
                <div key={item} className="mb-3 rounded-xl bg-white/5 px-3 py-2 text-xs text-gray-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-6 py-20 lg:px-14">
        <h3 className="text-center text-4xl font-black">Qurlix Features</h3>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            "Unique Link Every Time",
            "QR Code Generator",
            "Live World Map",
            "Device Analytics",
            "Browser Analytics",
            "API Access",
          ].map((item) => (
            <div key={item} className="rounded-[2rem] border border-white/10 bg-white/10 p-7">
              <div className="mb-5 h-14 w-14 rounded-2xl bg-green-500/20" />
              <h4 className="text-xl font-black">{item}</h4>
              <p className="mt-3 text-gray-400">
                Built for smart campaign tracking and business growth.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="px-6 py-20 lg:px-14">
        <h3 className="text-center text-4xl font-black">Pricing Plans</h3>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricing.map((plan) => (
            <div key={plan.name} className="rounded-[2rem] border border-white/10 bg-white/10 p-8">
              <h4 className="text-2xl font-black">{plan.name}</h4>
              <div className="mt-4">
                <span className="text-5xl font-black text-green-400">{plan.price}</span>
                <span className="ml-2 text-gray-400">/ {plan.period}</span>
              </div>
              <p className="mt-4 text-gray-400">{plan.desc}</p>

              <div className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <p key={f} className="text-sm text-gray-300">✅ {f}</p>
                ))}
              </div>

              <button className="mt-8 w-full rounded-2xl bg-green-500 py-4 font-black text-black">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 Qurlix. Smart Links. Real-Time Growth.
      </footer>
    </main>
  );
}