import React from 'react';
import { Link, Surface, Tabs, Typography } from '@heroui/react';
import SectionHeading from '../SectionHeading/SectionHeading';
import TravelMap from './TravelMap';
import hobbiesConfig from '../../config/hobbies.json';

function HobbyHeader({ title, description }) {
  return (
    <div className="mb-6 flex flex-col gap-2 sm:mb-8">
      <Typography
        type="h3"
        weight="semibold"
        className="font-display text-xl leading-tight tracking-tight text-foreground sm:text-2xl"
      >
        {title}
      </Typography>
      {description ? (
        <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function TravelDetail({ hobby }) {
  const visited = hobby.visited ?? [];

  return (
    <div>
      <HobbyHeader title={hobby.title} description={hobby.description} />

      <TravelMap visited={visited} />

      <ul className="mt-5 flex flex-wrap gap-2">
        {visited.map((place) => (
          <li
            key={place.id}
            className="inline-flex items-center gap-2 rounded-full border border-separator/70 bg-background/40 py-1 pl-2.5 pr-3 text-xs font-medium text-foreground/90 sm:text-sm"
          >
            <span aria-hidden="true" className="text-base leading-none">
              {place.flag}
            </span>
            {place.country}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CollectionDetail({ hobby }) {
  const groups = hobby.groups ?? [];

  return (
    <div>
      <HobbyHeader title={hobby.title} description={hobby.description} />

      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <div key={group.title}>
            <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted sm:mb-4">
              <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
              {group.title}
            </h4>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {group.items.map((item, index) => {
                const entry = typeof item === 'string' ? { name: item } : item;

                return (
                  <li
                    key={`${entry.name}-${index}`}
                    className="rounded-2xl border border-separator/70 bg-background/40 px-4 py-3 transition-colors duration-200 hover:border-accent/30"
                  >
                    {entry.link ? (
                      <Link
                        href={entry.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium leading-snug text-foreground"
                      >
                        {entry.name}
                        <Link.Icon aria-hidden="true" />
                      </Link>
                    ) : (
                      <p className="text-sm font-medium leading-snug text-foreground/95">
                        {entry.name}
                      </p>
                    )}
                    {entry.note ? (
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {entry.note}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function HobbyDetail({ hobby }) {
  if (hobby.type === 'travel-map') {
    return <TravelDetail hobby={hobby} />;
  }

  return <CollectionDetail hobby={hobby} />;
}

function Hobbies() {
  const hobbies = hobbiesConfig.hobbies ?? [];

  return (
    <section id="hobbies" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-8 sm:py-28 lg:px-8 lg:py-32">
        <SectionHeading>Hobbies</SectionHeading>

        <Tabs className="w-full">
          <Tabs.ListContainer className="max-w-full">
            <Tabs.List aria-label="Hobbies" className="gap-1">
              {hobbies.map((hobby) => (
                <Tabs.Tab
                  key={hobby.id}
                  id={hobby.id}
                  className="whitespace-nowrap px-5"
                >
                  {hobby.label}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>

          {hobbies.map((hobby) => (
            <Tabs.Panel key={hobby.id} id={hobby.id} className="pt-1">
              <Surface
                variant="secondary"
                className="rounded-3xl border border-separator/80 p-5 sm:p-7 lg:p-8"
              >
                <HobbyDetail hobby={hobby} />
              </Surface>
            </Tabs.Panel>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

export default Hobbies;
