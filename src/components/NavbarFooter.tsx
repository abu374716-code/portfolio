import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/skills', label: t.nav.skills },
    { to: '/services', label: t.nav.services },
    { to: '/projects', label: t.nav.projects },
    { to: '/experience', label: t.nav.experience },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#08101D]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand Zone: Personal Logo Placeholder + Single-Line Name */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/50 bg-[#0D1729]">
            {!logoError ? (
              <img
                src={portfolioConfig.media.personalLogo}
                alt={t.meta.siteTitle}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <span className="font-editorial text-sm font-bold text-[#D4AF37]">
                AS
              </span>
            )}
          </span>
          <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
            {t.meta.siteTitle}
          </span>
        </Link>

        {/* Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#E5C158] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#D4AF37]'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Language Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language toggle"
            className="flex items-center rounded-lg border border-slate-800 bg-[#0D1729] p-1"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#D4AF37] text-[#08101D]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#D4AF37] text-[#08101D]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1729] text-slate-200 transition-colors hover:border-slate-700 hover:text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#08101D] lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0D1729] text-[#E5C158]'
                      : 'text-slate-200 hover:bg-[#0D1729]/60 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const [logoError, setLogoError] = useState(false);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/skills', label: t.nav.skills },
    { to: '/services', label: t.nav.services },
    { to: '/projects', label: t.nav.projects },
    { to: '/experience', label: t.nav.experience },
    { to: '/contact', label: t.nav.contact },
  ];

  const { email, socialLinks } = portfolioConfig.contact;
  const activeSocials = t.contact.socialPlatforms.filter((platform) => {
    const url = socialLinks[platform.key].trim();
    return url.startsWith('http://') || url.startsWith('https://');
  });

  return (
    <footer className="border-t border-slate-800/80 bg-[#060D18]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/50 bg-[#0D1729]">
                {!logoError ? (
                  <img
                    src={portfolioConfig.media.personalLogo}
                    alt={t.meta.siteTitle}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <span className="font-editorial text-sm font-bold text-[#D4AF37]">
                    AS
                  </span>
                )}
              </span>
              <div>
                <p className="text-base font-semibold text-white">
                  {t.meta.siteTitle}
                </p>
                <p className="text-xs text-slate-400">{t.meta.role}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {t.footer.tagline}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{t.footer.locationLine}</span>
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-slate-400">
              {t.footer.navigationTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition-colors hover:text-[#E5C158]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-slate-400">
              {t.footer.connectTitle}
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              {email.trim() ? (
                <a
                  href={`mailto:${email.trim()}`}
                  className="block text-slate-300 transition-colors hover:text-[#E5C158]"
                >
                  {email.trim()}
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="block text-slate-300 transition-colors hover:text-[#E5C158]"
                >
                  {t.nav.contact}
                </Link>
              )}

              <a
                href={portfolioConfig.projects.ilmBridgeWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-slate-300 transition-colors hover:text-[#E5C158]"
              >
                IlmBridge
              </a>

              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {activeSocials.map((s) => (
                    <a
                      key={s.key}
                      href={socialLinks[s.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-400 transition-colors hover:text-[#E5C158]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t.meta.siteTitle}. {t.footer.rights}
          </p>
          <p>{t.meta.role}</p>
        </div>
      </div>
    </footer>
  );
}
