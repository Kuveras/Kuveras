import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  MessageCircle,
  Sparkles,
  RefreshCw,
  Truck,
  Lock,
  MapPin,
  Globe,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Gem,
  CreditCard,
  CalendarDays,
  PackageCheck,
  BadgePercent,
  ChevronDown,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { KuverasLogo } from '../components/common/KuverasLogo';
import { SeoHead } from '../components/common/SeoHead';

/* ─────────────── Helpers ─────────────── */
const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const EXAMPLE_ORIGINAL_PRICE = 11710;
const EXAMPLE_SELLING_PRICE = 8197;
const RENTAL_RATE_PCT = 30;
const EXAMPLE_RENTAL_PRICE = Math.round(EXAMPLE_SELLING_PRICE * 0.30); // 2459

/* ─────────────── Section Card ─────────────── */
interface SectionCardProps {
  icon: React.ElementType;
  title: string;
  number: string;
  children: React.ReactNode;
  accent?: 'maroon' | 'gold' | 'emerald';
}

const accentMap = {
  maroon: {
    border: 'border-[#70432E]/30',
    iconBg: 'bg-[#70432E]/10',
    iconText: 'text-[#70432E]',
    numText: 'text-[#70432E]/15',
    tag: 'bg-[#70432E]/10 text-[#70432E]'
  },
  gold: {
    border: 'border-[#C6A15B]/40',
    iconBg: 'bg-[#C6A15B]/10',
    iconText: 'text-[#C6A15B]',
    numText: 'text-[#C6A15B]/20',
    tag: 'bg-[#C6A15B]/15 text-[#C6A15B]'
  },
  emerald: {
    border: 'border-[#70432E]/30',
    iconBg: 'bg-[#70432E]/10',
    iconText: 'text-[#70432E]',
    numText: 'text-[#70432E]/15',
    tag: 'bg-[#70432E]/10 text-[#70432E]'
  },
};

const SectionCard: React.FC<SectionCardProps> = ({ icon: Icon, title, number, children, accent = 'gold' }) => {
  const a = accentMap[accent];
  return (
    <div className={`relative bg-[#FAF6EF] border ${a.border} p-6 sm:p-8 shadow-xs overflow-hidden transition-all duration-300 hover:shadow-md`}>
      {/* watermark number */}
      <span className={`font-serif text-7xl sm:text-8xl font-bold ${a.numText} absolute -top-3 right-4 pointer-events-none select-none leading-none`}>
        {number}
      </span>
      <div className="relative">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 ${a.iconBg} border ${a.border} flex items-center justify-center ${a.iconText}`}>
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4A291C]">{title}</h3>
        </div>
        <div className="text-sm text-[#70432E] leading-relaxed font-sans space-y-3">{children}</div>
      </div>
    </div>
  );
};

/* ─────────────── Policy Bullet ─────────────── */
const Bullet: React.FC<{ children: React.ReactNode; icon?: React.ElementType; highlight?: boolean }> = ({
  children,
  icon: Icon = CheckCircle2,
  highlight = false,
}) => (
  <div className={`flex items-start gap-2.5 ${highlight ? 'bg-[#FAF6EF] border border-[#70432E]/20 p-3 text-[#4A291C]' : ''}`}>
    <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${highlight ? 'text-[#70432E]' : 'text-[#70432E]'}`} />
    <span className={highlight ? 'font-medium text-xs sm:text-sm' : 'text-xs sm:text-sm'}>{children}</span>
  </div>
);

