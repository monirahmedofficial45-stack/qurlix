export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

      {/* Left */}
      <div>

        <span className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-green-400 text-sm">
          🚀 Smart URL Shortener Platform
        </span>

        <h1 className="mt-8 text-6xl lg:text-7xl font-black leading-tight">
          Short Links.
          <br />
          <span className="text-green-400">
            Smarter Growth.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 text-lg leading-8 max-w-xl">
          Create branded short links, QR Codes, powerful analytics,
          live traffic monitoring and real-time click tracking from
          anywhere in the world.
        </p>

        {/* URL Box */}

        <div className="mt-10 flex rounded-2xl overflow-hidden border border-white/10 bg-[#171B29]">

          <input
            type="text"
            placeholder="Paste your long URL here..."
            className="flex-1 bg-transparent px-6 py-5 outline-none text-white"
          />

          <button className="bg-green-500 px-8 font-bold text-black hover:bg-green-400 duration-300">
            Shorten
          </button>

        </div>

        <div className="flex gap-8 mt-6 text-sm text-gray-400">

          <span>✅ Free Trial</span>

          <span>✅ 150K Clicks</span>

          <span>✅ QR Code</span>

        </div>

      </div>

      {/* Right Dashboard */}

      <div className="rounded-3xl border border-white/10 bg-[#171B29] p-8">

        <div className="flex justify-between items-center">

          <h2 className="text-2xl font-bold">
            Live Dashboard
          </h2>

          <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
            LIVE
          </span>

        </div>

        <div className="grid grid-cols-2 gap-5 mt-8">

          <div className="bg-[#0F1320] rounded-2xl p-5">
            <p className="text-gray-400">Total Links</p>
            <h3 className="text-4xl font-bold mt-2">
              18,420
            </h3>
          </div>

          <div className="bg-[#0F1320] rounded-2xl p-5">
            <p className="text-gray-400">Total Clicks</p>
            <h3 className="text-4xl font-bold mt-2">
              984K
            </h3>
          </div>

          <div className="bg-[#0F1320] rounded-2xl p-5">
            <p className="text-gray-400">Countries</p>
            <h3 className="text-4xl font-bold mt-2">
              203
            </h3>
          </div>

          <div className="bg-[#0F1320] rounded-2xl p-5">
            <p className="text-gray-400">Live Users</p>
            <h3 className="text-4xl font-bold mt-2 text-green-400">
              1,842
            </h3>
          </div>

        </div>

        {/* Graph */}

        <div className="mt-8 rounded-2xl bg-[#0F1320] p-6">

          <div className="flex items-end justify-between h-48">

            <div className="w-10 h-14 rounded bg-green-500"></div>

            <div className="w-10 h-24 rounded bg-green-500"></div>

            <div className="w-10 h-20 rounded bg-green-500"></div>

            <div className="w-10 h-36 rounded bg-green-500"></div>

            <div className="w-10 h-28 rounded bg-green-500"></div>

            <div className="w-10 h-44 rounded bg-green-500"></div>

            <div className="w-10 h-32 rounded bg-green-500"></div>

          </div>

        </div>

      </div>

    </section>
  );
}