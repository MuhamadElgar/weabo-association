import { useEffect, useRef, useState } from 'react'
import gatheringImg from './assets/image/gathering.jpg'
import festivalNightImg from './assets/image/festival_night.jpg'
import cosplayImg from './assets/image/cosplay.jpg'
import communityCircleImg from './assets/image/comunity_circle.jpg'
import conTripImg from './assets/image/con_trip.jpg'
import funMomentImg from './assets/image/fun_moment.jpg'

/* ============================================================
   WEABO ASSOCIATION — Community Front Page
   Stack: React + Tailwind CSS (utility classes only, no new deps)
   Palette: White/Off-white (dominant) · Ocean Blue (secondary)
            Neon Magenta (accent, used sparingly) · Charcoal (text)
   ============================================================ */

/* ---------------------------------------------------------
   ICONS
--------------------------------------------------------- */
const iconBase = 'w-5 h-5'

function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

function IconArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function IconMapPin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 12 3.5A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

function IconCalendar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
    </svg>
  )
}

function IconUsers(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <circle cx="9" cy="8.5" r="3" />
      <path d="M2.8 19c.9-3.2 3.3-5 6.2-5s5.3 1.8 6.2 5" />
      <circle cx="17" cy="8" r="2.4" />
      <path d="M15.5 6.1a2.9 2.9 0 0 1 4.8 2.9" />
      <path d="M17.8 14.3c2.3.4 4 1.9 4.6 4.2" />
    </svg>
  )
}

function IconChat(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M4 5.5h16v10H9l-4.5 4V15.5H4Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  )
}

function IconBook(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M4 5.2c2-1 5-1 8 .3 3-1.3 6-1.3 8-.3v13c-2-1-5-1-8 .3-3-1.3-6-1.3-8-.3Z" />
      <path d="M12 5.5v13" />
    </svg>
  )
}

function IconCamera(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M4 8h3l1.6-2.3h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.4" />
    </svg>
  )
}

function IconSparkle(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M12 3l1.6 4.9L18.5 9.5l-4.9 1.6L12 16l-1.6-4.9L5.5 9.5l4.9-1.6Z" />
      <path d="M18.5 15.5l.8 2.3 2.3.8-2.3.8-.8 2.3-.8-2.3-2.3-.8 2.3-.8Z" />
    </svg>
  )
}

function IconHeart(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M12 20.3S3.8 15.4 3.8 9.6A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.2 2.8c0 5.8-8.2 10.7-8.2 10.7Z" />
    </svg>
  )
}

function IconCompass(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <circle cx="12" cy="12" r="8.6" />
      <path d="M14.8 9.2l-1.6 4.4-4.4 1.6 1.6-4.4Z" />
    </svg>
  )
}

function IconChevronDown(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M5 9l7 7 7-7" />
    </svg>
  )
}

function IconInstagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconDiscord(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M7 6.5c3.3-1 6.7-1 10 0 1.1 1.9 1.7 4 1.8 7.3-1.5 1.2-3 1.9-4.5 2.3l-.7-1.4M7 6.5C5.9 8.4 5.3 10.5 5.2 13.8c1.5 1.2 3 1.9 4.5 2.3l.7-1.4" />
      <ellipse cx="9.3" cy="13" rx="1.2" ry="1.4" fill="currentColor" stroke="none" />
      <ellipse cx="14.7" cy="13" rx="1.2" ry="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconTiktok(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M13.5 3.5c.4 2 1.8 3.4 3.9 3.7v2.6c-1.4 0-2.7-.4-3.9-1.2v6.1a5 5 0 1 1-4.3-4.9v2.7a2.3 2.3 0 1 0 1.9 2.2V3.5Z" />
    </svg>
  )
}

