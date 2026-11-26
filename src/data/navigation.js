import { serviceLinks } from './services'

export const navigation = {
  routes: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Web Design', to: '/web-design' },
    { label: 'Web Development', to: '/development' },
    { label: 'Design & Development', to: '/design-and-development' },
    { label: 'WordPress Websites', to: '/wordpress-websites' },
    { label: 'Digital Marketing', to: '/digital-marketing' },
    { label: 'Our Process', to: '/how-we-work' },
    { label: 'Contact', to: '/contact' },
  ],
  primary: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services', hasDropdown: true },
    { label: 'Our Process', to: '/how-we-work' },
    { label: 'Contact', to: '/contact' },
  ],
  serviceDropdown: serviceLinks,
  footer: {
    explore: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Our Process', to: '/how-we-work' },
      { label: 'Contact', to: '/contact' },
    ],
    services: serviceLinks,
  },
  redirects: {
    '/about.php': '/about',
    '/web-design.php': '/web-design',
    '/digital-marketing.php': '/digital-marketing',
    '/development.php': '/development',
    '/design-and-development.php': '/design-and-development',
    '/wordpress-websites.php': '/wordpress-websites',
  },
}
