import { Link, Typography } from '@heroui/react';
import { buttonVariants } from '@heroui/styles';
import siteConfig from '@/content/site.json';
import ProfileAvatar from '@/components/ui/ProfileAvatar';

const { name, tagline, bio } = siteConfig;

function About() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-svh scroll-mt-20 flex-col justify-center overflow-hidden py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-separator)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-separator)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-45 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,black,transparent)]" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-5 px-6 text-left sm:gap-6 sm:px-8 lg:px-8">
        <ProfileAvatar size="hero" />

        <span
          aria-hidden="true"
          className="h-1 w-14 rounded-full bg-accent"
        />

        <Typography
          type="h1"
          weight="bold"
          className="font-display text-4xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl"
        >
          Hi! I'm {name}
        </Typography>

        <Typography
          className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl"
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
