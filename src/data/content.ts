import { PlaceholderConfig, ServiceCardItem, FAQItem, BenefitItem, ProcessStep } from '../types';

export const DEFAULT_PLACEHOLDERS: PlaceholderConfig = {
  serviceArea: 'New York',
  phone: '[PHONE]',
  licenseNumber: '[LICENSE NUMBER]',
  testimonial1Name: 'Michael R.',
  testimonial1City: 'New York',
  testimonial1Project: 'Kitchen Cabinet & Tile Remodel',
  testimonial1Text: '[TESTIMONIAL 1] — Kevin replaced our outdated kitchen cabinets and retiled our primary bathroom. He was on site every morning at 7:30 AM, kept the house immaculate, and finished right on budget without any surprise add-ons!',
  testimonial2Name: 'Elena & David M.',
  testimonial2City: 'New York',
  testimonial2Project: 'Custom Deck & Outdoor Fire Pit',
  testimonial2Text: '[TESTIMONIAL 2] — Finding one contractor who actually does electrical, plumbing, masonry, and finish carpentry to perfection is almost impossible. Kevin built our custom redwood deck and gas fire pit flawlessly.',
  testimonial3Name: 'Robert K.',
  testimonial3City: 'New York',
  testimonial3Project: 'Complete Interior Upgrade',
  testimonial3Text: '[TESTIMONIAL 3] — No rotating subcontractor circus. Kevin answered every text within 10 minutes, gave us an honest written estimate, and delivered trade craftsmanship that exceeded our highest expectations.',
};

