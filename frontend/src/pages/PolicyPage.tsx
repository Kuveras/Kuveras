import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, FileText, Lock, ArrowLeft, MessageCircle, Phone, Mail } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';

export type PolicyType = 'shipping' | 'returns' | 'rental-terms' | 'privacy' | 'terms';

interface PolicySection {
  heading: string;
  body: string[];
}

interface PolicyConfig {
  title: string;
  seoTitle: string;
  description: string;
  canonicalPath: string;
  eyebrow: string;
  icon: React.ElementType;
  lastUpdated: string;
  intro: string;
  sections: PolicySection[];
}

const POLICY_CONTENT: Record<PolicyType, PolicyConfig> = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    seoTitle: 'Shipping & Delivery Policy | Kuveras Fine Jewellery',
    description:
      'Learn about Kuveras free insured shipping above ₹3,000, Delhi NCR express doorstep delivery, dispatch timelines, and order tracking.',
    canonicalPath: '/shipping-policy',
    eyebrow: 'Delivery & Dispatch',
    icon: Truck,
    lastUpdated: 'December 2026',
    intro:
      'Kuveras ensures safe, insured, and timely delivery of your handcrafted jewellery across Delhi NCR and Pan-India.',
    sections: [
      {
        heading: '1. Shipping Charges',
        body: [
          'Orders of ₹3,000 or more qualify for FREE Insured Express Shipping across India.',
          'Orders below ₹3,000 carry a flat insured shipping fee of ₹250.',
          'Rental deliveries within Delhi NCR (Delhi, Dwarka, Gurgaon, Noida, Faridabad, Ghaziabad) include free doorstep delivery and pickup.',
        ],
      },
      {
        heading: '2. Dispatch & Delivery Timelines',
        body: [
          'Purchase orders are dispatched within 24–48 business hours via trusted insured courier partners (Bluedart / Delhivery).',
          'Delhi NCR deliveries typically arrive within 1–2 business days. Metro cities receive delivery in 2–4 business days, and rest of India in 4–6 business days.',
          'Rental bookings are scheduled to arrive 24–48 hours prior to your event date.',
        ],
      },
      {
        heading: '3. Order Tracking & Tamper-Evident Packaging',
        body: [
          'Every order ships in a cushioned, tamper-evident velvet box. Live tracking details are shared via SMS and WhatsApp upon dispatch.',
          'If you notice any external tampering at the time of delivery, please refuse the parcel and contact our concierge immediately at +91 99102 04680.',
        ],
      },
    ],
  },
  returns: {
    title: 'Returns, Exchanges & Refund Policy',
    seoTitle: 'Returns & Refunds Policy | Kuveras Fine Jewellery',
    description:
      'Transparent 48-hour return and exchange policy for purchased jewellery, plus 24–48 hour security deposit refund timelines for rentals.',
    canonicalPath: '/returns-policy',
    eyebrow: 'Customer Protection',
    icon: RefreshCw,
    lastUpdated: 'December 2026',
    intro:
      'We inspect every piece before dispatch. If something is not right with your purchase, our concierge will make it right quickly.',
    sections: [
      {
        heading: '1. Purchase Returns & Exchanges (48-Hour Window)',
        body: [
          'If a purchased item arrives damaged, defective, or incorrect, please notify us within 48 hours of delivery with your order ID and an unboxing video/photo via WhatsApp (+91 99102 04680) or email (kuverasoverseas@gmail.com).',
          'Once verified, we arrange a free reverse pickup and offer your choice of an immediate replacement, store credit, or full refund to your original payment method.',
          'For hygiene reasons, items that have been worn, altered, or returned without original tags and velvet packaging are not eligible for return.',
        ],
      },
      {
        heading: '2. Order Cancellations',
        body: [
          'Purchase orders may be cancelled for a full refund before dispatch by contacting our concierge.',
          'Rental bookings cancelled at least 72 hours before the scheduled dispatch date receive a full refund of the rental fee and security deposit.',
        ],
      },
      {
        heading: '3. Refund Processing Timelines',
        body: [
          'Approved purchase refunds are initiated within 2–3 business days of receiving the returned item and reflect in your UPI/bank/card account within 5–7 business days.',
          'Rental security deposits (40% of selling price) are 100% refunded within 24–48 hours after return pickup and quality inspection.',
        ],
      },
    ],
  },
  'rental-terms': {
    title: 'Rental Terms & Conditions',
    seoTitle: 'Rental Terms & Conditions | Kuveras Fine Jewellery',
    description:
      'Official Kuveras jewellery rental terms covering the 3-day window, 30% rental fee, 40% refundable deposit, late fees, and care guidelines.',
    canonicalPath: '/rental-terms',
    eyebrow: 'Rental Agreement',
    icon: ShieldCheck,
    lastUpdated: 'December 2026',
    intro:
      'By booking a Kuveras jewellery rental, you agree to the following transparent rental terms designed to keep every heirloom pristine for every patron.',
    sections: [
      {
        heading: '1. Rental Fee & Standard 3-Day Window',
        body: [
          'Rental fee is 30% of the product selling price for a standard 3-calendar-day window: Day 1 (Delivery), Day 2 (Occasion), and Day 3 (Return Pickup by 11:00 AM).',
          'Each set is sanitized using medical-grade UV-C sterilization and ultrasonic cleaning before dispatch.',
        ],
      },
      {
        heading: '2. Refundable Security Deposit & ID Verification',
        body: [
          'A refundable security deposit equal to 40% of the selling price is collected at booking alongside government photo ID verification (Aadhaar, PAN, or Passport).',
          'The deposit is 100% refunded to your original payment method within 24–48 hours of return inspection.',
        ],
      },
      {
        heading: '3. Extensions & Late Return Fees',
        body: [
          'Planned extensions requested at least 24 hours before Day 3 are billed at 10% of the selling price per additional day.',
          'Unnotified late returns incur a late fee of 15% of the selling price per extra day, deducted from the security deposit.',
        ],
      },
      {
        heading: '4. Care, Damage & Missing Pieces',
        body: [
          'Normal wear and tear is covered. Please avoid contact with perfumes, hairsprays, and water.',
          'Minor repairable damage is billed at actual nominal repair cost. Major irreparable damage or missing pieces are deducted from the security deposit up to the product replacement value.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy | Kuveras Fine Jewellery',
    description:
      'How Kuveras collects, uses, and protects your personal contact, delivery, and payment information.',
    canonicalPath: '/privacy-policy',
    eyebrow: 'Data & Privacy',
    icon: Lock,
    lastUpdated: 'December 2026',
    intro:
      'Kuveras respects your privacy and is committed to protecting the personal information you share when browsing, buying, or renting with us.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: [
          'We collect your name, phone number, email address, and shipping address to process purchases, rental bookings, and delivery updates.',
          'For rental orders, a government photo ID is verified solely for rental security and is never shared with third-party marketers.',
        ],
      },
      {
        heading: '2. Payment Security',
        body: [
          'Online payments (UPI, Cards, NetBanking) are processed over encrypted, PCI-DSS compliant payment gateways. Kuveras never stores your raw card numbers or UPI PINs.',
        ],
      },
      {
        heading: '3. How We Use Your Information',
        body: [
          'Your information is used strictly for order fulfilment, courier coordination, security deposit refunds, and customer support.',
          'You may request deletion or correction of your contact details anytime by emailing kuverasoverseas@gmail.com.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    seoTitle: 'Terms & Conditions | Kuveras Fine Jewellery',
    description:
      'General terms of service for using kuverasshop.com, placing purchase or rental orders, pricing, and intellectual property.',
    canonicalPath: '/terms',
    eyebrow: 'Legal & Service Terms',
    icon: FileText,
    lastUpdated: 'December 2026',
    intro:
      'Welcome to Kuveras (kuverasshop.com). By accessing our website or placing an order, you agree to be bound by the terms below.',
    sections: [
      {
        heading: '1. Products & Craftsmanship',
        body: [
          'Kuveras specializes in handcrafted artificial & fashion jewellery (brass and copper alloys with 22K gold-tone polish, Kundan, Polki, Cubic Zirconia, and Temple artistry).',
          'Because pieces are handcrafted, slight natural variations in stone cut, polish, or finish are normal and reflect artisanal workmanship.',
        ],
      },
      {
        heading: '2. Pricing & Availability',
        body: [
          'All prices are listed in Indian Rupees (INR) inclusive of applicable taxes unless stated otherwise. Rental prices are 30% of the selling price for 3 days.',
          'We reserve the right to update prices, offers, or stock availability without prior notice.',
        ],
      },
      {
        heading: '3. Governing Law & Contact',
        body: [
          'These terms are governed by the laws of India, with jurisdiction in New Delhi / Delhi NCR.',
          'For any questions, reach us at kuverasoverseas@gmail.com or +91 88104 61628.',
        ],
      },
    ],
  },
};

export const PolicyPage: React.FC<{ type: PolicyType }> = ({ type }) => {
  const policy = POLICY_CONTENT[type];
  const Icon = policy.icon;

  return (
    <div className="py-14 sm:py-20 bg-[#FAF6EF] min-h-screen animate-fade-in">
      <SeoHead
        title={policy.seoTitle}
        description={policy.description}
        canonicalPath={policy.canonicalPath}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#70432E] hover:text-[#C6A15B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>

        <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-7 sm:p-12 shadow-xs space-y-8">
          <div className="space-y-3 border-b border-[#C6A15B]/35 pb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FAF6EF] border border-[#70432E]/20 text-[#70432E] text-[11px] font-sans font-semibold uppercase tracking-[0.22em] rounded-full">
              <Icon className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>{policy.eyebrow}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#4A291C] font-normal">
              {policy.title}
            </h1>
            <p className="text-xs text-[#70432E] uppercase tracking-wider">
              Last Updated: {policy.lastUpdated} · Kuveras Fine Jewellery (Delhi NCR, India)
            </p>
            <p className="text-sm sm:text-base text-[#4A291C] leading-relaxed pt-1">
              {policy.intro}
            </p>
          </div>

          <div className="space-y-7">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-serif text-xl sm:text-2xl text-[#4A291C] font-semibold">
                  {section.heading}
                </h2>
                <div className="space-y-2">
                  {section.body.map((para, idx) => (
                    <p key={idx} className="text-sm sm:text-base text-[#70432E] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="bg-[#FAF6EF] border border-[#C6A15B]/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg text-[#4A291C] font-semibold">
                Questions about this policy?
              </h3>
              <p className="text-xs sm:text-sm text-[#70432E] mt-1">
                Our concierge is available 7 days a week (9 AM – 9 PM IST).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/919910204680"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#70432E] hover:bg-[#4A291C] border border-[#C6A15B]/50 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href="tel:+918810461628"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#4A291C] hover:bg-[#70432E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call
              </a>
              <a
                href="mailto:kuverasoverseas@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C6A15B] text-[#4A291C] hover:bg-[#C6A15B]/10 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
