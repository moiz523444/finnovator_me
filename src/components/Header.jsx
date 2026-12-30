import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from './ui.jsx'
import { scrollToId } from '../scroll.js'
import logo from '../assets/svg/logo-nav.svg'

// `to` is a route, optionally with a #section on that route
const links = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'about', label: 'About Us', to: '/about' },
  { key: 'services', label: 'Services', to: '/services' },
  { key: 'aliph', label: 'Aliph', to: '/aliph' },
  { key: 'case-studies', label: 'Case Studies', to: '/case-studies' },
]

const routeKey = { '/': 'home', '/about': 'about', '/services': 'services', '/aliph': 'aliph', '/case-studies': 'case-studies' }

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const linksRef = useRef(null)
  const pillRef = useRef(null)

  const active = routeKey[pathname] || ''

  // compact / hide-on-scroll-down / show-on-scroll-up
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 40)
        if (Math.abs(y - lastY) > 6) {
          setHidden(y > lastY && y > window.innerHeight * 0.9)
          lastY = y
        }
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // sliding highlight pill behind the active link
  useLayoutEffect(() => {
    const place = () => {
      const wrap = linksRef.current
      const pill = pillRef.current
      const el = wrap?.querySelector(`[data-id="${active}"]`)
      if (!wrap || !pill) return
      if (!el) {
        pill.style.width = '0px'
        return
      }
      pill.style.width = `${el.offsetWidth}px`
      pill.style.transform = `translateX(${el.offsetLeft}px)`
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
  }, [open])

  // same page → smooth scroll; other page → let the router navigate (Layout scrolls to the #hash)
  const onLink = (e, to) => {
    setOpen(false)
    const [path, id] = to.split('#')
    if ((path || '/') !== pathname) return
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <header
        className={`nav glass ${scrolled ? 'nav--scrolled' : ''} ${hidden && !open ? 'nav--hidden' : ''} ${
          open ? 'nav--open' : ''
        }`}
      >
        <Link to="/" className="nav__logo" aria-label="Finnovator home" onClick={(e) => onLink(e, '/')}>
          <img src={logo} alt="Finnovator" />
        </Link>
        <nav className="nav__links" aria-label="Main" ref={linksRef}>
          <span className="nav__pill" ref={pillRef} aria-hidden="true" />
          {links.map((l) => (
            <Link
              key={l.key}
              data-id={l.key}
              to={l.to}
              className={active === l.key ? 'is-active' : ''}
              aria-current={active === l.key ? 'page' : undefined}
              onClick={(e) => onLink(e, l.to)}
            >
              <span className="nav__link-text" data-text={l.label}>
                {l.label}
              </span>
            </Link>
          ))}
        </nav>
        <Button href="/contact" className="nav__cta" onClick={(e) => onLink(e, '/contact')}>
          Get a quote
        </Button>
        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
    </>
  )
}
