import Hero from "@/components/Hero";

const services = [
  { title: "Engine Repair", desc: "Complete diagnostics and repair for all engine types — gas, diesel, and hybrid.", icon: "🔧" },
  { title: "Brake Service", desc: "Pad replacement, rotor resurfacing, and full brake system overhauls.", icon: "🛑" },
  { title: "Oil & Fluids", desc: "Synthetic oil changes, transmission fluid, coolant flushes, and more.", icon: "🛢️" },
  { title: "Tire Service", desc: "New tires, rotations, balancing, and alignments for all vehicle types.", icon: "🔘" },
  { title: "AC & Heating", desc: "Climate system diagnostics, recharges, and compressor replacement.", icon: "❄️" },
  { title: "Performance", desc: "Exhaust upgrades, ECU tuning, suspension mods, and turbo installs.", icon: "🏎️" },
];

const brands = ["Ford", "Chevy", "Toyota", "Honda", "BMW", "Mercedes", "Audi", "Jeep"];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Brands */}
      <section className="bg-red-700 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-8 text-white/80 text-sm font-semibold tracking-widest uppercase">
          {brands.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">What We Do</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">From routine maintenance to high-performance builds, we do it all under one roof.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-red-600 transition-colors">
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose Elite Auto?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "ASE Certified", desc: "Every mechanic holds ASE certifications and ongoing training." },
              { title: "Transparent Pricing", desc: "Detailed estimates before any work begins. No hidden fees, ever." },
              { title: "Lifetime Warranty", desc: "Parts and labor warranty on qualifying repairs for as long as you own the car." },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="text-red-500 font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-red-700 to-red-600 py-16 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Ready to Roll?</h2>
        <p className="text-red-100 mb-8 max-w-xl mx-auto">Book your appointment online or give us a call. Same-day service available.</p>
        <a href="#" className="inline-block bg-white text-red-700 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition">Book Appointment</a>
      </section>
    </>
  );
}