function IconX(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" className={props.className || iconBase} aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}

function Logo(props) {
  return (
    <svg viewBox="0 0 32 32" className={props.className || 'w-8 h-8'} aria-hidden="true">
      <rect x="1.5" y="7" width="29" height="3" rx="1.5" fill="#0077B6" />
      <rect x="4" y="7" width="3" height="20" rx="1.2" fill="#0077B6" />
      <rect x="25" y="7" width="3" height="20" rx="1.2" fill="#0077B6" />
      <circle cx="16" cy="15.5" r="3.1" fill="#FF007F" />
    </svg>
  )
}

/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Activities', href: '#activities' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Join', href: '#join' },
]

const NAV_OFFSET = 96

const STATS = [
  { value: '500+', label: 'Community Members' },
  { value: '30+', label: 'Events Joined' },
  { value: '20+', label: 'Community Gatherings' },
  { value: '1', label: 'Shared Passion' },
]

const ACTIVITIES = [
  {
    icon: IconChat,
    title: 'Anime Discussion',
    description: 'Diskusi anime terbaru, classic anime, seasonal anime, dan rekomendasi tontonan setiap minggu.',
  },
  {
    icon: IconBook,
    title: 'Manga Talk',
    description: 'Sharing manga favorit, diskusi chapter terbaru, dan rekomendasi judul dari sesama member.',
  },
  {
    icon: IconCalendar,
    title: 'Event Together',
    description: 'Menghadiri event jejepangan bersama komunitas, dari festival kecil sampai konvensi besar.',
  },
  {
    icon: IconCamera,
    title: 'Cosplay & Creative',
    description: 'Sharing cosplay, photography, fan art, dan proyek kreatif lain dari para member.',
  },
  {
    icon: IconSparkle,
    title: 'Japanese Culture',
    description: 'Membahas budaya Jepang, musik, lifestyle, dan pop culture yang sedang jadi perhatian.',
  },
  {
    icon: IconUsers,
    title: 'Community Gathering',
    description: 'Meet-up santai, nongkrong bareng, dan berbagai kegiatan komunitas lainnya.',
  },
]

const EVENTS = [
  {
    date: '12 Sep',
    year: '2026',
    name: 'Japan Pop Culture Festival',
    location: 'Jakarta Convention Center',
    description: 'Festival budaya pop Jepang terbesar tahun ini — booth, panggung, dan komunitas berkumpul.',
    status: 'Planning',
    cta: 'View Event',
  },
  {
    date: '20 Sep',
    year: '2026',
    name: 'Anime Community Gathering',
    location: 'Bogor',
    description: 'Gathering santai untuk ngobrol, main game, dan kenalan dengan member baru.',
    status: 'Open',
    cta: 'Join Us',
  },
  {
    date: '4 Oct',
    year: '2026',
    name: 'Manga & Culture Meetup',
    location: 'Jakarta',
    description: 'Sesi sharing manga favorit sekaligus mengenal lebih dalam budaya Jepang.',
    status: 'Upcoming',
    cta: 'See Details',
  },
]

const GALLERY_IMAGES = [
  { image: gatheringImg, title: 'Weekend Meetup', category: 'Gathering' },
  { image: festivalNightImg, title: 'Festival Night', category: 'Events' },
  { image: cosplayImg, title: 'Cosplay Day', category: 'Cosplay' },
  { image: communityCircleImg, title: 'Community Circle', category: 'Community' },
  { image: conTripImg, title: 'Convention Trip', category: 'Events' },
  { image: funMomentImg, title: 'Game Night', category: 'Fun Moments' },
]

const EXPERIENCE_STEPS = [
  { number: '01', title: 'Discover', description: 'Find people who share the same passion.' },
  { number: '02', title: 'Connect', description: 'Join discussions, gatherings, and events.' },
  { number: '03', title: 'Experience', description: 'Create unforgettable moments together.' },
]

const BENEFITS = [
  { icon: IconUsers, title: 'Meet New People' },
  { icon: IconCalendar, title: 'Attend Events Together' },
  { icon: IconChat, title: 'Discuss Anime & Manga' },
  { icon: IconSparkle, title: 'Discover Japanese Culture' },
  { icon: IconCamera, title: 'Find Creative Friends' },
  { icon: IconHeart, title: 'Create Memorable Moments' },
]

