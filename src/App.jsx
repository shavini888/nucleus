import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { KernelSize } from 'postprocessing'
import { useMemo, useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import CustomCursor from './CustomCursor'

gsap.registerPlugin(ScrollTrigger)

function ParticleField() {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const count = 800
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const radius = 1 + (Math.random() - 0.5) * 0.15
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }
    return positions
  }, [])
  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.08
      pointsRef.current.rotation.x += delta * 0.02
    }
  })
  return (
    <group position={[1.2, 0.3, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#FFE4B5" size={0.04} sizeAttenuation transparent opacity={1} depthWrite={false} />
      </points>
    </group>
  )
}

function MenuOverlay({ isOpen, onClose }) {
  if (!isOpen) return null
  const menuItems = [
    { num: '01', label: 'Home' },
    { num: '02', label: 'About' },
    { num: '03', label: 'Capabilities' },
    { num: '04', label: 'Research' },
    { num: '05', label: 'Contact' },
  ]
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 100, backgroundColor: '#000000', display: 'flex', flexDirection: 'column', animation: 'menuSlideDown 0.6s cubic-bezier(0.76, 0, 0.24, 1)' }}>
      <style>{`
        @keyframes menuSlideDown { from { transform: translateY(-100%); } to { transform: translateY(0); } }
        @keyframes itemFadeIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#F5F6F7', fontSize: '13px', letterSpacing: '0.25em', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>CLOSE</button>
        <div style={{ fontSize: '13px', letterSpacing: '0.25em', fontWeight: 500, color: '#F5F6F7' }}>NUCLEUS</div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 48px' }}>
        {menuItems.map((item, i) => (
          <a key={item.num} href="#" onClick={onClose} style={{ display: 'flex', alignItems: 'baseline', gap: '48px', padding: '28px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#F5F6F7', textDecoration: 'none', animation: 'itemFadeIn 0.6s cubic-bezier(0.76, 0, 0.24, 1) both', animationDelay: (0.3 + i * 0.08) + 's', transition: 'color 0.3s ease, padding-left 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#FFE4B5'; e.currentTarget.style.paddingLeft = '24px' }} onMouseLeave={(e) => { e.currentTarget.style.color = '#F5F6F7'; e.currentTarget.style.paddingLeft = '0' }}>
            <span style={{ fontSize: '13px', letterSpacing: '0.2em', opacity: 0.4, minWidth: '40px' }}>{item.num}</span>
            <span style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>{item.label}</span>
          </a>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '24px 48px', fontSize: '11px', letterSpacing: '0.25em', opacity: 0.4, color: '#F5F6F7' }}>
        <span>© 2026 NUCLEUS</span>
        <span>SRI LANKA</span>
      </div>
    </div>
  )
}

function Hero() {
  const headlineRef = useRef()
  useEffect(() => {
    const words = headlineRef.current.querySelectorAll('.word')
    gsap.fromTo(words, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.3, ease: 'power3.out' })
  }, [])
  return (
    <section style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 3], fov: 45 }} dpr={[1, 1]} gl={{ antialias: false, powerPreference: 'high-performance' }}>
          <ambientLight intensity={0.4} />
          <ParticleField />
          <OrbitControls enableZoom={false} enablePan={false} />
          <EffectComposer multisampling={0}>
            <Bloom intensity={1.8} luminanceThreshold={0.1} luminanceSmoothing={0.9} kernelSize={KernelSize.MEDIUM} mipmapBlur />
          </EffectComposer>
        </Canvas>
      </div>
      <div style={{ position: 'absolute', bottom: '80px', left: '48px', zIndex: 10, maxWidth: '900px', pointerEvents: 'none' }}>
        <h1 ref={headlineRef} style={{ fontSize: 'clamp(56px, 9vw, 140px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1.05, margin: 0, color: '#F5F6F7', paddingBottom: '20px' }}>
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '8px' }}><span className="word" style={{ display: 'inline-block' }}>Intelligence,</span></span>
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '8px' }}><span className="word" style={{ display: 'inline-block' }}>distilled.</span></span>
        </h1>
      </div>
      <div style={{ position: 'absolute', bottom: '32px', right: '48px', zIndex: 10, fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.4, color: '#F5F6F7' }}>Scroll</div>
    </section>
  )
}

function TrustedBy() {
  const logos = ['LATTICE', 'HYPERION', 'PROXIMA', 'NEXORA', 'FIELD', 'ORBITAL']
  const loopLogos = [...logos, ...logos, ...logos, ...logos]
  return (
    <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
      <style>{`
        @keyframes marqueeSlide { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { display: flex; width: max-content; animation: marqueeSlide 40s linear infinite; }
        .marquee-mask { -webkit-mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%); mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%); }
      `}</style>
      <p style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.5, textAlign: 'center', marginBottom: '48px', color: '#F5F6F7', padding: '0 48px' }}>Trusted by the teams building what's next</p>
      <div className="marquee-mask" style={{ width: '100%', overflow: 'hidden' }}>
        <div className="marquee-track">
          {loopLogos.map((logo, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '80px', paddingRight: '80px' }}>
              <span style={{ fontSize: '24px', letterSpacing: '0.2em', fontWeight: 500, color: '#F5F6F7', opacity: 0.7, whiteSpace: 'nowrap' }}>{logo}</span>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#FFE4B5', opacity: 0.6, flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Intro() {
  const paragraphRef = useRef()
  useEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitType(paragraphRef.current, { types: 'words' })
      gsap.set(split.words, { opacity: 0.15 })
      gsap.to(split.words, {
        opacity: 1,
        duration: 0.5,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: { trigger: paragraphRef.current, start: 'top 80%', end: 'bottom 40%', scrub: 1 },
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <section style={{ padding: '160px 48px', maxWidth: '1200px', margin: '0 auto' }}>
      <p data-fade style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.5, marginBottom: '32px', color: '#F5F6F7' }}>What is NUCLEUS</p>
      <p ref={paragraphRef} style={{ fontSize: 'clamp(24px, 2.5vw, 32px)', lineHeight: 1.4, maxWidth: '900px', color: '#F5F6F7', margin: 0, fontWeight: 400 }}>NUCLEUS is the infrastructure layer for AI-native startups. Deploy, scale, and iterate on any model — from open-source to your own — without touching DevOps.</p>
    </section>
  )
}

function Capabilities() {
  const sectionRef = useRef()
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('.cap-card')
      gsap.from(cards, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
      })
      const lines = sectionRef.current.querySelectorAll('.cap-line')
      gsap.from(lines, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        stagger: 0.12,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])
  const features = [
    { num: '01', title: 'Instant deployment', desc: 'Deploy any model with one API call. From HuggingFace to your own weights, no config.' },
    { num: '02', title: 'Serverless scaling', desc: 'Handles zero to millions of requests. You never touch a Kubernetes config.' },
    { num: '03', title: 'Sub-100ms latency', desc: 'Edge inference across 12 regions. Your users never wait.' },
    { num: '04', title: 'Full observability', desc: 'Every request logged, every model versioned. Debug and iterate in real time.' },
  ]
  return (
    <section ref={sectionRef} style={{ padding: '120px 48px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div data-fade>
          <p style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.5, marginBottom: '32px', color: '#F5F6F7' }}>Built for speed</p>
          <h2 style={{ fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '80px', color: '#F5F6F7', paddingBottom: '8px' }}>Every layer,<br/>engineered.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px' }}>
          {features.map((feature) => (
            <div key={feature.num} className="cap-card">
              <span style={{ fontSize: '13px', letterSpacing: '0.2em', opacity: 0.4, color: '#F5F6F7', display: 'block' }}>{feature.num}</span>
              <span className="cap-line" style={{ display: 'block', width: '40px', height: '1px', backgroundColor: '#FFE4B5', margin: '10px 0 16px 0' }} />
              <h3 style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-0.01em', marginBottom: '12px', color: '#F5F6F7' }}>{feature.title}</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.6, opacity: 0.7, color: '#F5F6F7', margin: 0 }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Counter({ target, suffix = '', prefix = '', duration = 2 }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    const ctx = gsap.context(() => {
      const obj = { val: 0 }
      const isDecimal = target % 1 !== 0
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = prefix + (isDecimal ? obj.val.toFixed(2) : Math.floor(obj.val).toLocaleString()) + suffix
            },
          })
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [target, suffix, prefix, duration])
  return <span ref={ref}>{prefix}0{suffix}</span>
}

function Stats() {
  return (
    <section style={{ padding: '120px 48px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p data-fade style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.5, marginBottom: '80px', color: '#F5F6F7', textAlign: 'center' }}>The numbers</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '48px' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: 'clamp(48px, 6vw, 96px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '16px', color: '#FFE4B5' }}><Counter target={12400} suffix="+" /></h3>
            <p style={{ fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.6, color: '#F5F6F7', margin: 0 }}>Models deployed</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: 'clamp(48px, 6vw, 96px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '16px', color: '#FFE4B5' }}><Counter target={47} suffix="ms" /></h3>
            <p style={{ fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.6, color: '#F5F6F7', margin: 0 }}>Median latency</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: 'clamp(48px, 6vw, 96px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '16px', color: '#FFE4B5' }}><Counter target={99.99} suffix="%" /></h3>
            <p style={{ fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.6, color: '#F5F6F7', margin: 0 }}>Uptime SLA</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section style={{ padding: '200px 48px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
      <div data-fade style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: '48px', color: '#F5F6F7', paddingBottom: '8px' }}>Your AI, in production.<br />Today.</h2>
        <div style={{ display: 'flex', gap: '32px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          <button style={{ background: '#FFE4B5', color: '#000000', border: 'none', padding: '16px 32px', fontSize: '14px', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', borderRadius: '2px' }}>Start building →</button>
          <a href="#" style={{ color: '#F5F6F7', fontSize: '14px', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '4px' }}>Read the docs</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ padding: '48px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.4, color: '#F5F6F7', margin: 0 }}>© 2026 NUCLEUS · Sri Lanka</p>
        <div style={{ display: 'flex', gap: '32px' }}>
          <a href="#" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.5, color: '#F5F6F7', textDecoration: 'none' }}>Docs</a>
          <a href="#" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.5, color: '#F5F6F7', textDecoration: 'none' }}>Blog</a>
          <a href="#" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.5, color: '#F5F6F7', textDecoration: 'none' }}>Careers</a>
          <a href="#" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.5, color: '#F5F6F7', textDecoration: 'none' }}>Contact</a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-fade]').forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top bottom-=50', toggleActions: 'play none none none' },
        })
      })
      gsap.utils.toArray('[data-fade-stagger]').forEach((container) => {
        gsap.from(container.children, {
          y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: container, start: 'top bottom-=50', toggleActions: 'play none none none' },
        })
      })
    })
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => { clearTimeout(refreshTimer); ctx.revert() }
  }, [])
  return (
    <div style={{ position: 'relative', width: '100vw', overflow: 'hidden' }}>
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0))' }}>
        <div style={{ fontSize: '13px', letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 500, color: '#F5F6F7' }}>NUCLEUS</div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {[0,1,2,3,4].map((i) => (<div key={i} style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#FFE4B5', opacity: 0.7 }} />))}
        </div>
        <button onClick={() => setMenuOpen(true)} style={{ background: 'none', border: 'none', color: '#F5F6F7', fontSize: '13px', letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', padding: '8px 16px', borderRadius: '4px' }}>MENU</button>
      </nav>
      <Hero />
      <TrustedBy />
      <Intro />
      <Capabilities />
      <Stats />
      <CTA />
      <Footer />
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}

export default App
