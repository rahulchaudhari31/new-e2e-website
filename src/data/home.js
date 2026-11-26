export const home = {
  hero: {
    eyebrow: 'Web. Digital. Creative.',
    headline: 'We are the missing link between your business and your audience.',
    primaryCta: { label: 'Start a project', to: '/contact' },
    secondaryCta: { label: 'See how we work', to: '/how-we-work' },
    image: {
      src: '/images/hero.webp',
      alt: 'Bright studio workspace with desks, laptops and natural light',
      width: 900,
      height: 1200,
      loading: 'eager',
    },
    secondaryImage: {
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      alt: 'Developer working on a website codebase at a laptop',
      width: 800,
      height: 600,
      loading: 'lazy',
    },
    cards: {
      analytics: {
        label: 'One joined-up team',
        value: 'e2e',
        points: [10, 18, 15, 28, 24, 36, 34, 48],
      },
      code: {
        filename: 'connect.js',
        lines: ['const link = business.connect(audience)', 'return link.convert()'],
      },
      lead: {
        label: 'New lead',
        detail: 'Brochure website enquiry',
      },
    },
  },

  trust: {
    eyebrow: 'Built for',
    labels: [
      { name: 'Independent retailers', tone: 'accent' },
      { name: 'Midlands manufacturers', tone: 'teal' },
      { name: 'Professional services', tone: 'accent' },
      { name: 'Growing start-ups', tone: 'teal' },
      { name: 'Local brands', tone: 'accent' },
      { name: 'Ecommerce teams', tone: 'teal' },
    ],
  },

  aboutTeaser: {
    eyebrow: 'The missing link',
    title: 'Business on one side. Audience on the other.',
    body: 'That gap is where the useful work happens. We connect strategy, design, development and marketing so every click moves someone a little closer to your business.',
    nodes: { business: 'Business', audience: 'Audience', bridge: 'e2e' },
  },

  services: {
    eyebrow: 'What we do',
    title: 'Everything connected. Nothing bolted on.',
    body: 'One team across the whole digital journey — from the first idea to the work that keeps performing after launch.',
  },

  processPreview: {
    eyebrow: 'Our process',
    title: 'A clear path from brief to better results.',
    link: { label: 'See the full process', to: '/how-we-work' },
  },

  pillars: {
    eyebrow: 'Why e2e',
    title: 'Four promises. One joined-up team.',
    body: 'The principles behind every project we take on.',
  },

  work: {
    eyebrow: 'Selected work',
    title: 'Built to be seen. Built to perform.',
    projects: [
      {
        id: 'brochure-site',
        category: 'Brochure site',
        title: 'A clearer story for a local manufacturer',
        href: '/web-design',
        image: {
          src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
          alt: 'Marketing team reviewing a new website together',
          width: 1200,
          height: 900,
          loading: 'lazy',
        },
      },
      {
        id: 'ecommerce',
        category: 'Ecommerce',
        title: 'A smoother route from browse to checkout',
        href: '/development',
        image: {
          src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
          alt: 'Customer completing an online payment with a card',
          width: 1200,
          height: 900,
          loading: 'lazy',
        },
      },
      {
        id: 'wordpress',
        category: 'WordPress',
        title: 'A site the team can update with confidence',
        href: '/wordpress-websites',
        image: {
          src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
          alt: 'Content management screen open on a laptop',
          width: 1200,
          height: 900,
          loading: 'lazy',
        },
      },
      {
        id: 'mobile-app',
        category: 'Mobile app',
        title: 'A pocket-sized service for busy customers',
        href: '/services',
        image: {
          src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
          alt: 'Mobile phone displaying an app interface',
          width: 1200,
          height: 900,
          loading: 'lazy',
        },
      },
      {
        id: 'marketing-campaign',
        category: 'Marketing campaign',
        title: 'A campaign built to generate enquiries',
        href: '/digital-marketing',
        image: {
          src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
          alt: 'Creative team planning a digital marketing campaign',
          width: 1200,
          height: 900,
          loading: 'lazy',
        },
      },
    ],
  },

  testimonials: {
    eyebrow: 'Kind words',
    title: 'Straight from the people we work with.',
  },

  finalCta: {
    eyebrow: 'Next step',
    title: 'Let’s build the link.',
    body: 'Bring us the ambition. We will bring the strategy, craft and momentum to match it.',
    button: { label: 'Start an email' },
  },
}
