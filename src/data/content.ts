// ---------------------------------------------------------------------------
// SITE CONTENT — single source of truth for all copy and image slots.
// ---------------------------------------------------------------------------

export const company = {
  name: 'Shree Nathji Wirecab Pvt. Ltd.',
  legalLine: 'SHREENATHJI WIRE TECH',
  cin: 'CIN – U27320GJ2025PTC164765',
  address:
    'Plot No. G-103, GIDC Metoda, 2nd Gate Metoda, T. Lodhika, Rajkot - 360021, Gujarat, India',
  email: 'info@nathjiwirecab.com',
  phone: '+91 97261 33055',
  phoneHref: 'tel:+919726133055',
  logo: {
    src: '/images/adilade_brand_logo.png',
    alt: 'Adilade Submersible Winding Wire - Shreenathji Wire Tech logo',
  },
  logoLight: {
    src: '/images/adilade_brand_logo.png',
    alt: 'Adilade Submersible Winding Wire - Shreenathji Wire Tech logo',
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Quality', href: '#features' },
  { label: 'Products', href: '#products' },
  { label: 'Career', href: '#career' },
  { label: 'Blog', href: '#blog' },
]

export const hero = {
  slides: [
    {
      eyebrow: 'Shree Nathji Wirecab',
      title: 'For Top Quality Submersible Winding Wires',
      text: 'Precision-built winding wires engineered for submersible motors that run longer and cooler.',
      cta: { label: 'Get Quotation', href: '#estimate' },
      image: {
        src: '/images/hero_farmer.jpg',
        alt: 'Submersible winding wire agricultural motor application',
      },
    },
  ],
}

export const about = {
  eyebrow: 'ABOUT US',
  title: 'Complete Winding Wire Solutions for Submersible Motors',
  badge: {
    value: '25+',
    label: 'Years Of Experience',
    text: 'Trusted manufacturer of premium submersible winding copper wires backed by decades of hands-on industry expertise.',
  },
  paragraphs: [
    'Shreenathji Wire Tech manufactures premium Adilade submersible winding wires that pair high-conductivity copper with tough, water-resistant insulation.',
    'From our state-of-the-art facility at GIDC Metoda, Rajkot, Gujarat, every spool undergoes multi-stage dielectric and conductivity testing.',
  ],
  boxes: [
    {
      title: 'Delivering Quality Products',
      text: 'Every batch is tested for conductivity, insulation strength and dimensional accuracy before dispatch.',
    },
    {
      title: '24/7 Support',
      text: 'Our technical team is available round the clock to help you pick the right wire for the job.',
    },
  ],
  cta: { label: 'Contact Us', href: '#contact' },
  images: [
    {
      src: '/images/manufacturer_panel.jpg',
      alt: 'Shreenathji Wire Tech GIDC Metoda Rajkot manufacturer specification panel',
    },
    {
      src: '/images/wire_coil_detail.jpg',
      alt: 'Adilade submersible winding wire for pump motors coil detail',
    },
  ],
}

export const manufacturing = {
  eyebrow: 'MANUFACTURING EXCELLENCE',
  title: 'State-of-the-Art Production Facility at GIDC Metoda',
  subtitle: 'Observe our high-speed automated wire winding lines and multi-stage quality control in action.',
  video: {
    src: '/images/product_video.mp4',
    alt: 'Shreenathji Wire Tech submersible wire manufacturing process video',
    caption: 'Live High-Speed Winding Plant Floor',
  },
  facilities: [
    {
      title: 'Automated Multi-Spool Winding Line',
      subtitle: 'Precision Tension Control',
      text: 'High-speed automated machinery ensuring uniform wire tension and zero elongation stress across every spool.',
      image: {
        src: '/images/new_wire_asset_1.jpg',
        alt: 'Submersible wire manufacturing plant floor with multi-spool winding lines',
      },
    },
    {
      title: 'Precision Machinery & Quality Floor',
      subtitle: 'In-House Wire Drawing',
      text: 'Heavy-duty winding frames configured for electrolytic copper wire drawing and continuous poly-insulation wrapping.',
      image: {
        src: '/images/new_wire_asset_2.jpg',
        alt: 'Submersible wire precision winding machinery and equipment line',
      },
    },
  ],
  stats: [
    { label: 'Annual Capacity', value: '5,000+ MT' },
    { label: 'Dielectric Testing', value: '100% Spark Tested' },
    { label: 'Spool Precision', value: '±0.002 mm Tolerance' },
    { label: 'Plant Facility', value: 'GIDC Metoda, Rajkot' },
  ],
}

export const products = {
  eyebrow: 'OUR PRODUCTS',
  title: 'Complete Winding Wire Solutions for Submersible Motors',
  collage: {
    src: '/images/packaging_full.jpg',
    alt: 'Adilade Submersible Winding Wire packaging box and spools range',
  },
  items: [
    {
      name: 'Adilade Poly-Wrapped Submersible Winding Wire',
      text: 'Multi-layer polyester and polypropylene film wrapped electrolytic copper wire designed for continuous submersion duty.',
    },
    {
      name: 'PVC Insulated Submersible Motor Wire',
      text: 'High dielectric strength soft-annealed copper with premium PVC compound insulation for easy winding and thermal resistance.',
    },
    {
      name: 'Submersible Pump Motor Stator Winding Coils',
      text: 'Precision gauge drawn copper winding wire custom-spooled for agricultural and industrial pump motors.',
    },
  ],
  cta: { label: 'Our Products', href: '#products' },
}

export const commitment = {
  eyebrow: 'Our Commitment',
  title: 'Commitment Goes Beyond Expectation',
  intro:
    'Year after year, clients keep coming back — proof of a focus on quality and service that never slips.',
  cards: [
    {
      icon: 'shield',
      title: 'Assured Quality',
      text: 'Multi-stage testing on conductivity, insulation and elongation.',
    },
    {
      icon: 'bolt',
      title: 'High Performance',
      text: 'Wires that run cooler and last longer inside submersible motors.',
    },
    {
      icon: 'truck',
      title: 'On-Time Delivery',
      text: 'Dependable dispatch schedules across India from our Metoda, Rajkot facility.',
    },
    {
      icon: 'headset',
      title: 'Dedicated Support',
      text: 'Technical guidance before and after every order.',
    },
  ],
}

export const features = {
  eyebrow: 'OUR FEATURES',
  title: 'Features that define our quality and reliability',
  image: {
    src: '/images/brand_logo_box.jpg',
    alt: 'Adilade Submersible Winding Wire official branded box',
  },
  points: [
    'Electrolytic-grade high-conductivity copper, in-house wire drawing',
    'Tough water-resistant insulation for continuous submersion in deep wells',
    'Batch-wise conductivity, elongation, and high-voltage spark testing',
    'Consistent diameter tolerance on every spool with branded protective packaging',
  ],
}

export const goals = {
  eyebrow: 'OUR GOALS',
  title: 'Our goals to deliver top-notch winding wire solutions',
  intro:
    'Our mission is to lead in high-quality, durable and eco-friendly winding wires while keeping customers at the centre of every decision.',
  cards: [
    {
      title: 'Commitment To Innovation',
      text: 'Continuous investment in machinery and materials that raise the bar.',
      image: {
        src: '/images/wire_coil_detail.jpg',
        alt: 'Adilade submersible motor winding wire coil detail',
      },
    },
    {
      title: 'Customer-Centric Focus',
      text: 'Products and support shaped around what rewinders and motor manufacturers actually need.',
      image: {
        src: '/images/wire_coils.jpg',
        alt: 'Submersible wire spools and coils',
      },
    },
    {
      title: 'Sustainable Manufacturing',
      text: 'Cleaner processes and recyclable materials wherever possible.',
      image: {
        src: '/images/packaging_full.jpg',
        alt: 'Adilade branded eco-friendly packaging box',
      },
    },
    {
      title: 'Call Us 24/7',
      text: 'A real person on the line whenever you need help with wire specifications.',
      image: {
        src: '/images/brand_logo_box.jpg',
        alt: 'Shreenathji Wire Tech customer support',
      },
      // cta: { label: 'Know More', href: '#contact' },
    },
  ],
}

export const estimate = {
  eyebrow: 'GET AN ESTIMATE',
  title: 'Hassle-free winding wire estimates just a click away',
  text: 'Tell us the wire size, insulation type and quantity you need and our technical sales team will send a detailed itemised quotation.',
  bullets: [
    'Direct factory quotation within 24 hours',
    'Transparent itemised pricing based on current copper rates',
    'Technical guidance on wire gauge selection included',
  ],
  cta: { label: 'Get Quotation', href: '#contact' },
  image: {
    src: '/images/brand_logo_box.jpg',
    alt: 'Adilade Submersible Winding Wire branded quotation box',
  },
}

export const blog = {
  eyebrow: 'LATEST BLOG',
  title: 'Discover our latest insights and expert advice',
  posts: [
    {
      title: 'How to Choose the Best Submersible Winding Wires for Agricultural Motors',
      excerpt: 'What to look for in insulation dielectric strength, copper conductivity and sizing before you buy.',
      href: '#blog',
      image: {
        src: '/images/wire_coil_detail.jpg',
        alt: 'Agricultural submersible pump winding wire installation',
      },
    },
    {
      title: 'Submersible Winding Wire Manufacturer in Rajkot (GIDC Metoda)',
      excerpt: 'Why Rajkot has become the manufacturing hub for premium submersible motor components.',
      href: '#blog',
      image: {
        src: '/images/manufacturer_panel.jpg',
        alt: 'Shreenathji Wire Tech manufacturing facility in Metoda Rajkot',
      },
    },
    {
      title: 'Adilade – Premium Submersible Winding Wires by Shreenathji Wire Tech',
      excerpt: 'A deep dive into the Adilade product range and what sets its poly insulation apart.',
      href: '#blog',
      image: {
        src: '/images/packaging_full.jpg',
        alt: 'Adilade branded submersible winding wire packaging box',
      },
    },
  ],
}

export const footer = {
  quickLinksTitle: 'Quick Link',
  quickLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Product', href: '#products' },
    { label: 'Quality', href: '#features' },
    { label: 'Contact Us', href: '#contact' },
  ],
  contactTitle: 'Contact Us',
  newsletterTitle: 'Get In Touch',
  newsletterText: 'Sign up for alerts, product catalogues, and winding wire insights',
  newsletterPlaceholder: 'Your email address',
  newsletterButton: 'Subscribe',
  copyright: 'Copyright © 2026 Shree Nathji Wirecab Pvt. Ltd. All Rights Reserved.',
}
