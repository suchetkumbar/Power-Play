export function Overlay() {
  return (
    <div className="absolute top-0 left-0 w-full h-full text-white pointer-events-none">
      {/* Navbar overlay - Fixed position, Igloo-inspired glassmorphism */}
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50 pointer-events-auto mix-blend-difference">
        <div className="text-2xl font-black tracking-tighter uppercase text-neon-green">
          Power Play.
        </div>
        <div className="flex gap-8 font-semibold text-sm tracking-widest uppercase">
          <a href="#" className="hover:text-neon-green transition-colors">Gear</a>
          <a href="#" className="hover:text-neon-green transition-colors">Collections</a>
          <a href="#" className="hover:text-neon-green transition-colors">About</a>
        </div>
        <button className="bg-white text-obsidian px-6 py-2 font-bold rounded-full hover:bg-neon-green transition-all uppercase text-sm tracking-wider">
          Cart (0)
        </button>
      </nav>

      {/* Page 1: Hero (Drink Som inspired minimalist bold typography) */}
      <section className="h-screen w-full flex flex-col justify-center px-[10vw] pointer-events-auto">
        <h1 className="text-[12vw] leading-none font-black tracking-tighter mix-blend-difference">
          OWN<br />THE<br /><span className="text-neon-green">CREASE.</span>
        </h1>
        <p className="mt-8 max-w-md text-xl font-light text-gray-300 mix-blend-difference">
          Premium grade cricket equipment engineered for peak performance and unyielding dominance. Scroll down to enter the armory.
        </p>
      </section>

      {/* Page 2: Product Highlight */}
      <section className="h-screen w-full flex flex-col justify-center items-end px-[10vw] text-right pointer-events-auto">
        <h2 className="text-[8vw] leading-none font-black tracking-tighter mix-blend-difference">
          THE <span className="text-gold selection:bg-neon-green">LEGACY</span>
        </h2>
        <p className="mt-8 max-w-sm text-lg font-light text-gray-300 mix-blend-difference">
          Crafted from the finest English Willow. Balanced to perfection. A masterpiece of sporting heritage designed for the modern game.
        </p>
        <button className="mt-8 border border-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition-colors font-bold uppercase tracking-widest mix-blend-difference">
          View Detail
        </button>
      </section>

      {/* Page 3: Footer / CTA */}
      <section className="h-screen w-full flex flex-col justify-center items-center text-center pointer-events-auto bg-gradient-to-t from-obsidian/90 to-transparent">
        <h3 className="text-[6vw] leading-none font-black tracking-tighter text-white">
          READY TO PLAY?
        </h3>
        <button className="mt-12 bg-neon-green text-black px-12 py-4 rounded-full font-black text-xl uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,255,102,0.3)]">
          Shop All Gear
        </button>
      </section>
    </div>
  )
}
