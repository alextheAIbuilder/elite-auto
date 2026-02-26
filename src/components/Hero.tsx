export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-black via-gray-900 to-black py-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-red-600/20 text-red-400 text-sm font-medium px-4 py-1 rounded-full mb-6">🏆 Voted Best Auto Shop 3 Years Running</div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Your Car Deserves <span className="text-red-600">Elite</span> Treatment
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          ASE-certified mechanics, honest pricing, and a no-BS approach to auto repair. From oil changes to full engine rebuilds.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-red-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-red-700 transition text-lg">Schedule Service</a>
          <a href="#" className="border border-gray-600 text-gray-300 font-bold px-8 py-4 rounded-lg hover:border-red-600 hover:text-white transition text-lg">View Services</a>
        </div>
      </div>
    </section>
  );
}
