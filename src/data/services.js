const imagery = {
  design: {
    src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
    alt: 'Marketing team reviewing a new website together',
    width: 1200,
    height: 900,
  },
  code: {
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Developer working on a website codebase at a laptop',
    width: 1200,
    height: 900,
  },
  app: {
    src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Mobile phone displaying an app interface',
    width: 1200,
    height: 900,
  },
  marketing: {
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    alt: 'Creative team planning a digital marketing campaign',
    width: 1200,
    height: 900,
  },
  commerce: {
    src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Customer completing an online payment with a card',
    width: 1200,
    height: 900,
  },
  studio: {
    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    alt: 'Bright studio workspace with desks, laptops and natural light',
    width: 1200,
    height: 900,
  },
}

export const services = [
  {
    id: 'web-design',
    title: 'Web Design',
    href: '/web-design',
    icon: 'Palette',
    summary: 'Clear, credible interfaces built around real people.',
    tagline: 'Responsive and user-friendly web design that also reflects your brand identity.',
    image: imagery.design,
  },
  {
    id: 'mobile-app-design-development',
    title: 'Mobile App Design and Development',
    href: '/development',
    icon: 'Smartphone',
    summary: 'Useful products that feel at home in the hand.',
    tagline: 'Mobile products designed and built around real use.',
    image: imagery.app,
  },
  {
    id: 'website-management',
    title: 'Website Management',
    href: '/design-and-development',
    icon: 'Server',
    summary: 'Careful hosting, updates and ongoing support.',
    tagline: 'Ongoing care that keeps a website useful and secure.',
    image: imagery.studio,
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    href: '/digital-marketing',
    icon: 'Megaphone',
    summary: 'Campaigns that put your message in the right places.',
    tagline: 'Comprehensive digital and creative marketing strategies and services.',
    image: imagery.marketing,
  },
  {
    id: 'digital-strategy',
    title: 'Digital Strategy',
    href: '/digital-marketing',
    icon: 'Compass',
    summary: 'A sharper plan for where the business goes next.',
    tagline: 'A joined-up strategy for the channels that matter.',
    image: imagery.studio,
  },
  {
    id: 'analytics-growth-marketing',
    title: 'Analytics / Growth Marketing',
    href: '/digital-marketing',
    icon: 'BarChart3',
    summary: 'Evidence-led growth, measured at every step.',
    tagline: 'Clear reporting and growth activity built around evidence.',
    image: imagery.marketing,
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    href: '/digital-marketing',
    icon: 'Mail',
    summary: 'Messages that earn opens, clicks and replies.',
    tagline: 'Email campaigns that keep your audience close.',
    image: imagery.marketing,
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    href: '/digital-marketing',
    icon: 'PenTool',
    summary: 'A visual language that stays consistent everywhere.',
    tagline: 'Creative work that gives the brand a consistent voice.',
    image: imagery.design,
  },
  {
    id: 'web-development',
    title: 'Web Development',
    href: '/development',
    icon: 'Code2',
    summary: 'Fast, dependable builds, from brochure to checkout.',
    tagline: 'Technically sound, SEO-friendly, functional and efficient digital products.',
    image: imagery.code,
    items: ['Brochure', 'CMS', 'Static', 'Ecommerce sites', 'Payment Gateways'],
  },
  {
    id: 'wordpress-websites',
    title: 'WordPress Websites',
    href: '/wordpress-websites',
    icon: 'Layers',
    summary: 'Flexible WordPress sites your team can actually use.',
    tagline: 'WordPress websites for every type of business across industries and sectors.',
    image: imagery.code,
  },
]

export const serviceLinks = services.map(({ title, href }) => ({ label: title, to: href }))

