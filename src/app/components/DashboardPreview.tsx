const countries = [
  ["🇧🇩", "Bangladesh", "42%"],
  ["🇺🇸", "United States", "21%"],
  ["🇮🇳", "India", "16%"],
  ["🇦🇪", "UAE", "11%"],
];

const devices = [
  ["Android", "58%"],
  ["iPhone", "22%"],
  ["Windows", "14%"],
  ["macOS", "6%"],
];

const browsers = [
  ["Chrome", "64%"],
  ["Safari", "18%"],
  ["Edge", "10%"],
  ["Firefox", "8%"],
];

const liveFeed = [
  "🇧🇩 Bangladesh • Android • Chrome • /promo2026",
  "🇺🇸 USA • iPhone • Safari • /offer",
  "🇮🇳 India • Windows • Edge • /youtube",
  "🇦🇪 UAE • Android • Chrome • /sale",
];

export default function DashboardPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 text-center">
        <h2 className="text-5xl font-black">Real-Time Analytics</h2>
        <p className="mt-4 text-gray-400">
          Track countries, devices, browsers and live traffic from one dashboard.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-[#171B29] p-8">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold">🌍 Live World Map</h3>
            <span className="rounded-full bg-green-500/20 px-4 py-1 text-sm text-green-400">
              LIVE
            </span>
          </div>

          <div className="relative flex h-80 items-center justify-center rounded-3xl bg-[#0F1320] overflow-hidden">
            <div className="absolute left-[18%] top-[43%] h-5 w-5 rounded-full bg-green-400 shadow-lg shadow-green-400" />
            <div className="absolute left-[45%] top-[34%] h-5 w-5 rounded-full bg-green-400 shadow-lg shadow-green-400" />
            <div className="absolute left-[62%] top-[48%] h-5 w-5 rounded-full bg-green-400 shadow-lg shadow-green-400" />
            <div className="absolute left-[75%] top-[42%] h-5 w-5 rounded-full bg-green-400 shadow-lg shadow-green-400" />
            <span className="text-9xl opacity-20">🌍</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#0F1320] p-5">
              <p className="text-gray-400">Live Clicks</p>
              <h4 className="mt-2 text-3xl font-black text-green-400">1,248</h4>
            </div>
            <div className="rounded-2xl bg-[#0F1320] p-5">
              <p className="text-gray-400">Countries</p>
              <h4 className="mt-2 text-3xl font-black">203</h4>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-3xl border border-white/10 bg-[#171B29] p-6">
            <h3 className="mb-5 text-xl font-bold">Top Countries</h3>
            {countries.map(([flag, name, percent]) => (
              <div key={name} className="mb-4 flex items-center justify-between">
                <span>{flag} {name}</span>
                <span className="font-bold text-green-400">{percent}</span>
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#171B29] p-6">
              <h3 className="mb-5 text-xl font-bold">📱 Devices</h3>
              {devices.map(([name, percent]) => (
                <div key={name} className="mb-4 flex justify-between">
                  <span>{name}</span>
                  <span className="text-green-400">{percent}</span>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#171B29] p-6">
              <h3 className="mb-5 text-xl font-bold">🌐 Browsers</h3>
              {browsers.map(([name, percent]) => (
                <div key={name} className="mb-4 flex justify-between">
                  <span>{name}</span>
                  <span className="text-green-400">{percent}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#171B29] p-6">
            <h3 className="mb-5 text-xl font-bold">🔔 Live Activity Feed</h3>
            {liveFeed.map((item) => (
              <div key={item} className="mb-3 rounded-2xl bg-[#0F1320] px-4 py-3 text-sm text-gray-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}