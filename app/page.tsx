'use client'

import { useState } from 'react'

const bikeImage = '/brand-bike.png'

const emailContact = 'support@capitovaventures.com'

const zones = [
  { id: 1, name: 'Top tube', detail: 'High-visibility placement', price: '₹2,200' },
  { id: 2, name: 'Down tube', detail: 'The hero placement', price: '₹3,100' },
  { id: 3, name: 'Fork', detail: 'Front-facing visibility', price: '₹1,250' },
]

const faqs = [
  {
    q: 'What exactly am I bidding on?',
    a: 'A premium sticker placement on one real road bike. Your logo rides with me through every training ride, commute, and adventure.',
  },
  {
    q: 'How do I claim a spot or place a bid?',
    a: 'Simply click "Get a spot" or email us directly at support@capitovaventures.com with your brand logo and preferred zone. We respond within a few hours.',
  },
  {
    q: 'How long will my sticker stay on?',
    a: 'Every winning placement stays on the bike for the full auction season. I will send photos and ride updates along the way.',
  },
  {
    q: 'Can I see the bike in action?',
    a: 'Absolutely. Follow along live and receive a post-ride photo pack with your logo in the wild.',
  },
  {
    q: 'What happens after I win?',
    a: 'We will reach out personally via support@capitovaventures.com to confirm artwork, payment, and the exact placement before printing anything.',
  },
]

