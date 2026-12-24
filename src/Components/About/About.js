import { Link, Typography } from '@heroui/react';
import { buttonVariants } from '@heroui/styles';
import siteConfig from '../../config/site.json';
import ProfileAvatar from '../ProfileAvatar';

const { name, tagline, bio } = siteConfig;

function About() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-svh scroll-mt-20 flex-col justify-center overflow-hidden py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[34rem] w-[52rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/15 blur-3xl dark:bg-accent/20" />
        <div className="absolute -left-24 top-1/3 size-72 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute -right-24 top-1/4 size-72 rounded-full bg-pink-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-separator)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-separator)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-45 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,black,transparent)]" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-5 px-6 text-left sm:gap-6 sm:px-8 lg:px-8">
        <ProfileAvatar size="hero" />

        <span
          aria-hidden="true"
          className="h-1 w-14 rounded-full bg-linear-to-r from-blue-500 via-indigo-500 to-pink-500"
        />

        <Typography
          type="h1"
          weight="bold"
          className="font-display text-4xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl"
        >
          Hi! I'm {name}
        </Typography>

        <Typography
          type="h2"
          weight="semibold"
          className="bg-linear-to-r from-blue-600 via-indigo-600 to-pink-600 bg-clip-text font-display text-3xl leading-tight tracking-tight text-transparent dark:from-sky-400 dark:via-indigo-400 dark:to-fuchsia-400 sm:text-4xl lg:text-5xl"
        >
          {tagline}
        </Typography>

        {bio ? (
          <Typography
            type="body"
            className="max-w-5xl text-left text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {bio}
          </Typography>
        ) : null}
      </div>
    </section>
  );
}

export default About;
