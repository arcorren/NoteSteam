import { Link } from 'react-router-dom';

const footerLinks = {
  Product: [
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#calculator' },
    { name: 'Security', href: '#security' },
    { name: 'FAQ', href: '#' },
  ],
  Company: [
    { name: 'About', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Blog', href: '#' },
  ],
  Legal: [
    { name: 'Terms of Service', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Disclosures', href: '#' },
  ],
  Connect: [
    { name: 'Twitter', href: '#' },
    { name: 'LinkedIn', href: '#' },
    { name: 'Contact', href: '#' },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-navy-950 border-t border-slate-200 dark:border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8">
          {/* Logo & Description */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-navy-950 font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">
                Note<span className="text-amber-500">Stream</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Democratizing mortgage note investing for everyone.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-500 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-navy-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © 2025 NoteStream Inc. All rights reserved.
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center md:text-right max-w-xl">
              Securities offered through registered broker-dealer. Member FINRA/SIPC. 
              This is a demo prototype for educational purposes only.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


