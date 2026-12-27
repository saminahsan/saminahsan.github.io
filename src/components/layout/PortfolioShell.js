'use client';

import { useEffect, useState } from 'react';
import { useOverlayState } from '@heroui/react';
import Navbar from './Navbar';
import ProfileNavigation, { NAV_ITEMS } from './ProfileNavigation';

function PortfolioShell({ children }) {
  const [activeLink, setActiveLink] = useState(NAV_ITEMS[0].link);
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerState = useOverlayState();

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + 120;
      let current = NAV_ITEMS[0].link;

      for (const item of NAV_ITEMS) {
        const section = document.querySelector(item.link);
        if (section && section.offsetTop <= marker) {
          current = item.link;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].link;
      }

      setActiveLink(current);
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleMobileNavigate = (link) => {
    setActiveLink(link);
    drawerState.close();
  };

  const isProfileCompact = activeLink !== NAV_ITEMS[0].link;

  return (
    <div className="relative min-h-screen bg-background">
      <ProfileNavigation
        compact={isProfileCompact}
        drawerState={drawerState}
        activeLink={activeLink}
        onNavigate={handleMobileNavigate}
      />

      <div className="flex min-h-screen flex-col lg:pl-64 xl:pl-80">
        <Navbar
          activeLink={activeLink}
          isScrolled={isScrolled}
          onOpenNavigation={drawerState.open}
        />

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

export default PortfolioShell;
