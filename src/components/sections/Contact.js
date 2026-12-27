import React from 'react';
import { ButtonGroup, Chip, Link, cn } from '@heroui/react';
import { buttonVariants } from '@heroui/styles';
import {
  ArrowUpRight,
  CircleLink,
  Envelope,
  GraduationCap,
  Handset,
  LogoGithub,
  LogoLinkedin,
} from '@gravity-ui/icons';
import SectionHeading from '@/components/ui/SectionHeading';
import CopyButton from '@/components/ui/CopyButton';
import siteConfig from '@/content/site.json';

const { social } = siteConfig;

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: social.linkedin,
    icon: LogoLinkedin,
  },
   {
    label: 'GitHub',
    href: social.github,
    icon: LogoGithub,
  },
  {
    label: 'Google Scholar',
    href: social.googleScholar,
    icon: GraduationCap,
  },
  {
    label: 'ORCID iD',
    href: social.orcid,
    ariaLabel: `ORCID iD ${social.orcidId}`,
    icon: CircleLink,
  }
];

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto flex w-full max-w-5xl flex-col px-6 pb-10 pt-24 sm:px-8 sm:pt-28 lg:px-8 lg:pt-32">
        <SectionHeading wrapperClassName="mb-10 sm:mb-12">Get In Touch</SectionHeading>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div className="flex min-w-0 flex-col items-start gap-3">
            {social.emails.map((email) => (
              <ButtonGroup
                key={email.id}
                variant="outline"
                size="lg"
                className="h-auto w-full max-w-full lg:w-fit"
              >
                <Link
                  href={`mailto:${email.address}`}
                  aria-label={`Email Samin Ahsan (${email.label})`}
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'lg' }),
                    'h-auto min-h-11 min-w-0 flex-auto justify-start gap-2 self-stretch whitespace-normal py-2 pl-5 pr-3 text-left text-xs text-current no-underline hover:no-underline min-[360px]:text-sm sm:text-base'
                  )}
                >
                  <Envelope className="m-0 size-5 shrink-0" aria-hidden="true" />
                  <span className="flex min-w-0 flex-col gap-0.5 text-left">
                    <span className="text-[10px] font-medium uppercase leading-tight tracking-wider text-muted">
                      {email.label}
                    </span>
                    <span className="min-w-0 whitespace-normal break-all leading-snug">
                      {email.address}
                    </span>
                  </span>
                </Link>
                <CopyButton
                  value={email.address}
                  label="email"
                  variant="outline"
                  size="lg"
                  separator
                  className="h-auto min-h-11 w-10 min-w-10 self-stretch px-0 text-current"
                />
              </ButtonGroup>
            ))}

            <ButtonGroup
              variant="outline"
              size="lg"
              className="h-auto w-full max-w-full lg:w-fit"
            >
              <Link
                href={`tel:${social.phone}`}
                aria-label={`Call Samin Ahsan at ${social.phone}`}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-auto min-h-11 min-w-0 flex-auto justify-start gap-2 self-stretch whitespace-normal py-2 pl-5 pr-3 text-left text-xs text-current no-underline hover:no-underline min-[360px]:text-sm sm:text-base md:min-h-10'
                )}
              >
                <Handset className="m-0 size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 whitespace-normal break-all text-left">{social.phone}</span>
              </Link>
              <CopyButton
                value={social.phone}
                label="phone number"
                variant="outline"
                size="lg"
                separator
                className="h-auto min-h-11 w-10 min-w-10 self-stretch px-0 text-current md:min-h-10"
              />
            </ButtonGroup>
          </div>

          <div className="flex min-w-0 flex-wrap content-start items-center gap-x-2.5 gap-y-3 sm:gap-x-4 sm:gap-y-4">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.ariaLabel}
                  className="inline-flex w-fit items-center gap-1 whitespace-nowrap text-xs font-medium text-foreground underline decoration-muted/60 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:gap-1.5 sm:text-sm"
                >
                  <Icon className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="size-3 shrink-0 opacity-70 sm:size-3.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <footer className="mt-24 flex flex-col items-center gap-3 border-t border-separator pt-8 text-sm text-muted sm:mt-32">
          <p className="flex flex-wrap items-center justify-center gap-1 text-muted">
            Built by <b>Samin Ahsan</b>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-muted">
            <span>Using</span>
            <Link
              href="https://nextjs.org/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 no-underline hover:no-underline"
            >
              <Chip color="accent" variant="soft" size="sm">
                Next.js
              </Chip>
              
            </Link>
            <span>&amp;</span>
            <Link
              href="https://www.heroui.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 no-underline hover:no-underline"
            >
              <Chip color="accent" variant="soft" size="sm">
                HeroUI
              </Chip>
            </Link>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
