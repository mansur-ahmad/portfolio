import Link from 'next/link';
import { ArrowUp, Heart } from 'lucide-react';

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <Link href="#home" className="footer-logo">
            Mansur<span>.</span>
          </Link>

          <p>
            Building modern digital experiences with creativity and clean code.
          </p>

          <div className="footer-links">
            {footerLinks.map(link => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2027 Mansur Ahmad. All rights reserved.</p>

          <p className="footer-made">
            Made with <Heart size={15} /> and passion
          </p>

          <a href="#home" className="footer-back-top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
