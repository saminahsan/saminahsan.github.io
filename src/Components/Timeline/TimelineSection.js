import { Chip, Link, Typography, cn } from '@heroui/react';
import { ArrowUpRight, MapPin } from '@gravity-ui/icons';
import SectionHeading from '../SectionHeading/SectionHeading';

function getPeriodYear(period) {
  const match = String(period ?? '').match(/\b\d{4}\b/);
  return match ? match[0] : null;
}

function groupItemsByYear(items) {
  const groups = [];
  const groupsByYear = new Map();

  items.forEach((item) => {
    const year = getPeriodYear(item.period);

    if (!year) {
      groups.push({
        key: `item-${item.id}`,
        period: item.period,
        items: [item],
      });
      return;
    }

    const existing = groupsByYear.get(year);
    if (existing) {
      existing.items.push(item);
      return;
    }

    const group = { key: `year-${year}`, year, items: [item] };
    groupsByYear.set(year, group);
    groups.push(group);
  });

  return groups.map((group) => {
    if (group.items.length === 1) {
      return {
        key: group.key,
        period: group.items[0].period,
        items: group.items,
      };
    }

    const firstPeriod = group.items[0].period;
    const samePeriod = group.items.every((item) => item.period === firstPeriod);

    return {
      key: group.key,
      period: samePeriod ? firstPeriod : group.year,
      items: group.items,
    };
  });
}

function normalizeGroups(items) {
  if (!Array.isArray(items) || items.length === 0) return [];

  const isGrouped = items.every((entry) => entry && Array.isArray(entry.items));
  if (!isGrouped) return groupItemsByYear(items);

  return items
    .map((group, index) => {
      const groupItems = group.items.map((item) => ({
        ...item,
        period: item.period || group.period || group.year || '',
      }));
      if (!groupItems.length) return null;

      const year = String(
        group.year ?? getPeriodYear(group.period) ?? ''
      ).trim();
      const firstPeriod = groupItems[0].period;
      const samePeriod = groupItems.every((item) => item.period === firstPeriod);

      return {
        key: `group-${year || 'unknown'}-${index}`,
        year,
        period:
          groupItems.length === 1 || samePeriod
            ? firstPeriod
            : year || group.period || firstPeriod,
        items: groupItems,
      };
    })
    .filter(Boolean);
}

function ItemLocation({ item, className }) {
  if (!item.location) return null;

  return (
    <p
      className={cn(
        'ms-auto gap-1 text-sm leading-snug text-muted',
        className
      )}
    >
      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{item.location}</span>
    </p>
  );
}

function MetaChip({ item }) {
  if (!item.meta) return null;

  return (
    <span className="w-fit rounded-full border border-separator/80 bg-surface px-2.5 py-1 text-[11px] font-medium leading-none text-muted sm:text-xs">
      {item.meta}
    </span>
  );
}

function MetaLink({ item }) {
  if (!item.link) return null;

  return (
    <Link
      href={item.link}
      target="_blank"
      rel="noreferrer"
      className="gap-1 text-xs sm:text-sm"
    >
      {item.linkLabel ?? 'Details'}
      <Link.Icon className="size-3">
          <ArrowUpRight className="size-3" aria-hidden="true" />
      </Link.Icon>
    </Link>
  );
}

