export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <h2 className="text-3xl font-black text-green-400">Qurlix</h2>
          <p className="mt-4 text-gray-400">
            Smart links, QR codes and real-time analytics for modern marketing.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Product</h3>
          <p className="mt-4 text-gray-400">Features</p>
          <p className="mt-2 text-gray-400">Pricing</p>
          <p className="mt-2 text-gray-400">Analytics</p>
        </div>

        <div>
          <h3 className="font-bold">Resources</h3>
          <p className="mt-4 text-gray-400">API Docs</p>
          <p className="mt-2 text-gray-400">Help Center</p>
          <p className="mt-2 text-gray-400">Contact</p>
        </div>

        <div>
          <h3 className="font-bold">Company</h3>
          <p className="mt-4 text-gray-400">About</p>
          <p className="mt-2 text-gray-400">Privacy</p>
          <p className="mt-2 text-gray-400">Terms</p>
        </div>
      </div>

      <p className="mt-10 text-center text-sm text-gray-500">
        © 2026 Qurlix. Smart Links. Smarter Growth.
      </p>
    </footer>
  );
}