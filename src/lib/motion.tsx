import { useEffect, useRef, useState } from 'react'

export const reducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** True once the element has scrolled into view. It never goes back to false, so entrances play once. */
export function useInView<T extends Element>(rootMargin = '0px 0px -8% 0px') {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [seen, rootMargin])
  return [ref, seen] as const
}

/** Fades and rises its children once, on first view. `i` staggers siblings by 50ms, capped at six. */
export function Reveal({ children, i = 0, className = '', as: Tag = 'div' }: { children: React.ReactNode; i?: number; className?: string; as?: 'div' | 'li' }) {
  const [ref, seen] = useInView<HTMLDivElement & HTMLLIElement>()
  return (
    <Tag ref={ref} data-in={seen ? '' : undefined} className={`reveal ${className}`} style={{ transitionDelay: `${Math.min(i, 5) * 50}ms` }}>
      {children}
    </Tag>
  )
}

const NUM = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s

/** A figure that counts up from zero when it comes into view, keeping its prefix, suffix and format. */
export function CountUp({ value, ms = 900 }: { value: string; ms?: number }) {
  const m = value.match(NUM)
  const [ref, seen] = useInView<HTMLSpanElement>()
  const [t, setT] = useState(() => (m && !reducedMotion() ? 0 : 1))
  useEffect(() => {
    if (!seen || t === 1) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / ms)
      setT(1 - Math.pow(1 - k, 4)) // ease-out, close to the page curve
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen])
  if (!m) return <span ref={ref}>{value}</span>
  const [, pre, num, post] = m
  const target = Number(num.replace(/,/g, ''))
  const decimals = num.includes('.') ? num.split('.')[1].length : 0
  const shown = (target * t).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: num.includes(',') })
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>{pre}{shown}{post}</span>
    </span>
  )
}
