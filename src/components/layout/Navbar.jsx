import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { useSmoothScroll } from '../animations/SmoothScrollProvider'

function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${site.name} home`}>
      <span className="relative grid h-9 w-9 place-items-center border border-white/25">
        <span className="font-display text-sm font-bold tracking-tighter text-paper">e2e</span>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 bg-accent" aria-hidden="true" />
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-sm font-semibold tracking-tight text-paper">e2e cyber</span>
        <span className="mt-1 text-[9px] uppercase tracking-[0.24em] text-paper/65">solutions</span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const menuRef = useRef(null)
  const wasOpenRef = useRef(false)
  const { direction, scrolled } = useScrollDirection()
  const reducedMotion = useReducedMotion()
  const lenis = useSmoothScroll()

  useEffect(() => {
    if (menuOpen) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, lenis])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setServicesOpen(false)
        return
      }

      if (event.key !== 'Tab' || !menuOpen || !menuRef.current) return

      const focusable = Array.from(
        menuRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0)

      if (menuButtonRef.current) focusable.push(menuButtonRef.current)
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !menuRef.current.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true
      const frame = window.requestAnimationFrame(() => {
        menuRef.current?.querySelector('a, button')?.focus()
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      menuButtonRef.current?.focus()
    }

    return undefined
  }, [menuOpen])

  const hidden = direction === 'down' && !menuOpen && scrolled
  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
      isActive ? 'text-accent' : 'text-paper/70 hover:text-paper'
    }`

  const mobileVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reducedMotion ? 0 : 0.045, delayChildren: reducedMotion ? 0 : 0.08 },
    },
    exit: { opacity: 0, transition: { duration: reducedMotion ? 0 : 0.18 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.32 } },
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-transform duration-300 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${scrolled || menuOpen ? 'border-white/10 bg-ink' : 'border-transparent bg-ink/95'}`}
      >
        <Container className="flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {navigation.primary.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onFocus={() => setServicesOpen(true)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false)
                  }}
                >
                  <NavLink to={item.to} className={navLinkClass} aria-expanded={servicesOpen}>
                    <span className="inline-flex items-center gap-1.5">
                      {item.label}
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </NavLink>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18 }}
                        className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 border border-white/10 bg-ink p-4 shadow-none"
                      >
                        <div className="grid grid-cols-2 gap-x-6">
                          {navigation.serviceDropdown.map((service) => (
                            <Link
                              key={service.label}
                              to={service.to}
                              className="group flex items-center justify-between border-b border-white/10 py-3 text-xs text-paper/70 transition-colors hover:text-accent"
                            >
                              {service.label}
                              <ArrowUpRight
                                size={13}
                                  className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                              />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-4">
            <Button to="/contact" size="sm" className="hidden sm:inline-flex" withArrow={false}>
              Start a project
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center border border-white/20 text-paper lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-[88px] lg:hidden"
          >
            <Container className="pb-12 pt-8">
              <motion.nav
                variants={mobileVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                aria-label="Mobile navigation"
              >
                <ul className="border-t border-white/10">
                  {navigation.primary.map((item, index) => (
                    <motion.li key={item.to} variants={itemVariants} className="border-b border-white/10">
                      {item.hasDropdown ? (
                        <>
                          <div className="flex items-center justify-between">
                            <NavLink
                              to={item.to}
                              className="flex flex-1 items-baseline gap-5 py-5 font-display text-3xl tracking-tight text-paper"
                            >
                              <span className="text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
                              {item.label}
                            </NavLink>
                            <button
                              type="button"
                              className="grid h-10 w-10 place-items-center border border-white/15"
                              aria-expanded={mobileServicesOpen}
                              aria-label="Toggle services"
                              onClick={() => setMobileServicesOpen((open) => !open)}
                            >
                              <ChevronDown
                                size={16}
                                className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                              />
                            </button>
                          </div>
                          <AnimatePresence>
                            {mobileServicesOpen && (
                              <motion.ul
                                initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
                                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                                exit={{ opacity: 0, y: -6, scaleY: 0.96 }}
                                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                                style={{ transformOrigin: 'top' }}
                                className="pl-9"
                              >
                                {navigation.serviceDropdown.map((service) => (
                                  <li key={service.label}>
                                    <Link
                                      to={service.to}
                                      className="block border-l border-white/10 py-3 pl-4 text-sm text-paper/60"
                                    >
                                      {service.label}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <NavLink
                          to={item.to}
                          end={item.to === '/'}
                          className="flex items-baseline gap-5 py-5 font-display text-3xl tracking-tight text-paper"
                        >
                          <span className="text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
                          {item.label}
                        </NavLink>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>

              <motion.div variants={itemVariants} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button to="/contact" size="md">
                  Start a project
                </Button>
                <span className="text-xs uppercase tracking-[0.18em] text-paper/65">{site.location}</span>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
