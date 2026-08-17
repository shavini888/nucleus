import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0
    const lerp = 0.15

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseEnter = () => cursor.classList.add('cursor-hover')
    const handleMouseLeave = () => cursor.classList.remove('cursor-hover')

    document.addEventListener('mousemove', handleMouseMove)

    const interactives = document.querySelectorAll('a, button')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    let animationFrame
    const animate = () => {
      cursorX += (mouseX - cursorX) * lerp
      cursorY += (mouseY - cursorY) * lerp
      if (cursor) {
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`
      }
      animationFrame = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <>
      <style>{`
        * { cursor: none; }
        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          width: 12px;
          height: 12px;
          background: #F5F6F7;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
          margin-left: -6px;
          margin-top: -6px;
          transition: width 0.3s ease, height 0.3s ease, background 0.3s ease;
        }
        .custom-cursor.cursor-hover {
          width: 48px;
          height: 48px;
          background: transparent;
          border: 1px solid #FFE4B5;
          margin-left: -24px;
          margin-top: -24px;
        }
        @media (pointer: coarse) {
          * { cursor: auto; }
          .custom-cursor { display: none; }
        }
      `}</style>
      <div ref={cursorRef} className="custom-cursor" />
    </>
  )
}
