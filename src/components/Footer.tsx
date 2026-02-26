export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-3"><span className="text-red-600">ELITE</span> AUTO</h3>
          <p className="text-gray-500 text-sm">Expert auto repair and performance shop. ASE-certified since 2010.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-gray-300">Services</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-red-500">Engine Repair</a></li>
            <li><a href="#" className="hover:text-red-500">Brake Service</a></li>
            <li><a href="#" className="hover:text-red-500">Oil Changes</a></li>
            <li><a href="#" className="hover:text-red-500">Performance</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-gray-300">Hours</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>Mon–Fri: 7am – 6pm</li>
            <li>Sat: 8am – 4pm</li>
            <li>Sun: Closed</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-gray-300">Contact</h4>
          <p className="text-red-500 font-bold text-lg">(555) 432-AUTO</p>
          <p className="text-gray-500 text-sm mt-2">service@eliteauto.com</p>
          <p className="text-gray-500 text-sm">789 Gearhead Lane</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Elite Auto Repair. All rights reserved.
      </div>
    </footer>
  );
}
