import { useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import ContactFooter from './ContactFooter.jsx'
import { initMotion } from '../motion.js'
import { scrollToId } from '../scroll.js'

const titles = {
  '/': 'Finnovator | Innovation, Strategy & Technology',
  '/about': 'About Us | Finnovator',
  '/services': 'Our Services | Finnovator',
  '/aliph': 'Aliph Loan System | Finnovator',
  '/case-studies': 'Case Studies | Finnovator',
  '/contact': 'Contact Us | Finnovator',
}

export default function Layout() {
  const { pathname, hash } = useLocation()

  // new page: start at the top, then (re)build smooth scroll + all scroll animations for its DOM
  useLayoutEffect(() => {
    document.title = titles[pathname] || titles['/']
    window.scrollTo(0, 0)
    return initMotion()
  }, [pathname])

  // links like /#faq: scroll to the section once the page (and its motion) is ready
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => scrollToId(hash.slice(1)), 150)
    return () => clearTimeout(t)
  }, [pathname, hash])

  return (
    <>
      <Header />
      <main className="page" key={pathname}>
        <Outlet />
        <ContactFooter />
      </main>
    </>
  )
}
