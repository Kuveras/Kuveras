import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATALOG_PATH = path.resolve(__dirname, '../data/products.json');

let cachedProducts = null;

export function loadCatalog() {
  if (cachedProducts) return cachedProducts;
  try {
    if (fs.existsSync(CATALOG_PATH)) {
      const raw = fs.readFileSync(CATALOG_PATH, 'utf8');
      cachedProducts = JSON.parse(raw);
      return cachedProducts;
    }
  } catch (err) {
    console.warn('[SEO] Failed to load catalog JSON:', err.message);
  }
  return [];
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function getSiteOrigin(req) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.get('host') || 'localhost:5000';
  return `${proto}://${host}`;
}

function getAllCategories(products) {
  const set = new Set();
  for (const p of products) {
    if (p.category) set.add(p.category);
    if (Array.isArray(p.categories)) {
      for (const c of p.categories) set.add(c);
    }
  }
  return Array.from(set);
}

export function renderRobotsTxt(origin) {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /cart',
    'Disallow: /checkout',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function renderSitemapXml(origin) {
  const products = loadCatalog();
  const categories = getAllCategories(products);
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    { loc: `${origin}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${origin}/shop`, changefreq: 'daily', priority: '0.9' },
    { loc: `${origin}/rent-info`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${origin}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${origin}/faqs`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${origin}/shipping-policy`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${origin}/returns-policy`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${origin}/rental-terms`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${origin}/privacy-policy`, changefreq: 'monthly', priority: '0.4' },
    { loc: `${origin}/terms`, changefreq: 'monthly', priority: '0.4' },
  ];

  for (const cat of categories) {
    urls.push({
      loc: `${origin}/shop?category=${encodeURIComponent(cat)}`,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  for (const p of products) {
    if (!p.slug) continue;
    urls.push({
      loc: `${origin}/product/${encodeURIComponent(p.slug)}`,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  const entries = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function renderSharedHeader(categories) {
  const catLinks = categories
    .map(
      (c) =>
        `<a href="/shop?category=${encodeURIComponent(c)}">${escapeHtml(c)}</a>`
    )
    .join(' | ');

  return `<header>
  <nav aria-label="Primary Navigation">
    <a href="/">Kuveras Home</a> |
    <a href="/shop">Shop All Jewellery</a> |
    <a href="/rent-info">Rent Jewellery</a> |
    <a href="/about">About Kuveras</a> |
    <a href="/faqs">FAQs</a>
  </nav>
  <nav aria-label="Jewellery Categories">${catLinks}</nav>
</header>`;
}

function renderSharedFooter() {
  return `<footer>
  <section aria-label="Contact Information">
    <h2>Contact Kuveras</h2>
    <p>Phone: <a href="tel:+918810461628">+91 88104 61628</a> | WhatsApp: <a href="https://wa.me/919910204680">+91 99102 04680</a> | Email: <a href="mailto:kuverasoverseas@gmail.com">kuverasoverseas@gmail.com</a></p>
    <p>Studio &amp; Dispatch: Delhi NCR, India (Pan-India Insured Delivery) | Instagram: <a href="https://www.instagram.com/kuverasjewellery">@kuverasjewellery</a></p>
  </section>
  <nav aria-label="Footer Policies">
    <a href="/about">Our Story</a> |
    <a href="/rent-info">Rent Information</a> |
    <a href="/faqs">FAQs</a> |
    <a href="/shipping-policy">Shipping Policy</a> |
    <a href="/returns-policy">Returns &amp; Refunds</a> |
    <a href="/rental-terms">Rental Terms</a> |
    <a href="/privacy-policy">Privacy Policy</a> |
    <a href="/terms">Terms &amp; Conditions</a>
  </nav>
</footer>`;
}

function renderProductCardHtml(p) {
  const img = Array.isArray(p.images) && p.images[0] ? p.images[0] : '/kuveras-logo.png';
  return `<article>
  <a href="/product/${encodeURIComponent(p.slug)}">
    <img src="${escapeHtml(img)}" alt="${escapeHtml(p.name)}" />
    <h2>${escapeHtml(p.name)}</h2>
  </a>
  <p>${escapeHtml(p.shortDescription || '')}</p>
  <p>Category: <a href="/shop?category=${encodeURIComponent(p.category)}">${escapeHtml(p.category)}</a></p>
  <p>MRP: ${escapeHtml(formatINR(p.price))} | Selling Price: ${escapeHtml(formatINR(p.salePrice))} | Rental Price (30%): ${escapeHtml(formatINR(p.rentalPrice))}</p>
</article>`;
}

function filterShopProducts(products, query) {
  const category = query.category || 'All';
  const occasion = query.occasion || 'All';
  const budget = query.budget || 'All';

  return products.filter((product) => {
    if (category !== 'All') {
      const hasMulti = Array.isArray(product.categories) && product.categories.includes(category);
      if (category === 'Choker') {
        const isChoker =
          product.category === 'Choker' ||
          hasMulti ||
          (product.subcategory && product.subcategory.toLowerCase().includes('choker')) ||
          product.name.toLowerCase().includes('choker');
        if (!isChoker) return false;
      } else if (product.category !== category && !hasMulti) {
        return false;
      }
    }
    if (occasion !== 'All' && product.occasion !== occasion) return false;
    if (budget !== 'All') {
      if (budget === 'under-3000' && product.salePrice > 3000) return false;
      if (budget === 'under-4500' && product.salePrice > 4500) return false;
      if (budget === 'under-5000' && product.salePrice > 5000) return false;
      if (budget === 'under-7000' && product.salePrice > 7000) return false;
      if (budget === '5000-10000' && (product.salePrice < 5000 || product.salePrice > 10000)) return false;
      if (budget === 'under-10000' && product.salePrice > 10000) return false;
      if (budget === 'above-10000' && product.salePrice < 10000) return false;
    }
    return true;
  });
}

export function renderSeoHtml(req, templateHtml) {
  const products = loadCatalog();
  const categories = getAllCategories(products);
  const origin = getSiteOrigin(req);
  const pathname = req.path || '/';

  let title = 'Kuveras | Premium Luxury Indian & Ethnic Jewellery Boutique';
  let description =
    'Discover Kuveras - Where heritage becomes eternal elegance. Buy or rent handcrafted Kundan, Rajwadi, Temple, Cubic Zirconia & Ethnic Bridal Jewellery Sets online.';
  let canonicalUrl = `${origin}${pathname === '/' ? '/' : pathname}`;
  let ogType = 'website';
  let ogImage = `${origin}/kuveras-logo.png`;
  let robots = 'index, follow';
  let jsonLd = null;
  let bodyHtml = '';

  const headerHtml = renderSharedHeader(categories);
  const footerHtml = renderSharedFooter();

  if (pathname.startsWith('/product/')) {
    const slug = decodeURIComponent(pathname.replace(/^\/product\//, '').replace(/\/+$/, ''));
    const product = products.find((p) => p.slug === slug);

    if (product) {
      title = product.seoTitle || `${product.name} | Kuveras Fine Jewellery`;
      description = product.metaDescription || product.shortDescription || product.description;
      canonicalUrl = `${origin}/product/${encodeURIComponent(product.slug)}`;
      ogType = 'product';
      const imgs = (product.images || []).map((img) =>
        img.startsWith('http') ? img : `${origin}${img.startsWith('/') ? img : `/${img}`}`
      );
      if (imgs[0]) ogImage = imgs[0];

      const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: imgs,
        description: product.description || product.shortDescription,
        sku: product.sku || product.id,
        category: product.category,
        brand: { '@type': 'Brand', name: 'Kuveras' },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          price: product.salePrice,
          availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
        },
      };
      if (product.reviewCount > 0) {
        productSchema.aggregateRating = {
          '@type': 'AggregateRating',
          ratingValue: Number(Number(product.rating).toFixed(1)),
          reviewCount: product.reviewCount,
        };
      }

      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/shop` },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.category,
            item: `${origin}/shop?category=${encodeURIComponent(product.category)}`,
          },
          { '@type': 'ListItem', position: 4, name: product.name, item: canonicalUrl },
        ],
      };
      jsonLd = [productSchema, breadcrumbSchema];

      const specsRows = Object.entries(product.specifications || {})
        .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
        .join('');
      const related = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
        .map(renderProductCardHtml)
        .join('\n');

      bodyHtml = `${headerHtml}
<main>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> &gt;
    <a href="/shop">Shop</a> &gt;
    <a href="/shop?category=${encodeURIComponent(product.category)}">${escapeHtml(product.category)}</a> &gt;
    <span>${escapeHtml(product.name)}</span>
  </nav>
  <h1>${escapeHtml(product.name)}</h1>
  <p>SKU: ${escapeHtml(product.sku || product.id)} | Category: ${escapeHtml(product.category)}</p>
  <img src="${escapeHtml(imgs[0] || '/kuveras-logo.png')}" alt="${escapeHtml(product.name)}" />
  <p>Selling Price: ${escapeHtml(formatINR(product.salePrice))} (MRP: ${escapeHtml(formatINR(product.price))}, ${escapeHtml(product.discount)}% OFF)</p>
  <p>Rental Price (30% of Selling Price): ${escapeHtml(formatINR(product.rentalPrice))} for 3 days | Refundable Security Deposit (40%): ${escapeHtml(formatINR(Math.round((product.salePrice || 0) * 0.4)))}</p>
  <p>Options: Buy Now or Rent (3-Day Window with Date Picker) | Availability: ${product.stock > 0 ? 'In Stock' : 'Out of Stock'} | Fit: Adjustable Dori / Band</p>
  <p>Delivery: Free Insured Shipping above ₹3,000 (Delhi NCR Express &amp; Pan-India Courier)</p>
  ${product.reviewCount > 0 ? `<p>Customer Rating: ${Number(product.rating).toFixed(1)} / 5 (${product.reviewCount} reviews)</p>` : ''}
  <p>${escapeHtml(product.description || product.shortDescription)}</p>
  <table><tbody>${specsRows}</tbody></table>
  <section><h2>Related Jewellery Sets</h2>${related}</section>
</main>${footerHtml}`;
    } else {
      robots = 'noindex, follow';
      title = 'Product Not Found | Kuveras Fine Jewellery';
      bodyHtml = `${headerHtml}<main><h1>Product Not Found</h1><p><a href="/shop">Browse all Kuveras jewellery</a></p></main>`;
    }
  } else if (pathname === '/shop') {
    const selectedCategory = typeof req.query.category === 'string' ? req.query.category : 'All';
    const filtered = filterShopProducts(products, req.query);
    title =
      selectedCategory !== 'All'
        ? `${selectedCategory} Jewellery | Buy & Rent | Kuveras`
        : 'Shop Fine Indian Jewellery | Buy & Rent | Kuveras';
    description =
      selectedCategory !== 'All'
        ? `Explore handcrafted ${selectedCategory} jewellery sets at Kuveras. Available to buy or rent at 30% of selling price with doorstep delivery.`
        : 'Explore Kuveras fine Indian jewellery collection. Shop or rent Kundan, Cubic Zirconia, Rajwadi, Temple, Choker, and Bridal jewellery sets online.';
    canonicalUrl =
      selectedCategory !== 'All'
        ? `${origin}/shop?category=${encodeURIComponent(selectedCategory)}`
        : `${origin}/shop`;

    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: filtered.length,
        itemListElement: filtered.slice(0, 24).map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${origin}/product/${encodeURIComponent(p.slug)}`,
          name: p.name,
        })),
      },
    };

    const itemsHtml = filtered.map(renderProductCardHtml).join('\n');
    bodyHtml = `${headerHtml}
<main>
  <h1>${escapeHtml(selectedCategory !== 'All' ? `${selectedCategory} Jewellery` : 'All Fine Jewellery')}</h1>
  <p>Showing ${filtered.length} handcrafted Indian jewellery sets available to buy or rent.</p>
  <section>${itemsHtml}</section>
</main>${footerHtml}`;
  } else if (pathname === '/rent-info') {
    title = 'Jewellery Rental Guide & Pricing | 30% of Selling Price | Kuveras';
    description =
      'Rent royal Kundan, Rajwadi, and Bridal jewellery sets at 30% of selling price with doorstep delivery across Delhi NCR & Pan-India and 100% refundable security deposit.';
    bodyHtml = `${headerHtml}
<main>
  <h1>Rent Royal Indian Jewellery — Doorstep Delivery</h1>
  <p>Rental Formula: 30% of Selling Price for a 3-day window (Day 1 Delivery, Day 2 Occasion, Day 3 Return Pickup by 11:00 AM).</p>
  <p>Refundable Security Deposit: 40% of Selling Price, 100% refunded within 24–48 hours of return inspection.</p>
  <p>Delivery Fee &amp; Timeline: Free doorstep delivery &amp; pickup in Delhi NCR; Pan-India insured courier is free above ₹3,000 (₹250 below ₹3,000), arriving 24–48 hours before your event.</p>
  <p>How to Book &amp; Return: Select your rental dates directly on any product page or book via WhatsApp (+91 99102 04680). Pack items back in the velvet box, seal with the tamper-evident tag, and hand over to our courier on Day 3.</p>
  <p>Extensions &amp; Late Fees: Planned extensions are 10% of selling price per extra day; unnotified late returns incur 15% per extra day. Minor wear is covered; major damage or missing pieces are deducted from the deposit.</p>
  <p>Sample Product: <a href="/product/meharika-tara-set">Meharika Tara Set</a> — Rental Price: ₹2,459 | MRP: ₹11,710 | Selling Price: ₹8,197 | Deposit: ₹3,279</p>
  <p><a href="/shop">Explore Jewellery Catalogue</a> | <a href="/rental-terms">Read Full Rental Terms</a></p>
</main>${footerHtml}`;
  } else if (pathname === '/about') {
    title = 'About Kuveras | Heritage & Craftsmanship';
    description =
      'Discover the story of Kuveras — handcrafted Kundan, Rajwadi, Temple, and Bridal jewellery celebrating Indian heritage and modern elegance.';
    bodyHtml = `${headerHtml}
<main>
  <h1>Where Every Jewel Carries a Legacy</h1>
  <p>Rooted in Indian heritage and elevated by contemporary finesse, Kuveras crafts Kundan, Rajwadi, Temple, and Cubic Zirconia bridal jewellery.</p>
  <p>Studio &amp; Concierge: Delhi NCR, India | Call: +91 88104 61628 | WhatsApp: +91 99102 04680 | Email: kuverasoverseas@gmail.com</p>
  <p><a href="/shop">Explore Collections</a></p>
</main>${footerHtml}`;
  } else if (pathname === '/faqs' || pathname === '/faq') {
    title = 'Frequently Asked Questions | Kuveras Fine Jewellery';
    description =
      'Answers to common questions about Kuveras jewellery rental, purchase, doorstep delivery, UV-C sanitization, and refundable security deposits.';
    canonicalUrl = `${origin}/faqs`;
    const seoFaqs = [
      { q: 'What materials are used in KUVERAS jewellery?', a: 'Handcrafted brass and copper alloys finished with 22K Gold Tone Polish, uncut Kundan/Polki stones, AAA cubic zirconia, freshwater pearls, and meenakari enameling.' },
      { q: 'Do you offer jewellery rental?', a: 'Yes, 3-day luxury rental at 30% of the selling price with doorstep delivery across Delhi NCR and Pan-India.' },
      { q: 'How does jewellery rental work?', a: 'Select rental dates on any product page or tap Rent Via WhatsApp. Delivered 1 day prior to your event and picked up the day after.' },
      { q: 'What is the security deposit and when is it refunded?', a: 'A 100% refundable security deposit of 40% of the selling price is refunded within 24–48 hours after return inspection.' },
      { q: 'How long does delivery take and what is the shipping fee?', a: 'Free Express Doorstep Delivery in Delhi NCR. Pan-India orders above ₹3,000 qualify for free insured shipping (₹250 below ₹3,000); dispatched in 24–48 hours.' },
      { q: 'Do you offer returns or exchanges for purchased jewellery?', a: 'Yes, contact our concierge within 48 hours of delivery with an unboxing photo/video for replacement, exchange, or refund.' },
      { q: 'What happens if a rental return is delayed (late fees)?', a: 'Planned extensions are 10% of selling price per extra day; unnotified late returns incur 15% per extra day deducted from the deposit.' },
      { q: 'What if rented jewellery gets damaged or a piece is missing?', a: 'Normal wear is covered. Minor repairable damage is billed at actual cost; major damage or lost pieces are deducted from the security deposit.' },
      { q: 'What payment methods do you accept?', a: 'UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, NetBanking, and COD for eligible purchase orders.' },
      { q: 'How do I choose the right size for chokers and rings?', a: 'Rings have concealed adjustable bands; chokers, necklaces, and rani haars include handwoven adjustable gold dori drawstrings.' },
      { q: 'How can I contact the KUVERAS concierge?', a: 'WhatsApp +91 99102 04680, Call +91 88104 61628, or Email kuverasoverseas@gmail.com (9 AM – 9 PM IST, 7 days).' },
    ];
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: seoFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    };
    const faqListHtml = seoFaqs
      .map((f) => `<article><h2>${escapeHtml(f.q)}</h2><p>${escapeHtml(f.a)}</p></article>`)
      .join('\n');
    bodyHtml = `${headerHtml}
<main>
  <h1>Frequently Asked Questions</h1>
  <p>Everything you need to know about buying, renting, doorstep delivery, and jewellery care at Kuveras.</p>
  <section>${faqListHtml}</section>
  <p><a href="/rent-info">View Rental Guide</a> | <a href="/shop">Shop Jewellery</a></p>
</main>${footerHtml}`;
  } else if (
    pathname === '/shipping-policy' ||
    pathname === '/returns-policy' ||
    pathname === '/rental-terms' ||
    pathname === '/privacy-policy' ||
    pathname === '/terms'
  ) {
    const policyMap = {
      '/shipping-policy': {
        t: 'Shipping & Delivery Policy | Kuveras Fine Jewellery',
        h: 'Shipping & Delivery Policy',
        d: 'Free insured shipping above ₹3,000 (₹250 below ₹3,000), free Delhi NCR rental delivery, and 24–48 hour dispatch.',
      },
      '/returns-policy': {
        t: 'Returns & Refunds Policy | Kuveras Fine Jewellery',
        h: 'Returns, Exchanges & Refund Policy',
        d: '48-hour return/exchange window for damaged or incorrect purchases and 24–48 hour rental deposit refunds.',
      },
      '/rental-terms': {
        t: 'Rental Terms & Conditions | Kuveras Fine Jewellery',
        h: 'Rental Terms & Conditions',
        d: '3-day rental window at 30% of selling price, 40% refundable deposit, 10%/15% extra-day rates, and care guidelines.',
      },
      '/privacy-policy': {
        t: 'Privacy Policy | Kuveras Fine Jewellery',
        h: 'Privacy Policy',
        d: 'How Kuveras collects, uses, and protects your contact, shipping, and payment data.',
      },
      '/terms': {
        t: 'Terms & Conditions | Kuveras Fine Jewellery',
        h: 'Terms & Conditions',
        d: 'General terms of service for using kuverasshop.com, pricing in INR, and governing law in New Delhi, India.',
      },
    };
    const pm = policyMap[pathname];
    title = pm.t;
    description = pm.d;
    bodyHtml = `${headerHtml}
<main>
  <h1>${escapeHtml(pm.h)}</h1>
  <p>${escapeHtml(pm.d)}</p>
  <p>Contact: +91 88104 61628 | WhatsApp: +91 99102 04680 | kuverasoverseas@gmail.com | Delhi NCR, India</p>
</main>${footerHtml}`;
  } else if (pathname === '/cart' || pathname === '/checkout' || pathname === '/wishlist') {
    robots = 'noindex, nofollow';
    title = 'Kuveras | Luxury Indian & Ethnic Jewellery';
    bodyHtml = `${headerHtml}<main><h1>Kuveras Fine Jewellery</h1></main>${footerHtml}`;
  } else {
    // HomePage (/)
    jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'JewelryStore',
        name: 'Kuveras',
        description:
          'Handcrafted Kundan, Rajwadi, Temple, Cubic Zirconia & Bridal Jewellery Sets to buy or rent across Delhi NCR & Pan-India.',
        url: origin,
        logo: `${origin}/kuveras-logo.png`,
        telephone: '+91-88104-61628',
        priceRange: '₹₹',
        areaServed: 'IN',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Kuveras',
        url: origin,
      },
    ];

    const featured = products.filter((p) => p.featured || p.bestseller).slice(0, 16);
    const itemsHtml = featured.map(renderProductCardHtml).join('\n');
    bodyHtml = `${headerHtml}
<main>
  <h1>Kuveras — Heritage Indian &amp; Bridal Jewellery</h1>
  <p>Buy or rent handcrafted Kundan, Rajwadi, Temple, and Cubic Zirconia jewellery sets with doorstep delivery.</p>
  <section>
    <h2>Featured Jewellery Sets</h2>
    ${itemsHtml}
  </section>
</main>${footerHtml}`;
  }

  const headTags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="Kuveras" />`,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    jsonLd
      ? `<script id="kuveras-structured-data" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  let html = templateHtml;
  // Strip static title/description/robots/og tags we are replacing
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  html = html.replace(/<meta\s+name="description"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="robots"[^>]*>/gi, '');
  html = html.replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, '');
  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

  return html;
}
