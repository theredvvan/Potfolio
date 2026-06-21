import Image from 'next/image';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Work page', href: '/works' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const SOCIAL = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/redwan.outh',
    icon: '/images/social-instagram.svg',
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/redwanouthouna',
    icon: '/images/social-x.svg',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/redwanouthouna',
    icon: '/images/social-linkedin.svg',
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border pt-14 pb-9">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-10 mb-12">

          {/* Pages */}
          <nav aria-label="Footer navigation">
            <p className="text-[12px] font-bold tracking-[0.06em] uppercase text-muted mb-4">
              Pages
            </p>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div className="flex gap-4 items-center sm:pt-8">
            {SOCIAL.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[rgba(28,27,25,0.06)] hover:bg-[rgba(28,27,25,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Image src={icon} alt="" width={18} height={18} className="object-contain" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-6">
          <p className="text-[13px] text-muted">
            © 2025 Redwan.O — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
