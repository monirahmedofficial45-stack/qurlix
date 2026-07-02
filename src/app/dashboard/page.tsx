export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-3xl font-extrabold text-green-400">
              Qurlix Dashboard
            </h1>
            <p className="text-sm text-gray-400">
              Welcome back! Manage your smart links.
            </p>
          </div>

          <button className="rounded-xl bg-red-500 px-5 py-3 font-bold text-white hover:bg-red-600">
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-4">
          {[
            ["🔗 Total Links", "0"],
            ["👆 Total Clicks", "0"],
            ["🌍 Countries", "0"],
            ["📱 QR Codes", "0"],
          ].map(([title, value]) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-[#171B29] p-6"
            >
              <p className="text-gray-400">{title}</p>
              <h2 className="mt-3 text-4xl font-black text-green-400">
                {value}
              </h2>
            </div>
          ))}
        </div>

        {/* Create Link */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#171B29] p-8">
          <h2 className="text-2xl font-bold">
            Create New Short Link
          </h2>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row">
            <input
              type="text"
              placeholder="Paste your long URL..."
              className="flex-1 rounded-xl border border-white/10 bg-[#0F1320] p-4 outline-none"
            />

            <button className="rounded-xl bg-green-500 px-8 py-4 font-bold text-black hover:bg-green-400">
              Shorten
            </button>
          </div>
        </div>

        {/* Recent Links */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#171B29] p-8">
          <h2 className="mb-6 text-2xl font-bold">
            Recent Links
          </h2>

          <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-gray-500">
            No links created yet.
          </div>
        </div>
      </div>
    </main>
  );
}