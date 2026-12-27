'use client';

import React from 'react';
import { Chip, Drawer, Link, cn } from '@heroui/react';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CircleLink,
  Envelope,
  FileText,
  Flask,
  FolderCode,
  GraduationCap,
  Handset,
  Heart,
  LogoGithub,
  LogoLinkedin,
  MapPin,
  Medal,
  Person,
  Sparkles,
} from '@gravity-ui/icons';
import CopyButton from '@/components/ui/CopyButton';
import ProfileAvatar from '@/components/ui/ProfileAvatar';
import siteConfig from '@/content/site.json';

export const NAV_ITEMS = [
  { name: 'About', link: '#about', icon: Person },
  { name: 'Research', link: '#research', icon: Flask },
  { name: 'Academic Experience', link: '#academic', icon: GraduationCap },
  { name: 'Industry Experience', link: '#industry', icon: Briefcase },
  { name: 'Education', link: '#education', icon: BookOpen },
  { name: 'Achievements', link: '#achievements', icon: Medal },
  { name: 'Skills', link: '#skills', icon: Sparkles },
  // { name: 'Projects', link: '#projects', icon: FolderCode },
  { name: 'Hobbies', link: '#hobbies', icon: Heart },
  { name: 'Contact', link: '#contact', icon: Envelope },
];

const CV_FILES = siteConfig.resume.map((file) => ({
  ...file,
  icon: FileText,
}));

const {
  name: profileName,
  tagline: profileTagline,
  social,
} = siteConfig;

const PROFILE_LINKS = [
  { label: social.location, icon: MapPin },
  {
    label: social.phone,
    href: `tel:${social.phone}`,
    ariaLabel: `Call ${profileName} at ${social.phone}`,
    copyLabel: 'phone number',
    icon: Handset,
  },
  ...social.emails.map((email) => ({
    id: email.id,
    label: email.label,
    email: email.address,
    href: `mailto:${email.address}`,
    icon: Envelope,
  })),
  {
    label: 'Google Scholar',
    href: social.googleScholar,
    external: true,
    icon: GraduationCap,
  },
  {
    label: 'ORCID iD',
    href: social.orcid,
    external: true,
    ariaLabel: `ORCID iD ${social.orcidId}`,
    icon: CircleLink,
  },
  {
    label: 'LinkedIn',
    href: social.linkedin,
    external: true,
    icon: LogoLinkedin,
  },
  {
    label: 'GitHub',
    href: social.github,
    external: true,
    icon: LogoGithub,
  },
];

