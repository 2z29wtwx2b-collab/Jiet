import Link from 'next/link';
import { JSX } from 'react';

const quickLinks = [
  { label: 'About JIET', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'News & Events', href: '/events' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Student Login', href: '/login' },
];

const programs = [
  'B.Tech CSE',
  'B.Tech ECE',
  'B.Tech ME',
  'B.Tech CE',
  'B.Tech EE',
  'M.Tech',
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Footer Top */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            
            {/* Brand Section */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-6">
                <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="8" fill="#2563eb" />
                  <path d="M8 24V12l8-6 8 6v12" stroke="#fff" strokeWidth="2" strokeLinejoin="round" fill="none" />
                  <rect x="13" y="18" width="6" height="6" fill="#f5a623" />
                  <rect x="10" y="14" width="4" height="4" fill="rgba(255,255,255,0.5)" />
                  <rect x="18" y="14" width="4" height="4" fill="rgba(255,255,255,0.5)" />
                </svg>
                <div>
                  <div className="text-2xl font-bold text-white">JIET Jind</div>
                  <div className="text-sm text-blue-400">Affiliated to Kurukshetra University</div>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
                Shaping Engineers, Building Futures. JIET Jind is committed to excellence in technical education 
                and nurturing innovation in the heart of Haryana.
              </p>

              {/* Social Icons */}
              <div className="flex gap-4">
                {['fb', 'tw', 'li', 'yt'].map((s) => (
                  <a 
                    key={s} 
                    href="#" 
                    className="w-10 h-10 bg-gray-800 hover:bg-blue-600 transition-colors rounded-lg flex items-center justify-center text-gray-400 hover:text-white"
                    aria-label={s}
                  >
                    <SocialIcon type={s} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link 
                      href={l.href} 
                      className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <span className="text-blue-500">›</span> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programs */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-lg mb-6">Programs</h4>
              <ul className="space-y-3">
                {programs.map((p) => (
                  <li key={p}>
                    <span className="flex items-center gap-2 text-gray-400">
                      <span className="text-blue-500">›</span> {p}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-semibold text-lg mb-6">Contact Info</h4>
              <div className="space-y-5 text-gray-400">
                <div className="flex gap-3">
                  <span className="text-xl mt-0.5">📍</span>
                  <span className="leading-relaxed">
                    Jind – Patiala National Highway, Jind, Haryana 126102
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl mt-0.5">📞</span>
                  <span>+91-1681-XXXXXX</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl mt-0.5">✉️</span>
                  <span>info@jietjind.ac.in</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl mt-0.5">🕐</span>
                  <span>Mon – Sat: 9:00 AM – 5:00 PM</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-950 py-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <span>© {new Date().getFullYear()} JIET Jind. All rights reserved.</span>
            
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Grievance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ type }: { type: string }) {
  const icons: Record<string, JSX.Element> = {
    fb: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
    tw: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
      </svg>
    ),
    li: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    yt: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0a1628" />
      </svg>
    ),
  };
  return icons[type] || null;
}