function TimelineEntry({ item }) {
  const hasMeta = Boolean(item.meta || item.link);
  const hasOrganization = Boolean(
    item.organization || item.publisher || item.department
  );
  const hasDetails = Boolean(
    item.description ||
      item.authors ||
      item.skills?.length ||
      item.keywords?.length ||
      item.bullets?.length
  );

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex min-w-0 flex-col gap-2.5 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-x-3 sm:gap-y-2.5">
        <div className="flex items-start justify-between gap-3 sm:contents">
          <h3 className="min-w-0 font-display text-base font-semibold leading-snug tracking-tight text-foreground sm:col-start-1 sm:row-start-1 sm:text-lg lg:text-xl">
            {item.title}
          </h3>

          {hasMeta ? (
            <div className="flex shrink-0 items-center gap-x-2 sm:hidden">
              <MetaChip item={item} />
              <MetaLink item={item} />
            </div>
          ) : null}
        </div>

        {hasOrganization || item.location ? (
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 sm:contents">
            {hasOrganization ? (
              <div className="contents sm:col-start-1 sm:row-start-2 sm:flex sm:min-w-0 sm:flex-col">
                {item.organization || item.publisher ? (
                  <p className="order-1 text-sm leading-snug text-muted">
                    {item.organization ? (
                      item.organizationHref ? (
                        <Link
                          href={item.organizationHref}
                          target="_blank"
                          rel="noreferrer"
                          className="gap-1 text-foreground/90"
                        >
                          {item.organization}
                          <Link.Icon>
                            <ArrowUpRight
                              className="size-3"
                              aria-hidden="true"
                            />
                          </Link.Icon>
                        </Link>
                      ) : (
                        <span className="font-medium text-foreground/90">
                          {item.organization}
                        </span>
                      )
                    ) : null}

                    {item.organization && item.publisher ? (
                      <span aria-hidden="true" className="mx-1.5 text-muted/60">
                        ·
                      </span>
                    ) : null}

                    {item.publisher ? <span>{item.publisher}</span> : null}
                  </p>
                ) : null}

                {item.department ? (
                  <p className="order-3 w-full text-sm leading-snug text-muted">
                    {item.department}
                  </p>
                ) : null}
              </div>
            ) : null}

            <ItemLocation
              item={item}
              className="order-2 flex shrink-0 sm:hidden"
            />
          </div>
        ) : null}

        {hasMeta ? (
          <div
            className={cn(
              'hidden shrink-0 flex-col items-end gap-1.5 sm:col-start-2 sm:row-start-1 sm:flex',
              !item.location && 'sm:row-span-2'
            )}
          >
            <MetaChip item={item} />
            <MetaLink item={item} />
          </div>
        ) : null}

        <ItemLocation
          item={item}
          className="hidden shrink-0 justify-self-end sm:col-start-2 sm:row-start-2 sm:flex sm:self-start"
        />
      </div>

      {hasDetails ? (
        <div className="flex min-w-0 flex-col gap-2.5">
          {item.description ? (
            <p className="text-sm leading-relaxed text-muted">{item.description}</p>
          ) : null}

          {item.skills?.length ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {item.skills.map((skill) => (
                <Chip key={skill} size="sm" variant="soft" color="accent">
                  {skill}
                </Chip>
              ))}
            </div>
          ) : null}

          {item.authors ? (
            <p className="text-sm leading-relaxed text-muted">
              <span className="font-medium text-foreground/90">Authors: </span>
              {item.authors}
            </p>
          ) : null}

          {item.keywords?.length ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {item.keywords.map((keyword) => (
                <Chip key={keyword} size="sm" variant="soft" color="accent">
                  {keyword}
                </Chip>
              ))}
            </div>
          ) : null}

          {item.bullets?.length ? (
            <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
              {item.bullets.map((bullet, index) => (
                <li key={index} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 rounded-full bg-accent/70"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function TimelineGroup({ group, isFirst, isLast }) {
  const lineClass = isFirst ? 'top-[13px] bottom-0' : 'inset-y-0';

  return (
    <li className="relative pl-[1.375rem] sm:pl-[1.875rem]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex w-3.5 justify-center"
      >
        {lineClass ? (
          <span
            className={cn(
              'absolute left-1/2 w-px -translate-x-1/2 bg-separator',
              lineClass
            )}
          />
        ) : null}
        <span className="relative z-10 mt-1.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border border-accent bg-background ring-4 ring-accent-soft">
          <span className="size-1.5 rounded-full bg-linear-to-br from-blue-500 via-indigo-500 to-pink-500" />
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-x-4 lg:grid-cols-[10rem_minmax(0,1fr)]">
        <p className="hidden text-left text-xs font-medium leading-none text-muted sm:col-start-1 sm:row-start-1 sm:mt-1.5 sm:flex sm:h-3.5 sm:items-center sm:whitespace-nowrap lg:text-sm">
          {group.period}
        </p>

        <div
          className={cn(
            'min-w-0 sm:col-start-2 sm:row-start-1',
            !isLast && 'pb-8 sm:pb-10'
          )}
        >
          {group.items.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                index > 0 &&
                  'mt-6 border-t border-separator/70 pt-6 sm:mt-8 sm:pt-8'
              )}
            >
              {index === 0 ? (
                <div className="mb-2.5 flex items-start sm:hidden">
                  <span className="flex min-h-[26px] items-center text-[13px] font-medium leading-snug text-muted">
                    {group.period}
                  </span>
                </div>
              ) : null}

              <TimelineEntry item={item} />
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

function SubsectionHeading({ children }) {
  return (
    <div className="mb-7 border-y border-separator/80 py-4 sm:mb-9 sm:py-5">
      <Typography
        type="h3"
        weight="semibold"
        className="font-display text-sm leading-none tracking-tight text-foreground sm:text-base"
      >
        {children}
      </Typography>
    </div>
  );
}

function TimelineList({ items }) {
  const groups = normalizeGroups(items);

  return (
    <ol className="flex flex-col">
      {groups.map((group, index) => (
        <TimelineGroup
          key={group.key}
          group={group}
          isFirst={index === 0}
          isLast={index === groups.length - 1}
        />
      ))}
    </ol>
  );
}

function TimelineSection({
  id,
  title,
  description,
  items = [],
  subsections,
  footnote,
}) {
  const hasSubsections = Array.isArray(subsections) && subsections.length > 0;

  return (
    <section id={id} className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-6 py-14 sm:px-8 sm:py-16 lg:px-8 lg:py-20">
        <SectionHeading
          wrapperClassName={
            description ? 'mb-5 sm:mb-6' : 'mb-10 sm:mb-12'
          }
        >
          {title}
        </SectionHeading>

        {description ? (
          <p className="mb-10 max-w-5xl text-sm leading-relaxed text-muted sm:mb-12 sm:text-base">
            {description}
          </p>
        ) : null}

        {hasSubsections ? (
          <div className="flex flex-col gap-16 sm:gap-20">
            {subsections.map((subsection) => (
              <div key={subsection.id}>
                <SubsectionHeading>{subsection.title}</SubsectionHeading>
                <TimelineList items={subsection.items} />
              </div>
            ))}
          </div>
        ) : (
          <TimelineList items={items} />
        )}

        {footnote ? (
          <p className="mt-8 text-xs leading-relaxed text-muted">{footnote}</p>
        ) : null}
      </div>
    </section>
  );
}

export default TimelineSection;