const SOCIALS = [
  { icon: IconInstagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: IconDiscord, label: 'Discord', href: 'https://discord.com' },
  { icon: IconTiktok, label: 'TikTok', href: 'https://tiktok.com' },
  { icon: IconX, label: 'X / Twitter', href: 'https://x.com' },
]

/* ---------------------------------------------------------
   SHARED UI BITS
--------------------------------------------------------- */
function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0077B6]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#FF007F]" />
      {children}
    </span>
  )
}

function StatusBadge({ status }) {
  const styles = {
    Planning: 'bg-[#0077B6]/10 text-[#0077B6]',
    Open: 'bg-[#FF007F]/10 text-[#E60067]',
    Upcoming: 'bg-[#1A1A1A]/5 text-[#1A1A1A]/70',
  }
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles.Upcoming}`}>
      {status}
    </span>
  )
}

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}

/* ---------------------------------------------------------
   NAVBAR
--------------------------------------------------------- */
function Navbar({ activeSection, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e, href) => {
    e.preventDefault()
    onNavigate(href)
    setIsMenuOpen(false)
  }

  const headerSolid = isScrolled || isMenuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        headerSolid ? 'bg-white shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
        <a
          href="#home"
          onClick={(e) => handleClick(e, '#home')}
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2"
        >
          <Logo className="h-8 w-8" />
          <span className={`font-['Plus_Jakarta_Sans'] text-lg font-bold leading-none transition-colors duration-300 ${headerSolid ? 'text-[#1A1A1A]' : 'text-white'}`}>
            WEABO
            <span className={`block text-[10px] font-semibold tracking-[0.28em] transition-colors duration-300 ${headerSolid ? 'text-[#0077B6]' : 'text-[#7DD3FC]'}`}>ASSOCIATION</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`relative pb-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2 ${
                  activeSection === link.href.slice(1)
                    ? 'text-[#FF007F]'
                    : headerSolid
                      ? 'text-[#1A1A1A]/70 hover:text-[#0077B6]'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-[#FF007F]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#join"
            onClick={(e) => handleClick(e, '#join')}
            className="rounded-full bg-[#FF007F] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#E60067] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F] focus-visible:ring-offset-2"
          >
            Join Community
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className={`rounded-md p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] lg:hidden transition-colors duration-300 ${headerSolid ? 'text-[#1A1A1A]' : 'text-white'}`}
        >
          {isMenuOpen ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-white transition-[max-height] duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? 'max-h-96 border-t border-[#1A1A1A]/10' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  activeSection === link.href.slice(1)
                    ? 'bg-[#FF007F]/10 text-[#E60067]'
                    : 'text-[#1A1A1A]/70 hover:bg-[#0077B6]/5 hover:text-[#0077B6]'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#join"
              onClick={(e) => handleClick(e, '#join')}
              className="block rounded-full bg-[#FF007F] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Join Community
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

/* ---------------------------------------------------------
   HERO
--------------------------------------------------------- */
function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden pb-12 pt-24 sm:pt-28 lg:pb-16 lg:pt-28"
    >
      <img
        src={festivalNightImg}
        alt="WEABO ASSOCIATION members enjoying a Japanese night market festival together"
        className="absolute inset-0 -z-30 h-full w-full object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 backdrop-blur-sm lg:backdrop-blur-md"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, black 0%, black 52%, transparent 82%)',
          maskImage: 'linear-gradient(to right, black 0%, black 52%, transparent 82%)',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1A1A1A]/85 via-[#1A1A1A]/55 to-[#1A1A1A]/30 lg:bg-gradient-to-r lg:from-[#1A1A1A]/92 lg:via-[#1A1A1A]/60 lg:to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="-mt-6 max-w-xl lg:-mt-10">
          <Reveal>
            <Eyebrow>
              <span className="text-[#7DD3FC]">A community for Japan-culture lovers</span>
            </Eyebrow>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3.2rem]">
              Find Your People.
              <span className="relative mt-1 block w-fit text-[#FF4FA0]">
                Share Your Passion.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-[#FF4FA0]/50"
                  preserveAspectRatio="none"
                >
                  <path d="M2 8c60-8 220-8 296 0" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              Experience Japan Together.
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-white/75">
              WEABO ASSOCIATION is a community for people who love anime, manga, Japanese culture, and
              everything that brings us closer together.
            </p>
          </Reveal>

          <Reveal delay={270}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#join"
                onClick={(e) => { e.preventDefault(); onNavigate('#join') }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF007F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#E60067] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F] focus-visible:ring-offset-2"
              >
                Join the Community
                <IconArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#activities"
                onClick={(e) => { e.preventDefault(); onNavigate('#activities') }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
              >
                Explore Our Activities
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('#about')}
        aria-label="Scroll to About section"
        className="absolute inset-x-0 bottom-4 z-10 mx-auto hidden h-9 w-9 animate-bounce items-center justify-center rounded-full border border-white/30 text-white/80 backdrop-blur-sm transition-colors hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex motion-reduce:animate-none"
      >
        <IconChevronDown className="h-4 w-4" />
      </button>
    </section>
  )
}

/* ---------------------------------------------------------
   ABOUT
--------------------------------------------------------- */
function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <Eyebrow>About Weabo</Eyebrow>
              <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight text-[#1A1A1A] sm:text-4xl">
                More Than A Fandom.
                <span className="block text-[#0077B6]">It&rsquo;s A Community.</span>
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#1A1A1A]/60">
                WEABO ASSOCIATION bukan sekadar tempat membicarakan anime atau manga. Ini adalah tempat
                untuk menemukan teman, berdiskusi, menghadiri event, sharing rekomendasi, cosplay, dan
                membuat pengalaman bersama orang-orang dengan passion yang sama.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140} className="grid grid-cols-2 gap-6 sm:gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-[#1A1A1A]/5 bg-[#FAFAFA] p-6">
                <p className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-[#0077B6] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-[#1A1A1A]/60">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   ACTIVITIES
--------------------------------------------------------- */
function Activities() {
  return (
    <section id="activities" className="scroll-mt-24 bg-[#FAFAFA] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Activities We Share
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1A1A1A]/60">
            Dari diskusi santai sampai event besar — inilah aktivitas yang menjaga komunitas ini tetap hidup.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((activity, index) => {
            const Icon = activity.icon
            return (
              <Reveal key={activity.title} delay={(index % 3) * 100}>
                <div className="group h-full rounded-2xl border border-[#1A1A1A]/5 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B6]/20 hover:shadow-lg motion-reduce:transform-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0077B6]/10 text-[#0077B6] transition-colors group-hover:bg-[#FF007F]/10 group-hover:text-[#E60067]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#1A1A1A]">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/55">{activity.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   EVENTS
--------------------------------------------------------- */
function EventCard({ event }) {
  return (
    <div className="flex flex-col rounded-2xl border border-[#1A1A1A]/5 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-[#0077B6] text-white">
            <span className="text-[11px] font-semibold uppercase leading-none tracking-wide">
              {event.date.split(' ')[1]}
            </span>
            <span className="text-lg font-extrabold leading-tight">{event.date.split(' ')[0]}</span>
          </div>
          <span className="text-xs font-medium text-[#1A1A1A]/40">{event.year}</span>
        </div>
        <StatusBadge status={event.status} />
      </div>

      <h3 className="mt-5 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#1A1A1A]">{event.name}</h3>

      <p className="mt-2 flex items-center gap-1.5 text-sm text-[#1A1A1A]/50">
        <IconMapPin className="h-4 w-4 shrink-0 text-[#0077B6]" />
        {event.location}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/55">{event.description}</p>

      <button
        type="button"
        className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#0077B6] transition-colors hover:text-[#FF007F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2 rounded-md"
      >
        {event.cta}
        <IconArrowRight className="h-4 w-4" />
      </button>
    </div>
  )
}

function EventHighlight() {
  return (
    <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl bg-[#1A1A1A]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:py-10">
          <Eyebrow>
            <span className="text-[#0096C7]">Next Community Adventure</span>
          </Eyebrow>
          <h3 className="mt-3 font-['Plus_Jakarta_Sans'] text-xl font-extrabold text-white sm:text-2xl">
            Anime Festival Together 2026
          </h3>
          <p className="mt-3 text-sm italic leading-relaxed text-white/60">
            &ldquo;Let&rsquo;s experience the event together.&rdquo;
          </p>
          <button
            type="button"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#FF007F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-[#E60067] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F] focus-visible:ring-offset-2"
          >
            Join This Event
            <IconArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-[200px] lg:min-h-full">
          <img
            src={conTripImg}
            alt="WEABO ASSOCIATION members visiting an anime convention together"
            className="h-full w-full object-cover max-h-[260px] lg:max-h-none"
            width="900"
            height="700"
          />
        </div>
      </div>
    </div>
  )
}

function Events() {
  return (
    <section id="events" className="scroll-mt-24 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Upcoming Events</Eyebrow>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Let&rsquo;s Meet In Person
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1A1A1A]/60">
            Menghadiri event bersama adalah salah satu hal yang paling kami tunggu setiap bulan.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((event, index) => (
            <Reveal key={event.name} delay={(index % 3) * 100}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <EventHighlight />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   GALLERY
--------------------------------------------------------- */
function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-[#FAFAFA] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Moments We Shared</Eyebrow>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            A Look Into Our Community
          </h2>
        </Reveal>

        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:gap-4 lg:gap-6">
          {GALLERY_IMAGES.map((item, index) => {
            // Berbagai ukuran, rasio, margin offset, dan border radius untuk hasil abstrak/acak ukuran sedang
            const layoutStyles = [
              "w-[75%] sm:w-[32%] aspect-[4/3] rounded-[1.5rem] sm:-mt-8",
              "w-[42%] sm:w-[18%] aspect-[3/4] rounded-[1.2rem]",
              "w-[42%] sm:w-[22%] aspect-[4/5] rounded-[1.8rem] sm:mt-10",
              "w-[48%] sm:w-[20%] aspect-square rounded-[2rem] sm:-mt-12",
              "w-[35%] sm:w-[26%] aspect-[16/10] rounded-[1.2rem] sm:mt-6",
              "w-[70%] sm:w-[20%] aspect-square rounded-[1.5rem]",
            ];

            return (
              <Reveal key={item.title} delay={(index % 3) * 100} className={`${layoutStyles[index]} group relative overflow-hidden shadow-md transition-all duration-500 hover:shadow-2xl`}>
                <figure className="h-full w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                    loading="lazy"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/30 to-transparent p-4 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-0.5 text-[11px] text-white/75">{item.category}</p>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   EXPERIENCE
--------------------------------------------------------- */
function Experience() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight text-[#1A1A1A] sm:text-4xl">
            Come For The Fandom.
            <span className="block text-[#0077B6]">Stay For The People.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {EXPERIENCE_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 120} className="relative text-center sm:text-left">
              <span className="font-['Plus_Jakarta_Sans'] text-5xl font-extrabold text-[#0077B6]/15 sm:text-6xl">
                {step.number}
              </span>
              <h3 className="mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#1A1A1A]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/55">{step.description}</p>
              {index < EXPERIENCE_STEPS.length - 1 && (
                <span className="mx-auto mt-6 hidden h-px w-10 bg-[#1A1A1A]/10 sm:mx-0 sm:block" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   WHY JOIN
--------------------------------------------------------- */
function WhyJoin() {
  return (
    <section className="bg-[#FAFAFA] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Why Join Us</Eyebrow>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Good Reasons To Join
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Reveal key={benefit.title} delay={(index % 3) * 100} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0077B6]/10 text-[#0077B6]">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-medium text-[#1A1A1A]">{benefit.title}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   QUOTE
--------------------------------------------------------- */
function Quote() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="font-['Plus_Jakarta_Sans'] text-2xl font-semibold leading-snug text-[#1A1A1A] sm:text-3xl">
            &ldquo;WEABO is not just about what we watch.
            <span className="text-[#0077B6]"> It&rsquo;s about who we experience it with.</span>&rdquo;
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   JOIN SECTION
--------------------------------------------------------- */
function JoinSection({ onNavigate }) {
  return (
    <section id="join" className="scroll-mt-24 bg-[#1A1A1A] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Your Next Adventure Starts Here.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60">
            Come hang out, talk about your favorite anime, discover new manga, and experience Japanese
            events together.
          </p>
        </Reveal>

        <Reveal delay={140} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF007F] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#E60067] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] sm:w-auto"
          >
            Join Weabo Association
            <IconArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/25 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] sm:w-auto"
          >
            Follow Our Community
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   FOOTER
--------------------------------------------------------- */
function Footer({ onNavigate }) {
  return (
    <footer className="bg-white py-14">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-10 border-b border-[#1A1A1A]/8 pb-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('#home') }} className="flex items-center gap-2.5">
              <Logo className="h-7 w-7" />
              <span className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#1A1A1A]">
                WEABO ASSOCIATION
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-[#1A1A1A]/50">
              Anime. Culture. Community. Together.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:flex sm:gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); onNavigate(link.href) }}
                    className="text-sm text-[#1A1A1A]/60 transition-colors hover:text-[#0077B6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-3">
            {SOCIALS.map((social) => {
              const Icon = social.icon
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAFAFA] text-[#1A1A1A]/60 transition-colors hover:bg-[#0077B6]/10 hover:text-[#0077B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6]"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-8 rounded-2xl border border-[#0077B6]/15 bg-[#0077B6]/5 px-5 py-4 sm:px-6">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#0077B6] sm:justify-start">
            <IconSparkle className="h-3.5 w-3.5 shrink-0" />
            Notice — This Is A Dummy Project
          </p>
          <p className="mt-2 text-center text-[12.5px] leading-relaxed text-[#1A1A1A]/65 sm:text-left">
            WEABO ASSOCIATION is a fictional community, built as an independent dummy/practice project by{' '}
            <span className="font-semibold text-[#1A1A1A]">Muhamad Elgar</span>. Every name, event,
            testimonial, and statistic shown on this page is for demonstration purposes only, and every
            image is AI-generated — none depict real people, places, or events.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#1A1A1A]/40 sm:text-left">
          © 2026 WEABO ASSOCIATION. All rights reserved. · Design &amp; development by Muhamad Elgar.
        </p>
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------
   APP
--------------------------------------------------------- */
function App() {
  const [activeSection, setActiveSection] = useState('home')
  const isClickScrolling = useRef(false)

  useEffect(() => {
    const id = 'weabo-fonts'
    if (document.getElementById(id)) return
    const link = document.createElement('link')
    link.id = id
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap'
    document.head.appendChild(link)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    if (!sections.length) return

    const updateActiveSection = () => {
      if (isClickScrolling.current) return

      const scrollPosition = window.scrollY + NAV_OFFSET + 1
      const doc = document.documentElement
      const nearBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4

      let current = sections[0].id
      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) current = section.id
      }
      if (nearBottom) current = sections[sections.length - 1].id

      setActiveSection((prev) => (prev === current ? prev : current))
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  const handleNavigate = (href) => {
    const target = document.querySelector(href)
    if (!target) return
    isClickScrolling.current = true
    setActiveSection(href.slice(1))
    const top = target.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
    window.setTimeout(() => {
      isClickScrolling.current = false
    }, 900)
  }

  return (
    <div className="font-['Inter'] text-[#1A1A1A] antialiased">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <Hero onNavigate={handleNavigate} />
        <About />
        <Activities />
        <Events />
        <Gallery />
        <Experience />
        <WhyJoin />
        <Quote />
        <JoinSection onNavigate={handleNavigate} />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App