// Precision bicycle wheel icon with spokes
function WheelIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" stroke="#111827" strokeWidth="2.2" />
      <circle cx="20" cy="20" r="3" fill="#111827" />
      <line x1="20" y1="2" x2="20" y2="38" stroke="#111827" strokeWidth="1.4" />
      <line x1="2" y1="20" x2="38" y2="20" stroke="#111827" strokeWidth="1.4" />
      <line x1="7.27" y1="7.27" x2="32.73" y2="32.73" stroke="#111827" strokeWidth="1.4" />
      <line x1="7.27" y1="32.73" x2="32.73" y2="7.27" stroke="#111827" strokeWidth="1.4" />
      <line x1="3.5" y1="12.5" x2="36.5" y2="27.5" stroke="#111827" strokeWidth="1.2" opacity="0.8" />
      <line x1="3.5" y1="27.5" x2="36.5" y2="12.5" stroke="#111827" strokeWidth="1.2" opacity="0.8" />
      <line x1="12.5" y1="3.5" x2="27.5" y2="36.5" stroke="#111827" strokeWidth="1.2" opacity="0.8" />
      <line x1="27.5" y1="3.5" x2="12.5" y2="36.5" stroke="#111827" strokeWidth="1.2" opacity="0.8" />
    </svg>
  )
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedZone, setSelectedZone] = useState(2)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const activeZoneObj = zones.find(z => z.id === selectedZone) || zones[1]
  const zoneBidMailto = `mailto:${emailContact}?subject=Bid%20on%20${encodeURIComponent(activeZoneObj.name)}%20Zone%20-%20Brand%20My%20Cycle&body=Hi%2C%0D%0A%0D%0AI%20would%20like%20to%20get%20the%20spot%20for%20the%20%22${encodeURIComponent(activeZoneObj.name)}%22%20zone%20(${encodeURIComponent(activeZoneObj.price)}).%0D%0A%0D%0AMy%20Brand%20Name%3A%0D%0AWebsite%20%2F%20Social%3A%0D%0APreferred%20Bid%20Amount%3A%20${encodeURIComponent(activeZoneObj.price)}%0D%0AAdditional%20Notes%3A%0D%0A%0D%0AThanks!`

  const generalGetSpotMailto = `mailto:${emailContact}?subject=Get%20a%20Spot%20-%20Brand%20My%20Cycle&body=Hi%2C%0D%0A%0D%0AI%20am%20interested%20in%20getting%20a%20brand%20spot%20on%20your%20cycle.%0D%0A%0D%0ABrand%20Name%3A%0D%0APreferred%20Zone%3A%0D%0AWebsite%3A%0D%0A%0D%0AThanks!`

  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-[#22c55e]/20">

      {/* 1. TOP NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md">
        <nav className="max-w-[1240px] mx-auto px-6 h-[76px] flex items-center justify-between gap-6" aria-label="Main navigation">

          {/* Logo */}
          <a href="#top" className="flex items-center gap-3 group shrink-0 whitespace-nowrap" aria-label="Brand My Cycle home">
            <WheelIcon className="w-[32px] h-[32px] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-bold text-[17px] tracking-tight text-[#111827] whitespace-nowrap">Brand My Cycle</span>
          </a>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-9 text-[14.5px] font-medium text-[#1f2937]">
            <a href="mailto:support@capitovaventures.com?subject=Request%20to%20Book%20a%20Sponsorship%20Spot&body=Dear%20Brand%20My%20Cycle%20Team%2C%0A%0AI%E2%80%99m%20interested%20in%20booking%20a%20spot%20on%20the%20bicycle%20through%20your%20current%20live%20auction.%0A%0ACould%20you%20please%20share%20the%20process%20for%20securing%20a%20spot%2C%20including%20the%20payment%20procedure%2C%20available%20options%2C%20and%20any%20terms%20%26%20conditions%20I%20need%20to%20complete%3F%0A%0AI%E2%80%99m%20ready%20to%20proceed%20once%20I%20receive%20the%20details." className="hover:text-[#16a34a] transition-colors">Live auction</a>
            <a href="#how-it-works" className="hover:text-[#16a34a] transition-colors">How it works</a>
            <a href="#cycle" className="hover:text-[#16a34a] transition-colors">The cycle</a>
            <a href="#faq" className="hover:text-[#16a34a] transition-colors">FAQ</a>
          </div>

          {/* Contact / Currency + CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${emailContact}`}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-[#4b5563] bg-white border border-[#e5e7eb] rounded-full hover:border-gray-400 hover:text-[#111827] transition-colors shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{emailContact}</span>
            </a>
            <a
              href={generalGetSpotMailto}
              className="inline-flex items-center justify-center px-5 py-2 text-[14px] font-semibold rounded-full transition-all duration-200 shadow-sm hover:opacity-95"
              style={{ color: '#ffffff', backgroundColor: '#111827' }}
            >
              Get a spot
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#111827] rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden border-b border-[#e5e7eb] bg-white px-6 py-5 flex flex-col gap-4 text-[15px] font-medium">
            <a href="mailto:support@capitovaventures.com?subject=Request%20to%20Book%20a%20Sponsorship%20Spot&body=Dear%20Brand%20My%20Cycle%20Team%2C%0A%0AI%E2%80%99m%20interested%20in%20booking%20a%20spot%20on%20the%20bicycle%20through%20your%20current%20live%20auction.%0A%0ACould%20you%20please%20share%20the%20process%20for%20securing%20a%20spot%2C%20including%20the%20payment%20procedure%2C%20available%20options%2C%20and%20any%20terms%20%26%20conditions%20I%20need%20to%20complete%3F%0A%0AI%E2%80%99m%20ready%20to%20proceed%20once%20I%20receive%20the%20details." onClick={() => setMenuOpen(false)} className="py-1">Live auction</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="py-1">How it works</a>
            <a href="#cycle" onClick={() => setMenuOpen(false)} className="py-1">The cycle</a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="py-1">FAQ</a>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
              <a
                href={`mailto:${emailContact}`}
                className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-gray-200 rounded-full text-gray-600"
              >
                ✉️ {emailContact}
              </a>
              <a
                href={generalGetSpotMailto}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center px-4 py-2.5 text-xs font-semibold rounded-full text-center"
                style={{ color: '#ffffff', backgroundColor: '#111827' }}
              >
                Get a spot
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. FULL-WIDTH HERO SECTION (CINEMATIC BACKGROUND PHOTOGRAPH) */}
      <section className="relative w-full h-[580px] sm:h-[600px] lg:h-[640px] flex items-center overflow-hidden">

        {/* Full-bleed background image */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          <img
            src={bikeImage}
            alt="Brand My Cycle Road Bike"
            className="w-full h-full object-cover object-[78%_center] sm:object-[82%_center] lg:object-[86%_center] xl:object-[88%_center]"
          />

          {/* Smooth, subtle white gradient on left side for crisp typography */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              background: `
                linear-gradient(90deg, 
                  rgba(255, 255, 255, 1) 0%, 
                  rgba(255, 255, 255, 0.97) 25%, 
                  rgba(255, 255, 255, 0.85) 38%, 
                  rgba(255, 255, 255, 0.4) 52%, 
                  rgba(255, 255, 255, 0.05) 65%, 
                  rgba(255, 255, 255, 0) 75%
                ),
                linear-gradient(180deg, 
                  rgba(255, 255, 255, 0.85) 0%, 
                  rgba(255, 255, 255, 0.2) 8%, 
                  rgba(255, 255, 255, 0) 18%
                )
              `
            }}
          />
        </div>

        {/* Hero Content positioned over the left side */}
        <div className="max-w-[1240px] mx-auto px-6 relative z-10 w-full h-full flex items-center">
          <div className="max-w-[480px]">

            {/* Live Indicator Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[13px] md:text-[13.5px] text-[#4b5563] font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#16a34a] shrink-0" />
              <span>31 people visiting this site now</span>
              <span className="text-[#9ca3af]">·</span>
              <span>67,892 total spots taken</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[52px] sm:text-[62px] md:text-[70px] lg:text-[76px] font-[800] tracking-[-0.045em] leading-[0.98] text-[#111827] mb-5">
              Your brand,<br />
              on my cycle.
            </h1>

            {/* Subheading */}
            <p className="text-[17px] md:text-[18px] leading-[1.5] text-[#4b5563] mb-7 font-normal">
              Put your logo on a cyclist&apos;s best companion.<br />
              High visibility. Real-world impact. Mail <span className="font-semibold text-[#111827] underline decoration-emerald-500/60 decoration-2 underline-offset-2">{emailContact}</span> to lock your spot.
            </p>

            {/* Funding Progress Box */}
            <div className="w-full max-w-[420px] space-y-2 mb-7">
              <div className="flex items-baseline justify-between text-[14px]">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[28px] md:text-[30px] font-[800] text-[#16a34a] tracking-tight leading-none">
                    ₹7,125
                  </span>
                  <span className="text-[14px] text-[#6b7280] font-medium">raised</span>
                </div>
                <div className="text-[13.5px] text-[#6b7280]">
                  goal passed · <span className="text-[#16a34a] font-bold">237%</span>
                </div>
              </div>

              {/* Green Progress Bar */}
              <div className="w-full h-[7px] bg-[#e5e7eb] rounded-full overflow-hidden">
                <div className="h-full bg-[#22c55e] rounded-full w-full" />
              </div>

              {/* Auction timer note */}
              <p className="text-[12.5px] md:text-[13px] text-[#6b7280] pt-0.5">
                Auction ends in 1d 14h 21m · mail <a href={`mailto:${emailContact}`} className="underline text-emerald-600 font-semibold">{emailContact}</a> to outbid
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-7 pt-1">
              <a
                href={generalGetSpotMailto}
                className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5"
                style={{ color: '#ffffff', backgroundColor: '#111827' }}
              >
                Get a spot
              </a>
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#111827] hover:text-[#16a34a] transition-colors"
              >
                <span>How it works</span>
                <span className="text-[17px] leading-none transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 3. TRUSTED BY BRANDS SECTION */}
      <section className="max-w-[1240px] mx-auto px-6 my-8 md:my-12">
        <div className="bg-[#f4f4f6] rounded-[22px] px-6 sm:px-10 py-7 md:py-8 text-center">
          <p className="text-[13.5px] md:text-[14px] text-[#52525b] font-medium mb-6">
            Trusted by brands that move with passion
          </p>

          {/* Logos Row */}
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 sm:gap-8 md:gap-10 text-[#1f2937]">
            {/* see.io */}
            <div className="flex items-center gap-2 font-bold text-[18px] tracking-tight">
              <div className="flex items-center gap-0.5">
                <span className="w-2.5 h-2.5 bg-[#0284c7] rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-[#0284c7] rounded-[2px]" />
              </div>
              <span>see.io</span>
            </div>

            {/* Postiz */}
            <div className="flex items-center gap-2 font-bold text-[17px] tracking-tight">
              <span className="flex items-center justify-center w-6 h-6 bg-[#6366f1] text-white text-[12px] font-black rounded-md">
                P
              </span>
              <span>Postiz</span>
            </div>

            {/* Draftline Fantasy */}
            <div className="flex items-center gap-2 font-semibold text-[15.5px]">
              <span className="flex items-center justify-center w-5 h-5 bg-[#10b981] text-white text-[11px] font-black rounded-xs">
                D
              </span>
              <span>Draftline Fantasy</span>
            </div>

            {/* SurfOffice */}
            <div className="inline-flex items-center px-3 py-1 bg-[#1e293b] text-white text-[13px] font-extrabold italic rounded-lg tracking-wider">
              SurfOffice
            </div>

            {/* PrivateAlps */}
            <div className="flex items-center gap-1.5 font-bold text-[15px]">
              <svg className="w-5 h-5 text-[#111827]" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12,4 4,18 20,18" opacity="0.9" />
                <polygon points="17,8 11,18 23,18" />
              </svg>
              <span>PrivateAlps</span>
            </div>

            {/* Moyai */}
            <div className="flex items-center gap-2 font-semibold text-[15px]">
              <svg className="w-5 h-5 text-[#374151]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 4v16M9 4h6a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9M15 14v6" strokeLinecap="round" />
              </svg>
              <span>Moyai</span>
            </div>

            {/* FELYN GO */}
            <div className="flex flex-col items-center leading-none font-black text-[13px] tracking-wider text-[#111827]">
              <span>FELYN</span>
              <span className="text-[10px] bg-[#111827] text-white px-1.5 py-0.5 rounded-xs mt-0.5">GO</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="max-w-[1240px] mx-auto px-6 py-14 md:py-20">
        <h2 className="text-[36px] sm:text-[44px] md:text-[48px] font-[800] tracking-[-0.035em] text-[#111827] text-center mb-14 md:mb-16">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Step 1 */}
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#111827] text-white text-[14px] font-bold shrink-0 mt-0.5">
              1
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-[#111827] mb-1.5">
                Pick your spot & size
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-[#52525b]">
                Ten zones in three sticker sizes, priced by size and visibility.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#111827] text-white text-[14px] font-bold shrink-0 mt-0.5">
              2
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-[#111827] mb-1.5">
                Email your bid
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-[#52525b]">
                Mail your bid directly to <a href={`mailto:${emailContact}`} className="font-semibold text-[#111827] underline">{emailContact}</a>. Top bid wins the spot.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#111827] text-white text-[14px] font-bold shrink-0 mt-0.5">
              3
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-[#111827] mb-1.5">
                Your sticker rides along
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-[#52525b]">
                We print your logo as a premium vinyl sticker and ride it everywhere we go.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE CYCLE SECTION */}
      <section id="cycle" className="bg-[#f8f8f9] py-20 md:py-28 border-y border-gray-100">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[12px] font-bold tracking-[0.14em] text-[#16a34a] uppercase">
                The Cycle
              </span>
              <h2 className="text-[44px] sm:text-[54px] md:text-[60px] font-[800] tracking-[-0.04em] leading-[1.02] text-[#111827]">
                Small sticker.<br />
                Big mileage.
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#52525b] max-w-[430px]">
                Every ride is a moving billboard for the brands that make it possible. No impressions bought. No feeds to fight. Just a logo, a road, and a story worth following.
              </p>
              <div className="pt-2 flex items-center gap-6">
                <a
                  href="mailto:support@capitovaventures.com?subject=Request%20to%20Book%20a%20Sponsorship%20Spot&body=Dear%20Brand%20My%20Cycle%20Team%2C%0A%0AI%E2%80%99m%20interested%20in%20booking%20a%20spot%20on%20the%20bicycle%20through%20your%20current%20live%20auction.%0A%0ACould%20you%20please%20share%20the%20process%20for%20securing%20a%20spot%2C%20including%20the%20payment%20procedure%2C%20available%20options%2C%20and%20any%20terms%20%26%20conditions%20I%20need%20to%20complete%3F%0A%0AI%E2%80%99m%20ready%20to%20proceed%20once%20I%20receive%20the%20details."
                  className="group inline-flex items-center gap-1.5 text-[15px] font-bold text-[#111827] hover:text-[#16a34a] transition-colors"
                >
                  <span>See the live auction</span>
                  <span className="text-[17px] leading-none transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a
                  href={`mailto:${emailContact}?subject=Brand%20My%20Cycle%20Inquiry`}
                  className="text-[14.5px] font-semibold text-emerald-600 hover:text-emerald-700 underline underline-offset-4"
                >
                  Email {emailContact}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[24px] overflow-hidden bg-white p-2 sm:p-4 shadow-sm border border-gray-200/60">
                <img
                  src={bikeImage}
                  alt="Sponsored road bicycle ready for its next ride"
                  className="w-full h-auto rounded-[18px] object-cover"
                />
                <span className="absolute bottom-6 left-8 text-[12px] font-mono font-medium text-gray-500 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-gray-200">
                  01 / 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LIVE AUCTION SECTION */}
      <section id="auction" className="max-w-[1240px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[12px] font-bold tracking-[0.14em] text-[#16a34a] uppercase mb-2 block">
              Live Auction · Ends Tomorrow
            </span>
            <h2 className="text-[40px] sm:text-[50px] font-[800] tracking-[-0.035em] leading-[1.05] text-[#111827]">
              Claim your corner<br />of the ride.
            </h2>
          </div>
          <p className="text-[15.5px] text-[#52525b] max-w-[340px] leading-relaxed">
            Choose a zone, send your bid to <a href={`mailto:${emailContact}`} className="font-semibold text-[#111827] underline">{emailContact}</a>, and put your brand where people actually look.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Bike Visual */}
          <div className="lg:col-span-7 relative bg-[#f8f8f9] rounded-[24px] p-4 sm:p-8 border border-gray-200/60 overflow-hidden">
            <div className="relative">
              <img
                src={bikeImage}
                alt="Road bike showing sponsor zones"
                className="w-full h-auto rounded-[14px]"
              />

              {/* Pin 1 */}
              <button
                onClick={() => setSelectedZone(1)}
                className={`absolute top-[32%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-lg transition-all duration-200 ${selectedZone === 1 ? 'bg-[#16a34a] scale-110 ring-4 ring-[#16a34a]/20' : 'bg-[#111827] hover:scale-105'
                  }`}
                aria-label="Select Top tube zone"
              >
                1
              </button>

              {/* Pin 2 */}
              <button
                onClick={() => setSelectedZone(2)}
                className={`absolute top-[52%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-lg transition-all duration-200 ${selectedZone === 2 ? 'bg-[#16a34a] scale-110 ring-4 ring-[#16a34a]/20' : 'bg-[#111827] hover:scale-105'
                  }`}
                aria-label="Select Down tube zone"
              >
                2
              </button>

              {/* Pin 3 */}
              <button
                onClick={() => setSelectedZone(3)}
                className={`absolute top-[48%] right-[18%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-lg transition-all duration-200 ${selectedZone === 3 ? 'bg-[#16a34a] scale-110 ring-4 ring-[#16a34a]/20' : 'bg-[#111827] hover:scale-105'
                  }`}
                aria-label="Select Fork zone"
              >
                3
              </button>
            </div>
          </div>

          {/* Zones List */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-gray-200 border-t border-b border-gray-200 mb-8">
              {zones.map((z) => (
                <button
                  key={z.id}
                  onClick={() => setSelectedZone(z.id)}
                  className={`w-full text-left py-5 px-3 flex items-center justify-between transition-colors ${selectedZone === z.id ? 'bg-gray-50/80 rounded-xl' : 'hover:bg-gray-50/50'
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[13px] font-mono text-gray-400 font-bold">
                      0{z.id}
                    </span>
                    <div>
                      <h4 className={`text-[16px] font-bold ${selectedZone === z.id ? 'text-[#16a34a]' : 'text-[#111827]'}`}>
                        {z.name}
                      </h4>
                      <p className="text-[13px] text-gray-500 mt-0.5">
                        {z.detail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[17px] font-bold text-[#111827]">
                      {z.price}
                    </span>
                    <span className={`text-[16px] leading-none ${selectedZone === z.id ? 'text-[#16a34a]' : 'text-gray-400'}`}>→</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              <a
                href={zoneBidMailto}
                className="w-full inline-flex items-center justify-center py-4 px-6 text-[15px] font-semibold rounded-full transition-all duration-200 shadow-sm hover:opacity-95 text-center"
                style={{ color: '#ffffff', backgroundColor: '#111827' }}
              >
                Bid on {activeZoneObj.name} · Mail to Get Spot
              </a>
              <p className="text-center text-[12.5px] text-gray-500">
                Direct mail routing to <span className="font-semibold text-gray-800">{emailContact}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE NUMBERS SECTION */}
      <section className="bg-[#f8f8f9] py-20 md:py-28 border-y border-gray-100">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[12px] font-bold tracking-[0.14em] text-[#16a34a] uppercase">
                The Numbers
              </span>
              <h2 className="text-[44px] sm:text-[54px] md:text-[60px] font-[800] tracking-[-0.04em] leading-[1.02] text-[#111827]">
                Good rides<br />
                pay forward.
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#52525b] max-w-[430px]">
                A portion of every winning bid keeps the next ride moving: maintenance, safety gear, and more miles on the map.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-[24px] p-8 sm:p-10 shadow-xs border border-gray-200/60 divide-y divide-gray-100 space-y-6">
                <div className="pt-0">
                  <span className="text-[13px] text-gray-500 font-medium block mb-1">Total raised</span>
                  <strong className="text-[32px] font-extrabold text-[#111827]">₹7,125</strong>
                </div>
                <div className="pt-6">
                  <span className="text-[13px] text-gray-500 font-medium block mb-1">Spots claimed</span>
                  <strong className="text-[32px] font-extrabold text-[#111827]">08 / 10</strong>
                </div>
                <div className="pt-6">
                  <span className="text-[13px] text-gray-500 font-medium block mb-1">Next destination</span>
                  <strong className="text-[32px] font-extrabold text-[#111827]">Western Ghats</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="max-w-[1240px] mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[12px] font-bold tracking-[0.14em] text-[#16a34a] uppercase">
              Good Questions
            </span>
            <h2 className="text-[40px] sm:text-[50px] font-[800] tracking-[-0.035em] leading-[1.05] text-[#111827]">
              Before you<br />
              take a spot.
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-gray-200 border-t border-b border-gray-200">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="py-6">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left font-bold text-[17px] text-[#111827] gap-4"
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <span className="text-[20px] text-gray-400 font-light shrink-0">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#52525b] max-w-[580px]">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA BANNER */}
      <section id="cta" className="max-w-[1240px] mx-auto px-6 mb-16">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b0f19] border border-gray-800/80 text-white shadow-2xl p-8 sm:p-12 lg:p-16">

          {/* Subtle background ambient radial glows */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#16a34a]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#0284c7]/10 blur-3xl" />

          {/* Subtle background watermark wheel icon */}
          <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 opacity-[0.03] scale-150">
            <WheelIcon className="w-[520px] h-[520px]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Heading & CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[11.5px] font-bold tracking-[0.14em] text-emerald-400 uppercase mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>The Road Is Open</span>
              </div>

              <h2 className="text-[42px] sm:text-[56px] md:text-[68px] font-[800] tracking-[-0.04em] leading-[1.0] text-white mb-5">
                Put your brand<br />
                in motion.
              </h2>

              <p className="text-[16px] sm:text-[17px] text-gray-300 leading-relaxed mb-6 max-w-[500px]">
                Join our sponsor fleet today. Email your logo and preferred placement to <a href={`mailto:${emailContact}`} className="font-semibold text-emerald-400 underline underline-offset-4">{emailContact}</a> to secure your spot.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href={generalGetSpotMailto}
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-[15px] font-bold rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  style={{ color: '#111827', backgroundColor: '#ffffff' }}
                >
                  <span>Mail to Get a Spot</span>
                  <span className="text-[17px] font-bold leading-none transition-transform group-hover:translate-x-1" style={{ color: '#111827' }}>→</span>
                </a>

                <a
                  href={`mailto:${emailContact}?subject=Custom%20Sponsorship%20Inquiry%20-%20Brand%20My%20Cycle`}
                  className="inline-flex items-center justify-center px-6 py-4 text-[14.5px] font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-200"
                >
                  {emailContact}
                </a>
              </div>

              {/* Micro Perks / Badges */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-gray-400 font-medium">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>UV & Weatherproof vinyl</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Photo packs from every route</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Season-long placement</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Preview Card */}
            <div className="lg:col-span-5 relative w-full">
              <div className="relative rounded-[22px] overflow-hidden bg-gradient-to-b from-white/10 to-white/5 border border-white/15 p-4 sm:p-5 backdrop-blur-md shadow-2xl">

                {/* Bike Image with subtle overlay */}
                <div className="relative rounded-[16px] overflow-hidden bg-[#0d121f]">
                  <img
                    src={bikeImage}
                    alt="Brand My Cycle Road Bike Preview"
                    className="w-full h-[220px] sm:h-[260px] object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent" />
                </div>

                {/* Floating Metrics inside Card */}
                <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-3 text-left">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                    <span className="text-[11px] font-mono text-gray-400 block uppercase tracking-wider">Current Round</span>
                    <span className="text-[16px] font-bold text-white mt-0.5 block">Stage 01 · Live</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                    <span className="text-[11px] font-mono text-gray-400 block uppercase tracking-wider">Remaining</span>
                    <span className="text-[16px] font-bold text-emerald-400 mt-0.5 block">2 of 10 spots</span>
                  </div>
                </div>

                {/* Live Pill Status */}
                <div className="absolute top-7 right-7 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111827]/85 border border-white/20 backdrop-blur-md text-[11.5px] font-semibold text-white shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Auction Live</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="max-w-[1240px] mx-auto px-6 py-10 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-gray-500">
        <div className="flex items-center gap-3">
          <WheelIcon className="w-6 h-6 text-[#111827]" />
          <span className="font-semibold text-[#111827]">Brand My Cycle</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Official Contact:</span>
          <a href={`mailto:${emailContact}`} className="font-semibold text-[#111827] hover:text-[#16a34a] underline">
            {emailContact}
          </a>
        </div>
        <span>© 2026 Brand My Cycle</span>
      </footer>

    </div>
  )
}

