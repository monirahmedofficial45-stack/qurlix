export default function Home() {
  return (
    <main className="min-h-screen bg-[#070B18] text-white">
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-3xl font-bold text-green-400">Qurlix</h1>
        <div className="flex gap-6 text-sm">
          <span>Features</span>
          <span>Pricing</span>
          <span>Login</span>
          <button className="rounded-xl bg-green-500 px-5 py-2 font-semibold text-black">
            Sign Up
          </button>
        </div>
      </nav>

      <section className="px-10 py-20">
        <h2 className="max-w-3xl text-6xl font-bold leading-tight">
          Shorten Links, Track Clicks & Grow Smarter
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-gray-300">
          Qurlix helps you create smart short links, QR codes, analytics,
          campaigns and branded links for your business.
        </p>

        <div className="mt-10 flex max-w-2xl rounded-2xl border border-white/10 bg-white/10 p-2">
          <input
            className="flex-1 bg-transparent px-4 outline-none"
            placeholder="Paste your long URL here..."
          />
          <button className="rounded-xl bg-green-500 px-6 py-3 font-bold text-black">
            Shorten
          </button>
        </div>
      </section>
    </main>
  );
}