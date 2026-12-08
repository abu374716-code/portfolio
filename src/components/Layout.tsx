import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header, Footer } from './NavbarFooter';
import { useLanguage } from '../context/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const routeTitles: Record<string, string> = {
      '/': `${t.meta.siteTitle} — ${t.meta.role}`,
      '/about': `${t.about.pageTitle} | ${t.meta.siteTitle}`,
      '/skills': `${t.skills.pageTitle} | ${t.meta.siteTitle}`,
      '/services': `${t.services.pageTitle} | ${t.meta.siteTitle}`,
      '/projects': `${t.projects.pageTitle} | ${t.meta.siteTitle}`,
      '/experience': `${t.experience.pageTitle} | ${t.meta.siteTitle}`,
      '/contact': `${t.contact.pageTitle} | ${t.meta.siteTitle}`,
    };

    document.title =
      routeTitles[pathname] ?? `${t.meta.siteTitle} — ${t.meta.role}`;
  }, [pathname, t, lang]);

  return (
    <div className="flex min-h-screen flex-col bg-[#08101D] text-slate-100">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