function ResearchInterests() {
  const interests = siteConfig.researchInterests ?? [];

  if (!interests.length) return null;

  return (
    <div>
      <p className="mb-3 px-1 text-xs font-medium uppercase tracking-wider text-muted">
        Research Interests
      </p>
      <ul className="flex flex-wrap gap-2 px-1">
        {interests.map((interest) => (
          <li key={interest}>
            <Chip color="accent" variant="soft" size="sm">
              {interest}
            </Chip>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResumeLinks({ onNavigate }) {
  return (
    <div>
      <p className="mb-3 px-1 text-xs font-medium uppercase tracking-wider text-muted">
        Resume
      </p>
      <ul className="flex flex-col gap-0.5">
        {CV_FILES.map((file) => {
          const Icon = file.icon;

          return (
            <li key={file.id}>
              <Link
                href={file.url}
                target="_blank"
                rel="noreferrer"
                onClick={onNavigate}
                className="group -mx-2 flex w-auto items-center gap-2.5 rounded-xl px-2 py-2 text-[13px] leading-snug text-muted no-underline outline-none transition-colors duration-200 hover:bg-default/60 hover:text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:text-sm"
              >
                <Icon
                  className="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-accent"
                  aria-hidden="true"
                />
                <span className="min-w-0 break-words">{file.title}</span>
                <ArrowUpRight
                  className="ms-auto size-3.5 shrink-0 opacity-60"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ProfileLinkList() {
  return (
    <ul className="flex flex-col gap-0.5">
      {PROFILE_LINKS.map((item) => {
        const Icon = item.icon;

        if (item.email) {
          return (
            <li key={item.id}>
              <div className="-mx-2 flex items-center gap-2 rounded-xl px-2 py-2 transition-colors duration-200 hover:bg-default/60">
                <Icon className="size-4 shrink-0 text-muted/80" aria-hidden="true" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[9px] font-medium uppercase leading-tight tracking-wider text-muted/70 xl:text-[10px]">
                    {item.label}
                  </span>
                  <Link
                    href={item.href}
                    aria-label={`Email ${profileName} (${item.label})`}
                    className="block w-full min-w-0 break-all text-[13px] font-normal leading-snug text-muted no-underline outline-none transition-colors duration-200 hover:text-foreground hover:no-underline focus-visible:underline xl:text-sm"
                  >
                    {item.email}
                  </Link>
                </div>
                <CopyButton value={item.email} label="email" className="-me-1 size-6 min-w-6" />
              </div>
            </li>
          );
        }

        if (!item.href) {
          return (
            <li
              key={item.label}
              className="-mx-2 flex items-center gap-2.5 rounded-xl px-2 py-2 text-[13px] leading-snug text-muted xl:text-sm"
            >
              <Icon className="size-4 shrink-0 text-muted/80" aria-hidden="true" />
              <span>{item.label}</span>
            </li>
          );
        }

        if (item.copyLabel) {
          return (
            <li key={item.label}>
              <div className="group -mx-2 flex items-center gap-2 rounded-xl px-2 transition-colors duration-200 hover:bg-default/60">
                <Link
                  href={item.href}
                  aria-label={item.ariaLabel}
                  className="flex w-full min-w-0 flex-1 items-center gap-2.5 py-2 text-[13px] leading-snug text-muted no-underline outline-none transition-colors duration-200 hover:text-foreground hover:no-underline focus-visible:underline xl:text-sm"
                >
                  <Icon
                    className="size-4 shrink-0 text-muted/80 transition-colors duration-200 group-hover:text-accent"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">{item.label}</span>
                </Link>
                <CopyButton
                  value={item.label}
                  label={item.copyLabel}
                  className="-me-1 size-6 min-w-6"
                />
              </div>
            </li>
          );
        }

        return (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-label={item.ariaLabel}
              {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group -mx-2 flex w-auto items-center gap-2.5 rounded-xl px-2 py-2 text-[13px] leading-snug text-muted no-underline outline-none transition-colors duration-200 hover:bg-default/60 hover:text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:text-sm"
            >
              <Icon
                className="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-accent"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">{item.label}</span>
              {item.external ? (
                <ArrowUpRight
                  className="ms-auto size-3.5 shrink-0 opacity-60"
                  aria-hidden="true"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ProfilePanel({ compact }) {
  return (
    <aside
      aria-label="Profile and contact information"
      className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-y-auto bg-background px-5 py-7 lg:flex xl:w-80 xl:px-8 xl:py-8"
    >
      <div
        aria-hidden={!compact}
        className={cn(
          'overflow-hidden transition-[max-height,opacity,margin] duration-500 ease-out motion-reduce:transition-none',
          compact ? 'mb-5 max-h-48 opacity-100 xl:mb-6' : 'mb-0 max-h-0 opacity-0'
        )}
      >
        <ProfileAvatar size="compact" decorative />

        <div className="mt-4">
          <p className="font-display text-base font-semibold tracking-tight text-foreground xl:text-lg">
            {profileName}
          </p>
          <p className="mt-1 text-xs text-muted xl:text-sm">{profileTagline}</p>
        </div>

        <div aria-hidden="true" className="mt-5 h-px w-full shrink-0 bg-separator/80 xl:mt-6" />
      </div>

      <ProfileLinkList />

      <div aria-hidden="true" className="my-5 h-px w-full shrink-0 bg-separator/80 xl:my-6" />

      <ResearchInterests />

      <div aria-hidden="true" className="my-5 h-px w-full shrink-0 bg-separator/80 xl:my-6" />

      <ResumeLinks />
    </aside>
  );
}

function MobileNav({ activeLink, onNavigate }) {
  return (
    <nav aria-label="Mobile primary">
      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeLink === item.link;

          return (
            <li key={item.link}>
              <Link
                href={item.link}
                onClick={() => onNavigate(item.link)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-sm font-medium no-underline outline-none transition-colors duration-200 hover:no-underline focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                  isActive
                    ? 'bg-accent-soft text-accent-soft-foreground'
                    : 'text-muted hover:bg-default/60 hover:text-foreground'
                )}
              >
                <Icon className="size-4.5 shrink-0" aria-hidden="true" />
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MobileNavDrawer({ state, activeLink, onNavigate }) {
  return (
    <Drawer.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen} variant="blur">
      <Drawer.Content placement="left">
        <Drawer.Dialog className="bg-background">
          <Drawer.CloseTrigger />
          <Drawer.Header className="flex-row items-center gap-3">
            <ProfileAvatar size="small" decorative />
            <div className="min-w-0">
              <Drawer.Heading className="font-display text-lg font-semibold tracking-tight text-foreground">
                {profileName}
              </Drawer.Heading>
              <p className="text-sm text-muted">{profileTagline}</p>
            </div>
          </Drawer.Header>
          <Drawer.Body className="flex flex-col gap-6">
            <MobileNav activeLink={activeLink} onNavigate={onNavigate} />

            <div className="border-t border-separator/70 pt-6">
              <p className="mb-2 px-1 text-xs font-medium uppercase tracking-wider text-muted">
                Contact
              </p>
              <ProfileLinkList />
            </div>

            <div className="border-t border-separator/70 pt-6">
              <ResearchInterests />
            </div>

            <div className="border-t border-separator/70 pt-6">
              <ResumeLinks onNavigate={state.close} />
            </div>
          </Drawer.Body>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  );
}

function ProfileNavigation({ compact, drawerState, activeLink, onNavigate }) {
  return (
    <>
      <ProfilePanel compact={compact} />
      <MobileNavDrawer
        state={drawerState}
        activeLink={activeLink}
        onNavigate={onNavigate}
      />
    </>
  );
}

export default ProfileNavigation;
