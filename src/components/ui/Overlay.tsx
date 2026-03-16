import { useRef } from 'react'
import { useScroll } from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function Overlay() {
  const scroll = useScroll()
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Return early if the scroll element isn't ready
    if (!scroll.el) return

    // We attach ScrollTriggers to the sections to fade them in/out dynamically
    // as the 3D canvas scrolls behind them.
    const sections = gsap.utils.toArray('section') as HTMLElement[]
    
    sections.forEach((section, i) => {
      // The first section is already visible, handle others with scroll
      if (i > 0) {
        gsap.from(section.children, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            scroller: scroll.el,
            start: 'top 75%',
            end: 'bottom 25%',
            toggleActions: 'play reverse play reverse'
          }
        })
      }
    })
  }, { scope: containerRef, dependencies: [scroll.el] })

  return (
    <div ref={containerRef} className="w-full text-white pointer-events-none">

      {/* Page 1: Hero (Drink Som inspired minimalist bold typography) */}
      <section className="h-screen w-full flex flex-col justify-center px-[8vw] pointer-events-auto">
        <div className="overflow-hidden">
          <h1 className="text-[14vw] leading-[0.85] font-black tracking-tighter mix-blend-difference mb-6">
            OWN<br />THE<br /><span className="text-neon-green drop-shadow-[0_0_15px_rgba(0,255,102,0.5)]">CREASE.</span>
          </h1>
        </div>
        <p className="max-w-md text-lg md:text-xl font-light text-gray-300 mix-blend-difference tracking-wide leading-relaxed">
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
