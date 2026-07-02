const features = [
  {
    title: "Unique Link Every Time",
    text: "Same long URL দিলেও প্রতিবার নতুন short link তৈরি হবে।",
    icon: "🔗",
  },
  {
    title: "QR Code Generator",
    text: "প্রতিটি short link-এর জন্য auto QR code generate হবে।",
    icon: "📱",
  },
  {
    title: "Live World Map",
    text: "কোন country থেকে click আসছে সেটা live map-এ দেখা যাবে।",
    icon: "🌍",
  },
  {
    title: "Device Analytics",
    text: "Android, iPhone, Windows, macOS — সব device track হবে।",
    icon: "💻",
  },
  {
    title: "Browser Analytics",
    text: "Chrome, Safari, Edge, Firefox — কোন browser থেকে click এসেছে দেখা যাবে।",
    icon: "🌐",
  },
  {
    title: "API Access",
    text: "অন্য website বা app থেকে automatic short link create করা যাবে।",
    icon: "⚙️",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="text-5xl font-black">Powerful Features</h2>
        <p className="mt-4 text-gray-400">
          Qurlix শুধু link shortener না — এটা smart marketing analytics platform.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-[#171B29] p-7 hover:border-green-500/50 duration-300"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/20 text-3xl">
              {item.icon}
            </div>

            <h3 className="text-xl font-black">{item.title}</h3>

            <p className="mt-3 leading-7 text-gray-400">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}