export const SERVICES_DATA: ServiceCardItem[] = [
  {
    id: 'kitchen',
    title: 'Kitchen Upgrades',
    subtitle: 'Cabinet repairs, refinishing, color changes & countertop swaps',
    bullets: [
      'Precision cabinet door repairs & hardware replacement',
      'Factory-grade cabinet refinishing & custom color changes',
      'Countertop swaps (quartz, granite, butcher block)',
      'Under-cabinet LED lighting & backsplash tile work'
    ],
    iconName: 'Utensils',
    imageSeed: 'kitchen-remodel',
    popularTag: 'Most Requested'
  },
  {
    id: 'decks',
    title: 'Decks & Patios',
    subtitle: 'Custom outdoor living spaces including fire pits',
    bullets: [
      'Redwood, cedar & low-maintenance composite deck builds',
      'Structural rebuilding, ledger board reinforcement & rot repair',
      'Custom masonry fire pits & natural stone patio pavers',
      'Integrated outdoor seating, pergolas & safety railings'
    ],
    iconName: 'Flame',
    imageSeed: 'deck-patio'
  },
  {
    id: 'tile-masonry',
    title: 'Tile & Masonry',
    subtitle: 'Custom shower tile, backsplashes, stonework & pavers',
    bullets: [
      'Custom walk-in shower waterproofing & tile design',
      'Kitchen backsplash & accent wall installations',
      'Brick, stone veneer & concrete masonry hearths',
      'Precision floor tiling for kitchens, baths & entryways'
    ],
    iconName: 'Layers',
    imageSeed: 'tile-masonry'
  },
  {
    id: 'carpentry',
    title: 'Carpentry',
    subtitle: 'Finish trim, crown molding, framing & architectural woodwork',
    bullets: [
      'Custom built-in shelving, cabinetry & bookcases',
      'Crown molding, baseboards & wainscoting installation',
      'Interior/exterior door fitting & casing alignment',
      'Structural framing modifications & window trim work'
    ],
    iconName: 'Hammer',
    imageSeed: 'carpentry'
  },
  {
    id: 'electrical-plumbing',
    title: 'Electrical & Plumbing',
    subtitle: 'Fixtures, subpanels, re-piping & code remediation',
    bullets: [
      'Lighting fixture installs, recessed lights & ceiling fans',
      'Outlet additions, GFCI safety upgrades & dedicated lines',
      'Vanity plumbing, fixture swaps & leak repairs under sink',
      'Water heater tie-ins, valve updates & drain line adjustments'
    ],
    iconName: 'Wrench',
    imageSeed: 'plumbing-electrical'
  },
  {
    id: 'planning',
    title: 'Planning & Consultation',
    subtitle: 'On-site feasibility, scope evaluation & transparent budgeting',
    bullets: [
      'Free comprehensive on-site walkthrough & assessment',
      'Material selection guidance & structural feasibility check',
      'Permit prep assistance & strict local building code alignment',
      'Detailed itemized written scope with guaranteed pricing'
    ],
    iconName: 'ClipboardCheck',
    imageSeed: 'blueprint-planning'
  }
];

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'one-number',
    title: 'Every trade under one number',
    description: 'Carpentry, electrical, plumbing, tile, and masonry managed under one contractor. No coordinating five separate companies.',
    iconName: 'PhoneCall'
  },
  {
    id: 'direct-contractor',
    title: 'You talk to the contractor, not a call center',
    description: 'Direct access to Kevin Llorente’s cell. You get straight answers and daily updates from the master craftsman on your job.',
    iconName: 'UserCheck'
  },
  {
    id: 'licensed-bonded',
    title: '100% licensed, bonded & insured',
    description: 'Fully protected under state general contracting requirements with full liability coverage and total peace of mind for your home.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'built-lifetime',
    title: 'Built to last a lifetime',
    description: 'Thirty years in the trades means exact tolerances, zero shortcuts, and structural integrity that stands up to decades of use.',
    iconName: 'Award'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Call or request your estimate',
    description: 'Reach out directly by calling or texting 415-786-4297 (or [PHONE]) or submitting our quick 4-field online form.',
    highlight: 'No call center delays'
  },
  {
    number: 2,
    title: 'On-site walkthrough with Kevin',
    description: 'Kevin Llorente personally visits your home in [SERVICE AREA] to measure, inspect trade needs, and discuss your goals.',
    highlight: 'Direct expert evaluation'
  },
  {
    number: 3,
    title: 'Clear written estimate',
    description: 'Receive a detailed line-item proposal outlining materials, labor costs, timeline, and exact scope before work starts.',
    highlight: 'Transparent guaranteed pricing'
  },
  {
    number: 4,
    title: 'We build it from day one to walkthrough',
    description: 'Kevin leads the site execution every day until the final walkthrough. The same hands on your job from start to finish.',
    highlight: 'Single-contractor accountability'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How much will my project cost?',
    answer: 'Every project is unique based on scope, materials, and existing home conditions. KLC GENCON provides free on-site walkthroughs followed by a clear, itemized written estimate with guaranteed line-item pricing before any work begins — so you know the exact cost with zero hidden fees.'
  },
  {
    id: 'faq-2',
    question: 'Are you fully licensed, bonded, and insured?',
    answer: 'Yes, 100%. KLC GENCON is an active General Building Contractor carrying full general liability insurance and workers’ compensation coverage. Certificates of insurance are available immediately upon request.'
  },
  {
    id: 'faq-3',
    question: 'Do you take on smaller repair and upgrade jobs?',
    answer: 'Absolutely! We specialize in targeted kitchen cabinet refinishing, countertop swaps, tile repairs, deck restoration, electrical fixture updates, and plumbing fixes alongside larger residential remodels. No job is too detailed for master trade care.'
  },
  {
    id: 'faq-4',
    question: 'Will I be dealing with rotating subcontractors?',
    answer: 'No. When you hire KLC GENCON, you get Kevin Llorente on your job site every single day. Because Kevin holds 30+ years of expertise across carpentry, electrical, plumbing, tile, and masonry, you get direct single-contractor accountability rather than a parade of strangers.'
  },
  {
    id: 'faq-5',
    question: 'What are your typical project timelines?',
    answer: 'Targeted trade upgrades like cabinet refinishing, countertop swaps, or tile work usually take 3 to 7 working days. Comprehensive outdoor decks, custom masonry patios, or kitchen transformations typically take 2 to 4 weeks. Kevin outlines a strict timeline in your written proposal and keeps you updated daily.'
  },
  {
    id: 'faq-6',
    question: 'What exact communities do you serve?',
    answer: 'KLC GENCON serves homeowners aged 35 to 65+ across [SERVICE AREA] and neighboring communities. Having worked locally since 2005, Kevin knows local building codes, permit requirements, and regional architecture inside and out.'
  },
  {
    id: 'faq-7',
    question: 'How do I start my project with KLC GENCON?',
    answer: 'Starting is fast and simple: call or text 415-786-4297 (or [PHONE]) or fill out our 4-field online form on this page. Kevin will get back to you promptly to schedule your free, no-obligation on-site walkthrough.'
  }
];
