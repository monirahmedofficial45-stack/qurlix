export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
      <h1 className="text-3xl font-black text-green-400">
        Qurlix
      </h1>

      <div className="hidden md:flex gap-8 text-gray-300">
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">Analytics</a>
        <a href="#">API</a>
        <a href="#">Docs</a>
      </div>

      <div className="flex gap-3">
        <button className="px-5 py-2 rounded-xl border border-green-500 text-green-400">
          Login
        </button>

        <button className="px-5 py-2 rounded-xl bg-green-500 text-black font-bold">
          Start Free
        </button>
      </div>
    </nav>
  );
}