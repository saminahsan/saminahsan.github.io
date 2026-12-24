import React from 'react';
import Image from 'next/image';
import { Card, Chip, Link, cn } from '@heroui/react';
import { buttonVariants } from '@heroui/styles';
import { LogoGithub } from '@gravity-ui/icons';

function ProjectTile({ title, description, tech, link, image }) {
  return (
    <Card className="group flex h-full w-full flex-col gap-0 overflow-hidden rounded-3xl border border-separator bg-surface p-0 shadow-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-overlay">
      <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-surface-secondary">
        <Image
          src={image}
          alt={`${title} screenshot`}
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top grayscale transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7 lg:p-8">
        <Card.Header className="gap-2">
          <div className="flex items-start justify-between gap-3">
            <Card.Title className="min-w-0 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {title}
            </Card.Title>
            <Link
              href={link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} on GitHub`}
              className={cn(
                buttonVariants({
                  variant: 'secondary',
                  size: 'sm',
                  isIconOnly: true,
                }),
                'shrink-0'
              )}
            >
              <LogoGithub className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Card.Description className="text-sm leading-relaxed text-muted">
            {description}
          </Card.Description>
        </Card.Header>

        <div
          aria-hidden="true"
          className="h-px w-10 bg-linear-to-r from-blue-500 via-indigo-500 to-pink-500"
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {tech.map((item) => (
            <Chip key={item} size="sm" variant="soft" color="default">
              {item}
            </Chip>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default ProjectTile;
