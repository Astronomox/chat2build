'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState, useRef } from 'react'
import {
  extractSourceFromParams,
  BOOTCAMP_PRICE_LABEL,
  BOOTCAMP_PARTIAL_PRICE_LABEL,
  BOOTCAMP_BALANCE_LABEL,
  type PaymentPlan,
} from '../lib/constants'


// All other "Register" buttons: smooth-scroll to the pricing section
function useScrollToPricing() {
  return () => {
    const el = document.getElementById('pricing')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

const Arrow = ({ light = false }: { light?: boolean }) => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M3 12 12 3M5 3h7v7" stroke={light ? 'currentColor' : 'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Check = () => (
  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#080981] text-[9px] font-bold text-white">✓</span>
)

const Chevron = ({ open }: { open: boolean }) => (
  <span className={`flex h-6 w-6 items-center justify-center rounded-full border border-line text-[#080981] transition-transform ${open ? 'rotate-180' : ''}`}>
    <svg aria-hidden="true" width="11" height="7" viewBox="0 0 11 7" fill="none"><path d="m1 1 4.5 4.5L10 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
)

const Logo = ({ inverted = false }: { inverted?: boolean }) => (
  <a href="#top" className={`group inline-flex items-center gap-2 text-[14px] font-bold tracking-[-0.03em] ${inverted ? 'text-white' : 'text-ink'}`}>
    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#090BC2] text-[14px] font-black text-white shadow-[inset_0_-2px_0_rgba(0,0,0,.1)]">C</span>
    <span className="font-bold text-[16px]">Chat2Build</span>
  </a>
)

const SectionLabel = ({ children, yellow = false }: { children: React.ReactNode; yellow?: boolean }) => (
  <span className={`${yellow ? 'yellow-label' : 'section-label'} items-center `}>{children}</span>
)

export function Header() {
  const router = useRouter()
  const handleRegisterClick = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const detected = extractSourceFromParams(params)
      const stored = sessionStorage.getItem('c2b_source') || localStorage.getItem('c2b_source')
      const source = (detected && detected !== 'direct') ? detected : stored
      if (source) {
        router.push(`/registration?sources=${encodeURIComponent(source)}`)
        return
      }
    }
    router.push('/registration')
  }
  const [open, setOpen] = useState(false)
  const scrollToPricing = useScrollToPricing()
  const links = [['About', '#about'], ['Features', '#features'], ['Pricing', '#pricing'], ['FAQ', '#faq'], ['Contact', '#contact']]
  return (
    <header className="absolute inset-x-0 top-0 z-20" id="top">
      <div className="shell flex h-[76px] items-center justify-between">
        <Logo />
        <nav className={`${open ? 'absolute left-6 right-6 top-[68px] flex flex-col rounded-2xl border border-line bg-white p-4 shadow-card' : 'hidden'} gap-1 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-[14px] font-medium text-muted transition hover:bg-lavender hover:text-ink">{label}</a>)}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              scrollToPricing()
            }}
            className="mt-2 cursor-pointer rounded-md bg-[#090BC2] px-4 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#080981] md:hidden text-center"
          >
            Register Now
          </button>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={handleRegisterClick}
            className="cursor-pointer rounded-md bg-[#090BC2] px-4 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#080981]"
          >
            Register Now
          </button>
        </div>
        <div className="flex items-center gap-2.5 md:hidden">
          <button aria-label="Toggle menu" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line" onClick={() => setOpen(!open)}>
            <span className="space-y-1.5"><span className="block h-px w-4 bg-ink" /><span className="block h-px w-4 bg-ink" /></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const scrollToPricing = useScrollToPricing()

  const handleTogglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div className="shell text-center">
        <div className="flex items-center justify-center">
          {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090BC2]/10 border border-[#090BC2]/25 px-3.5 py-1 text-[12px] font-bold text-[#090BC2]">
            <span>Commences December 07, 2026</span>
          </span> */}
        </div>
        <h1 className="mx-auto mt-5 md:max-w-3xl text-[30px] font-semibold leading-[1.07] tracking-[-0.055em] text-[#090BC2] sm:text-[30px]">YOUR MOBILE APP. <span>BUILT WITH </span><span className='bg-lemon p-1 italic '>{`AI `}</span> </h1>
        <p className="display mx-auto mt-4 max-w-3xl text-[25px] leading-[1.08] text-ink sm:text-[35px]">From idea to App Store & Google PlayStore without learning to code.</p>
        <p className="muted-copy mx-auto mt-5 max-w-lg text-[12px] sm:text-[16px]">Learn how to design, build, test and publish mobile apps using AI software development tools starting from zero.</p>
        <button type="button" onClick={scrollToPricing} className="primary-button mt-6 cursor-pointer">Register Now</button>

        {/* Video Player Slot */}
        <div className="relative mx-auto mt-14 max-w-[960px] overflow-hidden rounded-2xl border border-[#ececf5] bg-[#0c0d1e] p-2 sm:p-3.5 shadow-[0_20px_70px_rgba(29,25,185,.12)] sm:mt-16">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src="https://firebasestorage.googleapis.com/v0/b/firstplay-7bd63.firebasestorage.app/o/WhatsApp%20Video%202026-10-22%20at%205.17.10%20PM.mp4?alt=media&token=c137d8d0-278a-4a53-a27a-c26743ffc378"
              playsInline
              preload="metadata"
              controls={isPlaying}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-contain"
            />

            {!isPlaying && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Play video"
                className="group absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/25 transition cursor-pointer"
              >
                <div className="relative flex h-20 w-20 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-[#080981]/30 shadow-[0_0_42px_rgba(42,32,230,.4)] group-hover:scale-105 transition">
                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#090BC2] text-white shadow-[0_8px_25px_rgba(23,18,198,.5)] group-hover:bg-[#080981] group-hover:shadow-[0_8px_30px_rgba(23,18,198,.7)] transition">
                    <span className="ml-1 border-y-[10px] sm:border-y-[12px] border-l-[17px] sm:border-l-[20px] border-y-transparent border-l-white" />
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const learningCards = [
  {
    title: 'Debugging AI Generated Code',
    copy: 'Learn how to interpret console errors, steer AI agents, and fix broken features effortlessly without getting stuck.',
    image: '/lady.png',
    tag: 'learn the why',
  },
  {
    title: 'Instant Mobile App Deployment',
    copy: 'Package your Flutter codebase into production Android (APK/AAB) and iOS builds ready to install, test on real phones, and ship to users.',
    image: '/publish.png',
    tag: 'ship it live',
  },
  {
    title: 'Publish on Playstore and App Store',
    copy: 'Walk through Google Play Console and Apple App Store setup, store assets, review guidelines, and getting your mobile app approved and live.',
    image: '/appstore.png',
    tag: 'go public',
  },
]

export function LearningSection() {
  return (
    <section className="bg-lavender" id="features">
      <div className="shell section-space">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#090BC2]">the missing link</p><h2 className="mt-4 max-w-lg text-[23px] font-bold leading-tight tracking-[-0.045em] text-ink sm:text-[28px]">AI Can Generate Code.<br />Learn How To Fix Errors and Build Real Mobile Apps.</h2></div>
          <div className="max-w-sm md:text-right"><p className="muted-copy">You don&apos;t need years of programming experience to build and publish high-performing Mobile Applications to the world using AI.</p><a href="#roadmap" className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold text-[#090BC2]">Explore the Curriculum <Arrow /></a></div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {learningCards.map((card) => <article key={card.title} className="soft-card overflow-hidden p-2 transition hover:-translate-y-1 hover:shadow-card"><div className="relative h-44 overflow-hidden rounded-xl bg-[#ddd]"><img src={card.image} alt="" className="h-full w-full object-cover transition duration-500 hover:scale-105" /><span className="absolute bottom-3 left-3 rounded bg-white/90 px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-[#090BC2]">{card.tag}</span></div><div className="p-4 pb-5"><h3 className="text-[16px] font-bold tracking-[-0.04em] text-ink">{card.title}</h3><p className="mt-2 text-[11px] leading-5 text-muted">{card.copy}</p></div></article>)}
        </div>
      </div>
    </section>
  )
}

const RoadmapIcon = ({ type }: { type: 'design' | 'flutter' | 'test' | 'publish' }) => {
  if (type === 'design') {
    return (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    )
  }
  if (type === 'flutter') {
    return (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    )
  }
  if (type === 'test') {
    return (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  )
}

const roadmap: Array<{ week: string; title: string; copy: string; milestone: string; icon: 'design' | 'flutter' | 'test' | 'publish' }> = [
  {
    week: 'week 01',
    title: 'Ideation & Mobile UI Design',
    copy: 'Scope your app idea, map user flows with AI agents, and generate high-fidelity mobile UI screens with Stitch before writing a single line of code.',
    milestone: 'Complete mobile app blueprint & interactive UI design',
    icon: 'design',
  },
  {
    week: 'week 02',
    title: 'Development with Flutter',
    copy: 'Turn your screens into a cross-platform Android & iOS mobile app using Flutter, AI coding agents, Firebase authentication, and live database logic.',
    milestone: 'Working cross-platform Flutter mobile application',
    icon: 'flutter',
  },
  {
    week: 'week 03',
    title: 'Testing & Debugging',
    copy: 'Run your app on real mobile devices, diagnose and fix runtime errors with AI debugging workflows, optimize performance, and polish every interaction.',
    milestone: 'Tested, bug-free release candidate build (APK/AAB)',
    icon: 'test',
  },
  {
    week: 'week 04',
    title: 'Publishing on Playstore & App Store',
    copy: 'Prepare app icons, store screenshots, and privacy policies, publish live on Google Play Store, and follow a complete Apple App Store submission guide.',
    milestone: 'Live mobile app published & ready for downloads',
    icon: 'publish',
  },
]

export function RoadmapSection() {
  return (
    <section className="bg-white" id="roadmap">
      <div className="shell section-space">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel yellow>curriculum overview</SectionLabel>
          <h2 className="display mt-5 text-[32px] leading-none text-ink sm:text-[39px]">Your Step-by-Step 4-Week Mobile App Roadmap</h2>
          <p className="muted-copy mx-auto mt-4 max-w-md">A focused, hands-on immersion designed to take you from a raw idea to a published mobile application on Playstore and complete guide on Apple App Store.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
          {roadmap.map((item) => (
            <article key={item.week} className="soft-card p-5 transition hover:border-[#080981]/30 hover:shadow-card">
              <div className="flex items-start justify-between">
                <span className="yellow-label">{item.week}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender text-[#080981]">
                  <RoadmapIcon type={item.icon} />
                </span>
              </div>
              <h3 className="mt-4 text-[16px] font-bold tracking-[-0.04em]">{item.title}</h3>
              <p className="mt-2 min-h-[74px] text-[11px] leading-5 text-muted">{item.copy}</p>
              <p className="mt-5 text-[9px] font-bold text-[#080981]">Milestone: {item.milestone}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const AudienceIcon = ({ type }: { type: 'students' | 'business' | 'founders' | 'seekers' | 'freelancers' | 'ai' }) => {
  switch (type) {
    case 'students':
      return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      )
    case 'business':
      return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    case 'founders':
      return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        </svg>
      )
    case 'seekers':
      return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    case 'freelancers':
      return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      )
    case 'ai':
      return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
        </svg>
      )
  }
}

const audiences: Array<{ title: string; copy: string; icon: 'students' | 'business' | 'founders' | 'seekers' | 'freelancers' | 'ai' }> = [
  { title: 'Students & Recent Graduates', copy: 'Build practical skills, create real-world portfolio projects, and launch mobile applications that prove your AI capability.', icon: 'students' },
  { title: 'Entrepreneurs & Business Owners', copy: 'Turn your ideas into digital products, automate business processes, and create custom mobile apps that help your business grow.', icon: 'business' },
  { title: 'Aspiring Startup Founders', copy: 'Have a business idea but no technical team? Learn how to build and launch your mobile MVP in 4 weeks using AI-powered tools.', icon: 'founders' },
  { title: 'NYSC Members & Job Seekers', copy: 'Build high-demand AI development skills, ship real mobile projects, and improve your chances of securing opportunities.', icon: 'seekers' },
  { title: 'Freelancers & Agencies', copy: 'Build custom client mobile apps and internal tools faster than ever with modern AI agent workflows.', icon: 'freelancers' },
  { title: 'AI Enthusiasts', copy: 'Go beyond using AI for chat and text generation—learn how to build real, functional mobile applications powered by AI.', icon: 'ai' },
]

export function AudienceSection() {
  return (
    <section className="bg-white" id="about">
      <div className="shell section-space pt-4 sm:pt-10">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel yellow>who this bootcamp is for</SectionLabel>
          <h2 className="display mt-5 text-[32px] leading-none text-ink sm:text-[39px]">You don&apos;t need to be a programmer.</h2>
          <p className="muted-copy mx-auto mt-4 max-w-lg">Designed for complete beginners who want to turn ideas into real, production-ready Mobile applications.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item) => (
            <article key={item.title} className="soft-card flex gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-card">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-[#080981]">
                <AudienceIcon type={item.icon} />
              </div>
              <div>
                <h3 className="text-[12px] font-bold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-1.5 text-[10px] leading-4 text-muted">{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const benefits = [
  'Bootcamp commences: December 07, 2026',
  'Guaranteed 4-week intensive bootcamp immersion',
  'Weekly 3 days live mentor Q&A & architecture teardowns',
  'Step-by-step mobile app development curriculum with real-world projects',
  'Direct 1-on-1 code debugging support',
  'Live classes and recorded videos on the Chat2Build website',
  'Access to official WhatsApp community of builders & mentors',
  'Flexible payment: Pay full (₦30,000) or start with 70% (₦21,000)',
  'Active 24/7 Support tutor to guide you through the program',
  'Join over 260 builders in our community',
]

export function PricingSection() {
  // This is the ONLY register button that goes to the registration page
  const router = useRouter()
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan>('full')

  const handleRegisterClick = () => {
    const queryParams = new URLSearchParams()
    queryParams.set('plan', paymentPlan)

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const detected = extractSourceFromParams(params)
      const stored = sessionStorage.getItem('c2b_source') || localStorage.getItem('c2b_source')
      const source = detected && detected !== 'direct' ? detected : stored
      if (source) {
        queryParams.set('sources', source)
      }
    }
    router.push(`/registration?${queryParams.toString()}`)
  }

  const isPartial = paymentPlan === '70%'

  return (
    <section className="border-y border-line bg-[#fcfcff]" id="pricing">
      <div className="shell section-space">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>register now</SectionLabel>
          <h2 className="display mt-5 text-[31px] leading-none text-ink sm:text-[39px]">Get Started with our Recommended Plan</h2>
          <p className="muted-copy mt-4">Master modern AI development workflows and build real applications</p>
        </div>
        <article className="relative mx-auto mt-10 max-w-[380px] rounded-2xl border-2 border-[#080981] bg-white p-5 shadow-[0_18px_40px_rgba(23,18,198,.12)] sm:p-6">
          <span className="absolute -right-1 -top-3 rounded-full bg-lemon px-3 py-1 text-[6px] font-black uppercase tracking-wider text-ink">
            Build your first Mobile App with AI
          </span>
          <p className="text-[9px] font-black uppercase tracking-wider text-[#080981]">comprehensive track</p>
          <h3 className="mt-3 text-[22px] font-bold tracking-[-0.04em]">Registration</h3>

          {/* Pay Full / Pay 70% Tab Switcher */}
          <div className="mt-4 grid grid-cols-2 rounded-xl bg-lavender p-1" role="tablist" aria-label="Payment Plan">
            <button
              type="button"
              role="tab"
              aria-selected={!isPartial}
              onClick={() => setPaymentPlan('full')}
              className={`cursor-pointer rounded-lg py-2 text-[11px] font-bold transition ${
                !isPartial
                  ? 'bg-[#090BC2] text-white shadow-sm'
                  : 'text-ink/70 hover:text-ink'
              }`}
            >
              Pay Full
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isPartial}
              onClick={() => setPaymentPlan('70%')}
              className={`cursor-pointer rounded-lg py-2 text-[11px] font-bold transition ${
                isPartial
                  ? 'bg-[#090BC2] text-white shadow-sm'
                  : 'text-ink/70 hover:text-ink'
              }`}
            >
              Pay 70%
            </button>
          </div>

          <div className="mt-4 flex items-end gap-2">
            <span className="text-[28px] font-black tracking-[-0.06em]">
              {isPartial ? BOOTCAMP_PARTIAL_PRICE_LABEL : BOOTCAMP_PRICE_LABEL}
            </span>
            <span className="mb-1 text-[10px] text-muted">
              {isPartial ? `70% deposit (${BOOTCAMP_BALANCE_LABEL} balance later)` : 'one-time full payment'}
            </span>
          </div>

          <p className="mt-2 text-[10px] text-muted">
            {isPartial
              ? 'Secure your seat now with 70% and complete the remaining 30% during the cohort.'
              : 'Complete 4-week cohort immersion with full mentor guidance.'}
          </p>
          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2 text-[10px] leading-4 text-ink">
                <Check />
                {benefit}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleRegisterClick}
            className="primary-button mt-6 w-full cursor-pointer font-black text-center"
          >
            {isPartial ? `Pay 70% (${BOOTCAMP_PARTIAL_PRICE_LABEL})` : `Register Now (${BOOTCAMP_PRICE_LABEL})`}
          </button>
        </article>
      </div>
    </section>
  )
}

const XIcon = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
  </svg>
)

export function TeamSection() {
  return (
    <section className="bg-white" id="contact">
      <div className="shell section-space pt-0">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>our team</SectionLabel>
          <h2 className="display mt-5 text-[31px] leading-none text-ink sm:text-[39px]">
            The People Behind Chat2Build
          </h2>
          <p className="muted-copy mx-auto mt-4 max-w-lg">
            Learn directly from passionate builders and engineers focused on creating accessible, production-ready AI software development.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-[340px]">
          <article className="group overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#e8e9f5]">
              <Image
                src="/olayiwola-ibrahim.png"
                alt="Olayiwola Ibrahim - Founder & Lead Tutor"
                fill
                sizes="(max-width: 640px) 100vw, 340px"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
                priority
              />
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[17px] font-bold text-ink">Olayiwola Ibrahim</h3>
                  <p className="text-[12px] font-bold text-[#090BC2] mt-0.5">
                    Founder / Lead Tutor
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://x.com/wisdomDev67"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Olayiwola Ibrahim on X"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-lavender text-ink hover:bg-black hover:text-white transition shadow-sm"
                  >
                    <XIcon />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/olayiwola-ibrahim-b0b468278?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Olayiwola Ibrahim on LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-lavender text-ink hover:bg-[#0077b5] hover:text-white transition shadow-sm"
                  >
                    <LinkedInIcon />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

const faqs = [
  ['Do I need any previous coding knowledge?', 'No. The bootcamp is designed for complete beginners starting from scratch. You will learn how to architect Mobile products, steer AI agents, and understand the code they generate.'],
  ['What tools will we use?', 'We use a focused, beginner-friendly toolkit: Antigravity Agent, Claude, Stitch, Firebase. You will leave with a repeatable Mobile development workflow, not a pile of disconnected tools.'],
  ['Will my Mobile app actually get deployed and published live?', 'Yes. You will have aproduction-grade Mobile application with an APK you can try on your device or even publish to the Google Play Store. You will also have a repeatable workflow for future Mobile projects.'],
  ['Will there be 24/7 Technical Services Support?', 'You will have access to the community, recorded walkthroughs, and direct debugging support throughout the immersion so you are never left alone with a blocker.'],
]

export function FaqSection() {
  const [active, setActive] = useState<number | null>(null)
  return <section className="bg-white" id="faq"><div className="shell section-space pt-0"><div className="mx-auto max-w-2xl text-center"><SectionLabel>frequently asked questions</SectionLabel><h2 className="display mt-5 text-[31px] leading-none text-ink sm:text-[39px]">Got Questions? Read The FAQs</h2><p className="muted-copy mt-4">Find answers to the most common questions we get from prospective builders.</p></div><div className="mx-auto mt-10 max-w-2xl divide-y divide-line border-y border-line">{faqs.map(([question, answer], index) => { const isOpen = active === index; return <div key={question}><button className="flex w-full items-center justify-between gap-4 py-5 text-left text-[11px] font-bold text-ink" aria-expanded={isOpen} onClick={() => setActive(isOpen ? null : index)}><span>{question}</span><Chevron open={isOpen} /></button>{isOpen && <p className="-mt-1 pb-5 pr-10 text-[11px] leading-5 text-muted">{answer}</p>}</div> })}</div><p className="mt-8 text-center text-[10px] text-muted">Have more questions? Reach us directly at <a href="mailto:customersupport@chat2build.io" className="font-bold text-[#080981] underline">customersupport@chat2build.io</a></p></div></section>
}

export function CtaBanner() {
  const scrollToPricing = useScrollToPricing()
  return (
    <section className="px-4 pb-14 sm:px-6">
      <div className="noise relative mx-auto max-w-[1300px] overflow-hidden rounded-2xl bg-[url('/ctabanner.png')] bg-[#080981] bg-cover bg-center bg-no-repeat px-6 py-16 text-center text-white sm:px-12">
        <div className="relative">
          <h2 className="display text-[31px] leading-[.95] sm:text-[42px]">
            Stop dreaming about your Mobile App.<br />
            <span className="font-sans font-black tracking-[-.06em]">Start shipping it</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[11px] leading-5 text-white/75">
            Join 378+ builders in the upcoming Chat2Build Bootcamp commencing December 07, 2026 and launch your software into real production.
          </p>
          <button
            type="button"
            onClick={scrollToPricing}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md bg-lemon px-5 py-3 text-[11px] font-black text-[#080981] transition hover:-translate-y-0.5 shadow-md"
          >
            Register Now
          </button>
          <p className="mt-5 text-[9px] text-white/60">♙ Guaranteed Technical Support until your mobile app is live.</p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return <footer className="bg-white pb-8"><div className="shell grid gap-10 border-b border-line pb-10 pt-5 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-16"><div><Logo /><p className="mt-4 max-w-xs text-[10px] leading-5 text-muted">Chat2Build helps in empowering non-programmers and domain experts to build, launch, and publish production-ready Web and Mobile applications with AI.</p><div className="mt-4 flex gap-3 text-[11px] text-muted"><a href="#top" aria-label="X">𝕏</a><a href="#top" aria-label="Facebook">◉</a><a href="#top" aria-label="LinkedIn">in</a><a href="#top" aria-label="Instagram">◎</a></div></div><div><h3 className="text-[10px] font-bold uppercase tracking-[.1em] text-[#080981]">Product</h3><div className="mt-4 space-y-3 text-[10px] text-muted"><a className="block hover:text-ink" href="#roadmap">Curriculum Overview</a><a className="block hover:text-ink" href="#roadmap">4-Week Mobile App Roadmap</a><a className="block hover:text-ink" href="#features">Features</a><a className="block hover:text-ink" href="#faq">FAQs</a></div></div><div><h3 className="text-[10px] font-bold uppercase tracking-[.1em] text-[#080981]">Resources &amp; Legal</h3><div className="mt-4 space-y-3 text-[10px] text-muted"><a className="block hover:text-ink" href="#faq">Student FAQ</a><a className="block hover:text-ink" href="#top">Terms of Service</a><a className="block hover:text-ink" href="#top">Privacy Policy</a><a className="block hover:text-ink" href="#top">Blog</a></div></div></div><div className="shell flex flex-col justify-between gap-3 pt-6 text-[9px] text-muted sm:flex-row"><span>© 2026 Chat2Build Bootcamp. All rights reserved.</span><span>Crafted by Usman Mubarak.</span></div></footer>
}
