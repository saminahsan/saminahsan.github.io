'use client';

import { Button, Link, cn } from '@heroui/react';
import { buttonVariants } from '@heroui/styles';
import { Bars } from '@gravity-ui/icons';
import ThemeToggle from './ThemeToggle';
import siteConfig from '@/content/site.json';

const DESKTOP_NAV_ITEMS = [
  { name: 'About', link: '#about' },
  { name: 'Research', link: '#research' },
  {
    name: 'Experience',
    link: '#academic',
    match: ['#academic', '#industry'],
  },
  {
    name: 'Education',
    link: '#education',
    match: ['#education', '#achievements'],
  },
  {
    name: 'Skills',
    link: '#skills',
    match: ['#skills', '#projects'],
  },
];

const { name: profileName } = siteConfig;

function Navbar({ activeLink, isScrolled, onOpenNavigation }) {
  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-3 transition-[padding] duration-300 ease-out motion-reduce:transition-none sm:px-6 lg:left-64 lg:px-5 xl:left-80 xl:px-8',
        isScrolled && 'py-4'
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+1.5rem)] bg-linear-to-b from-background via-background/80 to-transparent opacity-0 transition-opacity duration-300 motion-reduce:transition-none',
          isScrolled ? 'opacity-100' : 'opacity-0'
        )}
      />

      <div
        className={cn(
          'relative isolate grid min-h-10 w-full max-w-5xl grid-cols-[auto_1fr_auto] items-center gap-1.5 transition-[max-width,padding] duration-300 ease-out motion-reduce:transition-none max-[359px]:gap-0.5 sm:gap-2 xl:grid-cols-[1fr_auto_1fr]',
          isScrolled && 'max-w-3xl px-2 py-2 pr-2 min-[360px]:px-2.5 min-[360px]:pr-2.5 sm:px-6 sm:py-2.5 sm:pr-4'
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 -z-10 rounded-full bg-surface-secondary/80 shadow-[inset_0_0_0_1px_var(--border)] backdrop-blur-lg transition-opacity duration-300 ease-out motion-reduce:transition-none',
            isScrolled ? 'opacity-100' : 'opacity-0'
          )}
        />

        <Button
          isIconOnly
          variant="secondary"
          aria-label="Open navigation menu"
          className="max-[359px]:size-9 lg:hidden"
          onPress={onOpenNavigation}
        >
          <Bars className="size-5" aria-hidden="true" />
        </Button>

        <div className="flex min-w-0 items-center gap-1 min-[360px]:gap-2">
          <Link
            href="#about"
            className="min-w-0 max-w-full rounded-lg font-display text-[15px] font-semibold tracking-tight text-foreground no-underline outline-none transition-colors duration-200 hover:text-accent hover:no-underline focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-base xl:text-lg"
          >
            <span className="min-w-0 truncate">{profileName}</span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive =
              activeLink === item.link || item.match?.includes(activeLink);

            return (
              <Link
                key={item.link}
                href={item.link}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-full px-2.5 py-2 text-[13px] font-medium no-underline outline-none transition-colors duration-200 hover:no-underline focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:text-sm',
                  isActive
                    ? 'bg-accent-soft text-accent-soft-foreground'
                    : 'text-muted hover:bg-default/60 hover:text-foreground'
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <Link
            href="#contact"
            aria-current={activeLink === '#contact' ? 'page' : undefined}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'md' }),
              'shrink-0 px-2 no-underline hover:no-underline min-[360px]:px-3.5'
            )}
          >
            Contact
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
