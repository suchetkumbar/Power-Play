export function Header() {
  return (
    <nav className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50 pointer-events-auto mix-blend-difference pointer-events-none">
      <div className="text-3xl font-black tracking-tighter uppercase text-white hover:text-neon-green transition-colors cursor-pointer pointer-events-auto">
        Power Play.
      </div>
      <div className="hidden md:flex gap-12 font-semibold text-sm tracking-[0.2em] uppercase pointer-events-auto text-white mix-blend-difference">
        <a href="#" className="hover:text-neon-green transition-colors relative group">
          Gear
          <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-neon-green transition-all group-hover:w-full"></span>
        </a>
        <a href="#" className="hover:text-neon-green transition-colors relative group">
          Collections
          <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-neon-green transition-all group-hover:w-full"></span>
        </a>
        <a href="#" className="hover:text-neon-green transition-colors relative group">
          About
          <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-neon-green transition-all group-hover:w-full"></span>
        </a>
      </div>
      <button className="bg-white text-black px-8 py-3 font-bold rounded-full hover:bg-neon-green hover:scale-105 transition-all uppercase text-xs tracking-widest shadow-lg pointer-events-auto">
        Cart (0)
      </button>
    </nav>
  )
}