/* ─────────────── Accordion Item ─────────────── */
const AccItem: React.FC<{ q: string; children: React.ReactNode }> = ({ q, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#C6A15B]/35 bg-[#FAF6EF]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
      >
        <span className="font-serif text-base font-semibold text-[#4A291C]">{q}</span>
        <ChevronDown className={`w-4 h-4 text-[#C6A15B] flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-[#70432E] leading-relaxed font-sans border-t border-[#C6A15B]/35 pt-3">
          {children}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════ */
export const RentInfoPage: React.FC = () => {
  const rentalLocations = ['Delhi', 'Dwarka', 'Gurgaon', 'Faridabad', 'Noida', 'Ghaziabad'];

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#4A291C] animate-fade-in">
      <SeoHead
        title="Jewellery Rental Guide & Pricing | 30% of Selling Price | Kuveras"
        description="Rent royal Kundan, Rajwadi, and Bridal jewellery sets at 30% of selling price with doorstep delivery across Delhi NCR & Pan-India and 100% refundable security deposit."
        canonicalPath="/rent-info"
      />

      {/* ══════════════════════════════════
          HERO BANNER - Sophisticated Deep Maroon & Gold
      ══════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A291C] via-[#70432E] to-[#4A291C] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(200,155,60,0.18)_0%,_transparent_70%)] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center relative z-10">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Link to="/" className="inline-block hover:opacity-90 transition-opacity" aria-label="Kuveras Home">
              <KuverasLogo className="w-[130px] sm:w-[160px] drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]" />
            </Link>
          </div>

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/30 border border-[#C6A15B]/50 text-[#C6A15B] text-[11px] font-bold uppercase tracking-[0.25em] mb-4 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C6A15B]" />
            Customer Rental Guide &amp; Transparent Policies
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white leading-tight mb-4">
            Rent Royal Indian Jewellery
            <br />
            <span className="italic font-normal text-[#C6A15B]">Doorstep Delivery · Delhi NCR &amp; Pan-India</span>
          </h1>

          <p className="text-sm sm:text-base text-[#FAF6EF] leading-relaxed max-w-2xl mx-auto mb-8">
            Adorn heirloom Kundan, Rajwadi &amp; Bridal suites at a fraction of purchase price. Seamless WhatsApp concierge, doorstep delivery, and 100% medical-grade UV-C sanitization on every set.
          </p>

          {/* Pricing Hero Badge */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#4A291C]/90 border border-[#C6A15B]/60 px-6 sm:px-8 py-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="bg-[#70432E] text-white text-xs font-bold uppercase tracking-widest px-3 py-1">
                {RENTAL_RATE_PCT}% OF SELLING PRICE
              </span>
              <div className="text-left">
                <p className="text-[#C6A15B] text-xs mb-0.5 font-medium">Rental Formula: 30% of Selling Price</p>
                <p className="text-white/80 text-[11px] mb-1 font-sans">
                  Sample Product:{' '}
                  <Link to="/product/meharika-tara-set" className="underline decoration-[#C6A15B]/60 hover:text-[#C6A15B] transition-colors">
                    Meharika Tara Set
                  </Link>
                </p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C6A15B]">
                    {formatINR(EXAMPLE_RENTAL_PRICE)}{' '}
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#C6A15B]/90">Rental Price</span>
                  </span>
                  <span className="text-white/60 text-xs font-sans">
                    MRP: <span className="line-through">{formatINR(EXAMPLE_ORIGINAL_PRICE)}</span>
                  </span>
                  <span className="text-white/90 text-xs font-sans font-medium">
                    Selling Price: {formatINR(EXAMPLE_SELLING_PRICE)}
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-[#C6A15B]/30" />
            <a
              href="https://wa.me/919910204680?text=Hi%20Kuveras!%20I%20want%20to%20inquire%20about%20jewellery%20rental."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#70432E] hover:bg-[#4A291C] border border-[#C6A15B]/50 text-white text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Rent on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          LOCATIONS & HIGHLIGHTS BAR
      ══════════════════════════════════ */}
      <div className="bg-[#FAF6EF] border-b border-[#70432E]/20 py-3 text-[#70432E]">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider">
          <span className="flex items-center gap-1.5 text-[#70432E] font-bold">
            <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />
            Free Doorstep Delivery:
          </span>
          {rentalLocations.map((city) => (
            <span key={city} className="flex items-center gap-1 text-[#4A291C]">
              <span className="w-1 h-1 rounded-full bg-[#C6A15B]" />
              {city}
            </span>
          ))}
          <span className="flex items-center gap-1 text-[#70432E] font-bold">
            <Globe className="w-3.5 h-3.5" />
            Pan-India Insured Dispatch
          </span>
        </div>
      </div>

      {/* ══════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════ */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">

        {/* ── Section Title ── */}
        <div className="text-center mb-10">
          <span className="text-[#C6A15B] text-xs font-bold uppercase tracking-[0.25em] mb-2 block">
            HOW JEWELLERY RENTAL WORKS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A291C]">
            Transparent Terms, Effortless Experience
          </h2>
          <div className="mt-3 mx-auto w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent" />
        </div>

        {/* 3 Steps Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[#FAF6EF] border border-[#70432E]/20 flex items-center justify-center mx-auto text-[#70432E] font-serif text-xl font-bold mb-4">
              1
            </div>
            <h4 className="font-serif text-lg font-bold text-[#4A291C] mb-2">Day 1: Doorstep Delivery</h4>
            <p className="text-xs text-[#70432E] leading-relaxed">
              Jewellery is delivered to your home in a sanitized tamper-evident velvet box 24–48 hours before your occasion.
            </p>
          </div>

          <div className="bg-[#FAF6EF] border border-[#C6A15B]/50 p-6 text-center shadow-sm relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C6A15B] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-0.5">
              YOUR SPECIAL DAY
            </div>
            <div className="w-12 h-12 rounded-full bg-[#FAF6EF] border border-[#C6A15B] flex items-center justify-center mx-auto text-[#C6A15B] font-serif text-xl font-bold mb-4">
              2
            </div>
            <h4 className="font-serif text-lg font-bold text-[#4A291C] mb-2">Day 2: Shine with Royalty</h4>
            <p className="text-xs text-[#70432E] leading-relaxed">
              Adorn the jewellery at your wedding, sangeet, or gala with complete confidence and regal grace.
            </p>
          </div>

          <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[#FAF6EF] border border-[#70432E]/20 flex items-center justify-center mx-auto text-[#70432E] font-serif text-xl font-bold mb-4">
              3
            </div>
            <h4 className="font-serif text-lg font-bold text-[#4A291C] mb-2">Day 3: Hassle-Free Pickup</h4>
            <p className="text-xs text-[#70432E] leading-relaxed">
              Our courier picks up the box from your doorstep. Security deposit is released within 24–48 hours upon inspection.
            </p>
          </div>
        </div>

        {/* ── 1. Booking Your Jewellery ── */}
        <SectionCard icon={Sparkles} title="Booking Your Jewellery & Selecting Dates" number="01" accent="gold">
          <Bullet>Browse our collection on the website and open any product page.</Bullet>
          <Bullet>Switch to <strong>"Rent (30%)"</strong>, pick your <strong>Rental Start Date &amp; Return Date</strong> directly on the product page, and add to bag — or tap <strong>"Rent Via WhatsApp"</strong> to book with our concierge.</Bullet>
          <Bullet>Our team confirms date availability, rental fee (30% of selling price), refundable security deposit (40% of selling price), and matching accessories.</Bullet>
          <Bullet>Booking is confirmed upon payment of the rental fee + refundable security deposit.</Bullet>
          <Bullet>Accepted payment modes: <strong>UPI (GPay, PhonePe, Paytm), NetBanking, Credit/Debit Cards</strong>.</Bullet>
          <Bullet highlight icon={AlertTriangle}>
            Bookings are reserved for your specific event date. Please book at least 3–5 days in advance for Pan-India deliveries.
          </Bullet>
        </SectionCard>

        {/* ── 2. Security Deposit & Verification ── */}
        <SectionCard icon={Lock} title="Security Deposit & Verification" number="02" accent="emerald">
          <Bullet>A <strong>100% refundable security deposit of 40% of the selling price</strong> (within our 30–50% collateral policy) is held during the rental period. For example, on a ₹8,197 set, the deposit is ₹3,279.</Bullet>
          <Bullet>Valid government photo ID (Aadhaar Card, PAN Card, or Passport) is verified prior to dispatch.</Bullet>
          <Bullet>The exact deposit amount is clearly displayed on every product page and at checkout before payment.</Bullet>
          <Bullet highlight icon={ShieldCheck}>
            Your security deposit is 100% refunded to your original payment method within 24–48 hours of return inspection.
          </Bullet>
        </SectionCard>

        {/* ── 3. Delivery, Pickup & Return Steps ── */}
        <SectionCard icon={Truck} title="Delivery Fees, Timelines & Return Steps" number="03" accent="gold">
          <Bullet><strong>Delhi NCR Doorstep Delivery &amp; Pickup:</strong> FREE Doorstep Delivery &amp; Pickup on Orders Above ₹3,000 (₹250 delivery fee for orders of ₹3,000 or below). Express delivery 24 hours before your event and scheduled pickup on Day 3.</Bullet>
          <Bullet><strong>Pan-India Insured Courier:</strong> FREE on orders above ₹3,000 (₹250 flat insured shipping for orders of ₹3,000 or below). Dispatched via Bluedart/Delhivery to arrive 24–48 hours before your event.</Bullet>
          <Bullet><strong>How to Return (3 Simple Steps):</strong> (1) Gently wipe the jewellery with the provided soft cloth, (2) place every piece back in the velvet box, and (3) seal with the provided tamper-evident tag and hand over to our courier on Day 3 by 11:00 AM.</Bullet>
        </SectionCard>

        {/* ── 4. Rental Duration, Extensions & Late Fees ── */}
        <SectionCard icon={CalendarDays} title="Rental Duration, Extensions & Late Fees" number="04" accent="gold">
          <Bullet>Our standard rental window is <strong>3 calendar days</strong>: Day 1 (Delivery), Day 2 (Occasion), Day 3 (Pickup by 11:00 AM).</Bullet>
          <Bullet><strong>Planned Extensions:</strong> Need extra days? Select additional days on the product page or notify us on WhatsApp at least 24 hours before Day 3 — billed at <strong>10% of the selling price per extra day</strong>.</Bullet>
          <Bullet highlight icon={Clock}>
            <strong>Late Return Fee:</strong> Unnotified late returns beyond Day 3 incur a late fee of <strong>15% of the selling price per extra day</strong>, deducted from the security deposit.
          </Bullet>
        </SectionCard>

        {/* ── 5. Damage & Care Policy ── */}
        <SectionCard icon={AlertTriangle} title="Damage & Care Rules" number="05" accent="maroon">
          <Bullet><strong>Normal Wear Covered:</strong> Minor surface wear from normal occasion use is completely covered at no extra charge.</Bullet>
          <Bullet><strong>Care Guidelines:</strong> Avoid direct contact with perfume, hairspray, water, or harsh chemicals, and always store in the provided velvet box.</Bullet>
          <Bullet><strong>Repairable Damage:</strong> Minor repairable issues (e.g., a loose clasp or fallen small stone) are billed only at actual nominal repair cost.</Bullet>
          <Bullet><strong>Major Damage or Missing Pieces:</strong> Irreparable damage or lost items/pieces are deducted from the security deposit up to the replacement value.</Bullet>
        </SectionCard>

        {/* ── 6. Hygiene & Sanitization ── */}
        <SectionCard icon={RefreshCw} title="100% Medical-Grade UV-C Sanitization" number="06" accent="maroon">
          <Bullet>Every jewellery set undergoes <strong>medical-grade UV-C sterilization and ultrasonic cleaning</strong> before dispatch.</Bullet>
          <Bullet>Jewellery is sealed in a tamper-evident velvet box ensuring 100% hygiene and pristine polish.</Bullet>
          <Bullet>Includes certificate of quality and soft microfiber storage pouch.</Bullet>
        </SectionCard>

        {/* ── 7. Pricing Formula & Calculation Table ── */}
        <SectionCard icon={BadgePercent} title="Rental Pricing & Calculation (30% Rule)" number="07" accent="gold">
          <div className="flex items-center gap-3 bg-[#70432E] text-white px-4 py-3 mb-5 shadow-xs">
            <BadgePercent className="w-5 h-5 text-[#C6A15B] shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C6A15B]">Rental Formula: 30% of Selling Price</p>
              <p className="text-[11px] text-white/90 mt-0.5 font-sans">
                Formula: <strong>Rental Price = Selling Price × 0.30</strong>. Preserves existing catalogue pricing rules.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-[#70432E] text-white">
                  <th className="text-left px-4 py-3 uppercase tracking-wider font-semibold">Particulars</th>
                  <th className="text-right px-4 py-3 uppercase tracking-wider font-semibold">Selling Price</th>
                  <th className="text-right px-4 py-3 uppercase tracking-wider font-semibold">Formula</th>
                  <th className="text-right px-4 py-3 uppercase tracking-wider font-semibold text-[#C6A15B]">Rental Fee (30%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/25">
                <tr className="bg-[#FAF6EF]">
                  <td className="px-4 py-3 font-medium text-[#4A291C]">
                    Jewellery Rental (3-Day Window)
                    <span className="block text-[11px] text-[#70432E] font-normal">
                      Sample Product: Meharika Tara Set (MRP {formatINR(EXAMPLE_ORIGINAL_PRICE)})
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-[#4A291C] font-semibold">{formatINR(EXAMPLE_SELLING_PRICE)}</td>
                  <td className="px-4 py-3 text-right text-[#70432E] font-bold">30% OF SELLING</td>
                  <td className="px-4 py-3 text-right font-bold text-[#70432E] text-base">{formatINR(EXAMPLE_RENTAL_PRICE)}</td>
                </tr>
                <tr className="bg-[#FAF6EF]">
                  <td className="px-4 py-3 font-medium text-[#4A291C]">FREE Doorstep Delivery &amp; Pickup on Orders Above ₹3,000</td>
                  <td className="px-4 py-3 text-right text-[#70432E]">—</td>
                  <td className="px-4 py-3 text-right text-[#70432E]">Orders &gt; ₹3,000 / ≤ ₹3,000</td>
                  <td className="px-4 py-3 text-right font-bold text-[#70432E]">FREE / ₹250</td>
                </tr>
                <tr className="bg-[#FAF6EF]">
                  <td className="px-4 py-3 font-medium text-[#4A291C]">Refundable Security Deposit (40% of Selling Price)</td>
                  <td className="px-4 py-3 text-right text-[#70432E]">{formatINR(EXAMPLE_SELLING_PRICE)}</td>
                  <td className="px-4 py-3 text-right text-[#70432E]">40% Collateral</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#4A291C]">{formatINR(Math.round(EXAMPLE_SELLING_PRICE * 0.4))} (100% Refundable)</td>
                </tr>
                <tr className="bg-[#FAF6EF]">
                  <td className="px-4 py-3 font-medium text-[#4A291C]">Pan-India Insured Courier (Orders &gt; ₹3,000 / ≤ ₹3,000)</td>
                  <td className="px-4 py-3 text-right text-[#70432E]">—</td>
                  <td className="px-4 py-3 text-right text-[#70432E]">Two-Way Insured</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#4A291C]">FREE / ₹250</td>
                </tr>
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* ── 6. Contact & Concierge ── */}
        <div className="bg-gradient-to-r from-[#FAF6EF] via-[#FAF6EF] to-[#FAF6EF] border-2 border-[#C6A15B]/50 p-8 sm:p-10 text-center space-y-4 shadow-sm">
          <span className="text-xs font-sans font-semibold uppercase tracking-[0.25em] text-[#70432E] block">
            NEED ASSISTANCE OR CUSTOM DATES?
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#4A291C] font-normal">
            Kuveras Luxury Rental Concierge
          </h3>
          <p className="text-xs sm:text-sm text-[#70432E] max-w-xl mx-auto leading-relaxed">
            Our jewellery stylists are available on WhatsApp 7 days a week (9:00 AM – 9:00 PM IST) to assist with bridal matching, deposit inquiries, and reservation scheduling.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/919910204680?text=Hi%20Kuveras!%20I%20want%20to%20inquire%20about%20jewellery%20rental."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#70432E] hover:bg-[#4A291C] border border-[#C6A15B]/50 text-white text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="tel:+918810461628"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#4A291C] hover:bg-[#70432E] text-white text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 88104 61628</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
