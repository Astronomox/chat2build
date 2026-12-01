'use client'

import React, { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { WhatsAppIcon, WhatsAppSupport } from '../components/WhatsApp'
import {
  ASSISTANT_PHONE,
  ASSISTANT_DIGITS,
  BOOTCAMP_PRICE_LABEL,
  BOOTCAMP_PARTIAL_PRICE_LABEL,
  normalizePaymentPlan,
  type PaymentPlan,
} from '../lib/constants'

function WelcomeContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [studentName, setStudentName] = useState('')
  const [studentEmail, setStudentEmail] = useState('')
  const [studentPhone, setStudentPhone] = useState('')
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan>('full')
  const [checkoutId, setCheckoutId] = useState('')

  useEffect(() => {
    // Read from query parameters or session storage
    const paramName = searchParams.get('name')
    const paramEmail = searchParams.get('email')
    const paramPhone = searchParams.get('phone')
    const paramPlan = searchParams.get('plan')

    const storedName = typeof window !== 'undefined' ? sessionStorage.getItem('c2b_name') : null
    const storedEmail = typeof window !== 'undefined' ? sessionStorage.getItem('c2b_email') : null
    const storedPhone = typeof window !== 'undefined' ? sessionStorage.getItem('c2b_phone') : null
    const storedPlan = typeof window !== 'undefined' ? sessionStorage.getItem('c2b_payment_plan') : null

    const resolvedName = paramName || storedName || 'Builder'
    const resolvedEmail = paramEmail || storedEmail || ''
    const resolvedPhone = paramPhone || storedPhone || ''
    const resolvedPlan = normalizePaymentPlan(paramPlan || storedPlan)

    setStudentName(resolvedName)
    setStudentEmail(resolvedEmail)
    setStudentPhone(resolvedPhone)
    setPaymentPlan(resolvedPlan)

    // Silently record payment in background if checkout_id is present (no blocking UI confirmation)
    const paramCheckout = searchParams.get('checkout_id') || searchParams.get('reference') || ''
    setCheckoutId(paramCheckout)
    if (paramCheckout) {
      fetch('/api/checkout/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkout_id: paramCheckout,
          studentData: {
            name: resolvedName,
            email: resolvedEmail,
            phone: resolvedPhone,
            paymentPlan: resolvedPlan,
          },
        }),
      })
        .then(async (res) => {
          const data = await res.json().catch(() => ({}))
          const reg = data.registration || {}
          if (reg.fullname) setStudentName(reg.fullname)
          if (reg.email) setStudentEmail(reg.email)
        })
        .catch(() => {})
    }

    // Trigger Meta Pixel CompleteRegistration & Lead events
    if (typeof window !== 'undefined' && (window as any).fbq) {
      try {
        ;(window as any).fbq('track', 'CompleteRegistration', {
          content_name: 'Chat2Build Mobile App Bootcamp',
          status: 'success',
        })
        ;(window as any).fbq('track', 'Lead', {
          content_name: 'Chat2Build Mobile App Bootcamp',
        })
      } catch {}
    }
  }, [searchParams])

  useEffect(() => {
    router.prefetch('/')
  }, [router])

  const isPartial = paymentPlan === '70%'
  const tuitionLabel = isPartial
    ? `${BOOTCAMP_PARTIAL_PRICE_LABEL} (70% deposit)`
    : `${BOOTCAMP_PRICE_LABEL} (full payment)`

  const assistantChatText = `Hi Chat2Build Admin! My name is ${studentName}. I just paid (${isPartial ? '70% - ₦21,000' : 'Full - ₦30,000'}) for the Chat2Build 4-Week Mobile App Bootcamp.${studentEmail ? ` Email: ${studentEmail}.` : ''}${checkoutId ? ` Ref: ${checkoutId}` : ''}`
  const assistantWaLink = `https://wa.me/${ASSISTANT_DIGITS}?text=${encodeURIComponent(
    assistantChatText
  )}`

  return (
    <div className="min-h-screen bg-[#fafafc] text-ink flex flex-col justify-between">
      {/* Top Navigation */}
      <header className="border-b border-line bg-white/90 backdrop-blur sticky top-0 z-30">
        <div className="shell flex h-[72px] items-center justify-between">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="group inline-flex cursor-pointer items-center gap-2 text-[14px] font-bold tracking-[-0.03em] text-ink"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#090BC2] text-[14px] font-black text-white shadow-[inset_0_-2px_0_rgba(0,0,0,.1)]">
              C
            </span>
            <span className="font-bold text-[16px]">Chat2Build</span>
          </button>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Registration Complete
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="shell py-12 sm:py-16 flex-1 flex flex-col items-center">
        {/* Celebration Banner */}
        <div className="max-w-3xl w-full text-center">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-[#090BC2]/10 text-[#090BC2] shadow-sm mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#090BC2]">
            next step • confirm with admin
          </p>
          <h1 className="display mt-3 text-[34px] sm:text-[46px] leading-[1.08] text-ink font-black">
            Welcome to Chat2Build Bootcamp!
          </h1>
          <p className="mt-4 text-[14px] sm:text-[16px] text-muted max-w-xl mx-auto leading-relaxed">
            Congratulations{' '}
            <strong className="text-ink font-bold">
              {studentName !== 'Builder' ? studentName : ''}
            </strong>
            ! You have taken the decisive step to build and publish real mobile apps using
            cutting-edge AI tools. Message our admin on WhatsApp below to get added to the student
            group right away.
          </p>
        </div>

        {/* PRIMARY ACTION: Message Our Admin Card */}
        <div className="mt-10 max-w-2xl w-full">
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#090BC2] bg-gradient-to-b from-[#090BC2] to-[#080981] p-6 sm:p-9 text-white shadow-[0_20px_60px_-15px_rgba(9,11,194,0.35)]">
            {/* Background accents */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-lemon/20 blur-2xl" />

            <div className="relative z-10 text-center sm:text-left">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-lemon">
                Essential Next Step
              </span>

              <h2 className="mt-4 text-[22px] sm:text-[27px] font-black tracking-tight leading-snug">
                Message Our Admin on WhatsApp
              </h2>

              <p className="mt-2 text-[13px] sm:text-[14px] text-white/85 leading-relaxed">
                Tap the button below to message our admin directly on WhatsApp with your payment
                receipt. You will be verified and added to the official student cohort group
                immediately!
              </p>

              {/* Prominent Action Button */}
              <div className="mt-6">
                <a
                  href={assistantWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 rounded-xl bg-lemon py-4 px-6 text-[14px] sm:text-[15px] font-black text-[#080981] hover:brightness-105 hover:shadow-xl transition transform hover:-translate-y-0.5 text-center"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#080981] shrink-0" />
                  <span>Message Our Admin on WhatsApp →</span>
                </a>
              </div>

              {/* Support note */}
              <p className="mt-4 text-center text-[11px] text-white/75">
                Admin WhatsApp: <span className="font-bold text-white">{ASSISTANT_PHONE}</span>
              </p>
            </div>
          </div>
        </div>

        {/* What Happens Next Section */}
        <div className="mt-10 max-w-2xl w-full grid gap-4 sm:grid-cols-2">
          <div className="soft-card p-5 border border-line bg-white">
            <div className="flex items-center gap-2 text-[12px] font-black text-[#090BC2] uppercase tracking-wider">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#090BC2]/10 text-[11px]">
                1
              </span>
              <span>Message Our Admin</span>
            </div>
            <p className="mt-2 text-[12px] text-muted leading-relaxed">
              Click on the WhatsApp button above to send your payment confirmation to our admin and
              get added to the student cohort group.
            </p>
          </div>

          <div className="soft-card p-5 border border-line bg-white">
            <div className="flex items-center gap-2 text-[12px] font-black text-[#090BC2] uppercase tracking-wider">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#090BC2]/10 text-[11px]">
                2
              </span>
              <span>Check Your Inbox</span>
            </div>
            <p className="mt-2 text-[12px] text-muted leading-relaxed">
              You will receive your welcome confirmation and class details on your email. Check your
              spam or promotions tab if you don&apos;t see it.
            </p>
          </div>

          <div className="soft-card p-5 border border-line bg-white">
            <div className="flex items-center gap-2 text-[12px] font-black text-[#090BC2] uppercase tracking-wider">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#090BC2]/10 text-[11px]">
                3
              </span>
              <span>Software Setup Kit</span>
            </div>
            <p className="mt-2 text-[12px] text-muted leading-relaxed">
              Get your laptop ready. We will share setup guides for Flutter, Firebase, Stitch, and
              modern AI agent development tools.
            </p>
          </div>

          <div className="soft-card p-5 border border-line bg-white">
            <div className="flex items-center gap-2 text-[12px] font-black text-[#090BC2] uppercase tracking-wider">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#090BC2]/10 text-[11px]">
                4
              </span>
              <span>Live Class Orientation</span>
            </div>
            <p className="mt-2 text-[12px] text-muted leading-relaxed">
              Get the calendar invite for the live orientation walkthrough where mentors answer all
              your questions before class starts.
            </p>
          </div>
        </div>

        {/* Enrollment Summary Card */}
        <div className="mt-8 max-w-2xl w-full soft-card p-6 border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Registration Summary
              </p>
              <h3 className="text-[16px] font-bold text-ink">Chat2Build 4-Week AI Bootcamp</h3>
            </div>
            <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-1 text-[10px] font-black text-[#090BC2] uppercase">
              {isPartial ? '70% Plan' : 'Full Plan'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[11px]">
            <div>
              <p className="text-muted">Tuition</p>
              <p className="font-bold text-ink mt-0.5">{tuitionLabel}</p>
            </div>
            <div>
              <p className="text-muted">Student Name</p>
              <p className="font-bold text-ink mt-0.5">{studentName}</p>
            </div>
            <div>
              <p className="text-muted">Contact Email</p>
              <p className="font-bold text-ink mt-0.5 truncate">{studentEmail || 'Registered'}</p>
            </div>
          </div>
        </div>

        {/* Direct Contact Support Link */}
        <p className="mt-8 text-center text-[12px] text-muted">
          Need help with your registration or joining the group? Message our admin directly at{' '}
          <a
            href={assistantWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#090BC2] font-bold hover:underline"
          >
            {ASSISTANT_PHONE}
          </a>
          .
        </p>

        {/* Home Button */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="rounded-xl border border-line bg-white px-6 py-2.5 text-[12px] font-bold text-ink hover:bg-slate-50 transition cursor-pointer shadow-sm"
          >
            ← Return to Homepage
          </button>
        </div>
      </main>

      {/* Floating WhatsApp Support initialized with assistant phone */}
      <WhatsAppSupport phone={ASSISTANT_PHONE} />
    </div>
  )
}

export default function WelcomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fafafc]">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#090BC2] border-t-transparent mx-auto" />
            <p className="mt-3 text-[13px] font-semibold text-muted">Loading your welcome page...</p>
          </div>
        </div>
      }
    >
      <WelcomeContent />
    </Suspense>
  )
}