export const servicePages = {
  overview: {
    path: '/services',
    index: '01',
    eyebrow: 'What we do',
    title: 'One team for every digital piece.',
    tagline: 'Web, digital and creative services, joined up.',
    intro:
      'From responsive websites and custom products to WordPress and marketing, we plan, design, build and keep improving the work.',
    detailTitle: 'Choose a route.',
    detailCopy: [
      'Every service is part of the same joined-up process. Pick the area you need most today, and we will connect it to the rest of the journey.',
    ],
    image: imagery.studio,
    why: {
      eyebrow: 'Why e2e',
      title: 'Specialists in one room.',
      body: 'Designers, developers and SEO specialists work together, so nothing gets lost between disciplines.',
      items: [
        { title: 'One brief', body: 'Every part of the work starts from the same business goal.' },
        { title: 'One team', body: 'The people who design it help build it and support it.' },
        { title: 'One journey', body: 'Strategy, build and growth connect from first idea to final click.' },
      ],
    },
    related: ['web-design', 'development', 'digital-marketing'],
    seo: {
      title: 'Services | e2e Cyber Solutions',
      description:
        'Explore web design, web development, WordPress, digital marketing and ongoing support from e2e Cyber Solutions.',
    },
  },

  webDesign: {
    path: '/web-design',
    index: '02',
    eyebrow: 'Responsive web design',
    title: 'Design that looks like you and works for everyone.',
    tagline: 'Responsive and user-friendly web design that also reflects your brand identity.',
    intro:
      'A good website design has two pillars: branding and consumers. We bring both together in one clear, responsive experience.',
    detailTitle: 'Two pillars, one clear journey.',
    detailCopy: [
      'A good website design has two pillars: branding and consumers.',
      'We keep a razor-sharp focus on all the digital aspects of your brand. The design facilitates the user journey, stays functional, easy on the eyes and responsive on all screen sizes.',
    ],
    image: imagery.design,
    why: {
      eyebrow: 'Why e2e',
      title: 'Brand and usability, designed together.',
      body: 'Our designers and developers work from the same brief, so the site looks like you and works for the people using it.',
      items: [
        { title: 'Brand first', body: 'Every colour, word and component reflects the brand.' },
        { title: 'User journey', body: 'Pages guide visitors towards the next useful action.' },
        { title: 'Every screen', body: 'Responsive layouts stay clear from desktop down to mobile.' },
      ],
    },
    related: ['web-development', 'design-and-development', 'graphic-design'],
    seo: {
      title: 'Web Design | e2e Cyber Solutions',
      description:
        'Responsive, user-friendly web design that reflects your brand identity and guides every visitor journey.',
    },
  },

  development: {
    path: '/development',
    index: '03',
    eyebrow: 'Development',
    title: 'Digital products built to work properly.',
    tagline: 'Technically sound, SEO-friendly, functional and efficient digital products.',
    intro:
      'Websites, mobile apps and digital products, researched, prototyped and tested before they go live.',
    detailTitle: 'From research to a reliable launch.',
    detailCopy: [
      'We build technically sound, SEO-friendly, functional and efficient digital products, from websites and mobile apps to the systems around them.',
      'Custom-designed websites are researched, prototyped and tested before they ship, so the finished product is ready for real people.',
    ],
    image: imagery.code,
    websiteTypes: [
      {
        id: 'brochure',
        label: 'Brochure Website',
        title: 'A clear introduction.',
        body: 'Focused pages that explain who you are, what you do and how to get in touch.',
        mockup: 'brochure',
      },
      {
        id: 'cms',
        label: 'CMS Website',
        title: 'Content your team controls.',
        body: 'Editable pages and structured content, built so updates stay simple and consistent.',
        mockup: 'cms',
      },
      {
        id: 'static',
        label: 'Static Website',
        title: 'Fast by design.',
        body: 'A lightweight site for a clear message, with fewer moving parts and quick load times.',
        mockup: 'static',
      },
      {
        id: 'ecommerce',
        label: 'Ecommerce Website',
        title: 'Ready for checkout.',
        body: 'Product browsing, baskets and multiple payment gateways working together.',
        mockup: 'ecommerce',
      },
    ],
    why: {
      eyebrow: 'Why e2e',
      title: 'Built with the next step in mind.',
      body: 'Development is planned alongside design, content and search so the build supports the whole journey.',
      items: [
        { title: 'SEO-ready', body: 'Structure and performance are considered from the first prototype.' },
        { title: 'Tested', body: 'Every build is checked across devices before launch.' },
        { title: 'Flexible', body: 'The right stack for the brief, not a one-size-fits-all template.' },
      ],
    },
    related: ['web-design', 'mobile-app-design-development', 'wordpress-websites'],
    seo: {
      title: 'Web Development | e2e Cyber Solutions',
      description:
        'Technically sound, SEO-friendly websites, mobile apps and digital products, researched, prototyped and tested before launch.',
    },
  },

  designAndDevelopment: {
    path: '/design-and-development',
    index: '04',
    eyebrow: 'Design and development',
    title: 'Disruptive ideas, delivered with care.',
    tagline: 'Disruptive ideas and strategic execution.',
    intro:
      'Web development and responsive web design, secure builds and ongoing support from one professional agency.',
    detailTitle: 'Ideas with the execution to match.',
    detailCopy: [
      'We bring web development and responsive web design together in robust, reliable and secure builds that keep data safe.',
      'As a professional agency with over a thousand clients, we have created several websites over the last decade and continue to manage them as client needs evolve — from start-ups to popular local brands in the Midlands. Developers, designers and SEO specialists work together, and support continues after launch.',
    ],
    image: imagery.code,
    redesign: {
      before: imagery.design,
      after: imagery.commerce,
      beforeLabel: 'Before',
      afterLabel: 'After',
    },
    techStack: [
      { label: 'HTML5', icon: 'Code2' },
      { label: 'CSS3', icon: 'Palette' },
      { label: 'JavaScript', icon: 'Braces' },
      { label: 'React', icon: 'Layers' },
      { label: 'PHP', icon: 'Server' },
      { label: 'WordPress', icon: 'LayoutTemplate' },
      { label: 'MySQL', icon: 'Database' },
      { label: 'Node.js', icon: 'Boxes' },
      { label: 'Git', icon: 'GitBranch' },
      { label: 'Cloud', icon: 'Cloud' },
    ],
    why: {
      eyebrow: 'Why e2e',
      title: 'A decade of care, not just delivery.',
      body: 'We build around real business needs and stay close after launch as those needs change.',
      items: [
        { title: 'One agency', body: 'Designers, developers and SEO specialists work side by side.' },
        { title: 'Safe and reliable', body: 'Robust, secure builds keep data protected.' },
        { title: 'Still here', body: 'Ongoing management and support after go-live.' },
      ],
    },
    related: ['web-design', 'development', 'website-management'],
    seo: {
      title: 'Design and Development | e2e Cyber Solutions',
      description:
        'Disruptive ideas and strategic execution: responsive web design, secure development and ongoing support from a Midlands agency.',
    },
  },

  wordpress: {
    path: '/wordpress-websites',
    index: '05',
    eyebrow: 'WordPress',
    title: 'WordPress for every kind of business.',
    tagline: 'WordPress websites for every type of business across industries and sectors.',
    intro:
      'An established agency with extensive experience building professional WordPress sites and extending what WordPress can do.',
    detailTitle: 'A site your team can actually use.',
    detailCopy: [
      'As an established agency, we are adept at professional WordPress websites for every type of business across industries and sectors.',
      'Our experience extends WordPress functionality far beyond the default, from custom themes and plugins to WooCommerce, speed optimisation, security and maintenance.',
    ],
    image: imagery.code,
    capabilities: [
      {
        id: 'themes',
        title: 'Custom themes',
        body: 'A theme shaped around the brand, not a generic template.',
        icon: 'Palette',
      },
      {
        id: 'plugins',
        title: 'Plugins',
        body: 'Functionality extended to match the way the business works.',
        icon: 'Puzzle',
      },
      {
        id: 'woocommerce',
        title: 'WooCommerce',
        body: 'Product catalogues, checkout and payment gateways that work together.',
        icon: 'ShoppingCart',
      },
      {
        id: 'speed',
        title: 'Speed optimisation',
        body: 'Faster pages for visitors and better signals for search.',
        icon: 'Gauge',
      },
      {
        id: 'security',
        title: 'Security',
        body: 'Hardening, updates and checks that keep the site protected.',
        icon: 'ShieldCheck',
      },
      {
        id: 'maintenance',
        title: 'Maintenance',
        body: 'Careful ongoing management as needs evolve.',
        icon: 'Wrench',
      },
    ],
    why: {
      eyebrow: 'Why e2e',
      title: 'WordPress with a proper plan.',
      body: 'We combine a familiar editing experience with the strategy, design and engineering needed to make it perform.',
      items: [
        { title: 'Professional', body: 'Built for real business use, not a quick template install.' },
        { title: 'Extended', body: 'Custom functionality where standard WordPress is not enough.' },
        { title: 'Maintained', body: 'Updates, security and performance stay on the agenda.' },
      ],
    },
    related: ['web-design', 'web-development', 'website-management'],
    seo: {
      title: 'WordPress Websites | e2e Cyber Solutions',
      description:
        'Professional WordPress websites for every type of business, with custom themes, plugins, WooCommerce, optimisation and maintenance.',
    },
  },

  digitalMarketing: {
    path: '/digital-marketing',
    index: '06',
    eyebrow: 'Digital marketing',
    title: 'Marketing that helps you stand out.',
    tagline: 'Comprehensive digital and creative marketing strategies and services.',
    intro:
      'An expert media and digital marketing agency joining bespoke websites to a strategy that reaches the right people.',
    detailTitle: 'Reach, engage, convert, retain.',
    detailCopy: [
      'As an expert media and digital marketing agency, we help businesses stand out in a crowded digital market.',
      'Bespoke websites sit alongside marketing strategy, and our services can be used in any combination at any stage of the journey.',
    ],
    image: imagery.marketing,
    funnel: {
      eyebrow: 'The journey',
      title: 'Activity that compounds.',
      stages: [
        { id: 'reach', label: 'Reach', value: 18400, suffix: '', caption: 'People who see the brand', fill: 100 },
        { id: 'engage', label: 'Engage', value: 4200, suffix: '', caption: 'Visitors who spend time', fill: 78 },
        { id: 'convert', label: 'Convert', value: 380, suffix: '', caption: 'Enquiries and sales', fill: 52 },
        { id: 'retain', label: 'Retain', value: 92, suffix: '%', caption: 'Customers who come back', fill: 34 },
      ],
      chips: [
        { id: 'seo', label: 'SEO', detail: 'Improve visibility and attract people already looking for what you do.' },
        { id: 'ppc', label: 'PPC', detail: 'Put targeted messages in front of the right audience, with clear reporting.' },
        { id: 'social', label: 'Social media', detail: 'Build a consistent presence and conversations worth joining.' },
        { id: 'email', label: 'Email marketing', detail: 'Keep in touch with useful messages that earn opens and replies.' },
        {
          id: 'analytics',
          label: 'Analytics / growth marketing',
          detail: 'Measure what works, then refine the activity that moves the numbers.',
        },
        { id: 'strategy', label: 'Digital strategy', detail: 'Choose the right channels and connect them to business goals.' },
        { id: 'graphic', label: 'Graphic design', detail: 'Give every campaign a visual language that stays on brand.' },
      ],
    },
    why: {
      eyebrow: 'Why e2e',
      title: 'Strategy and craft in one place.',
      body: 'The team that builds the website can help bring people to it, measure what happens and improve the next move.',
      items: [
        { title: 'Bespoke foundations', body: 'The site and the campaign are planned together.' },
        { title: 'Any combination', body: 'Use services together or at the stage that makes sense now.' },
        { title: 'Measured growth', body: 'Clear reporting keeps the focus on useful outcomes.' },
      ],
    },
    related: ['digital-strategy', 'email-marketing', 'analytics-growth-marketing'],
    seo: {
      title: 'Digital Marketing | e2e Cyber Solutions',
      description:
        'Comprehensive digital and creative marketing strategies: SEO, PPC, social, email, analytics, strategy and design.',
    },
  },
}

export const getServiceById = (id) => services.find((service) => service.id === id)

export const getRelatedServices = (ids = []) => ids.map(getServiceById).filter(Boolean)
