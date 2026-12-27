import { Fragment } from 'react';
import siteConfig from '@/content/site.json';
import TimelineSection from '@/components/ui/TimelineSection';

const { researchInterests = [] } = siteConfig;

function formatInterests(items) {
  if (items.length <= 1) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function Authors({ authors }) {
  return authors.map((author, index) => {
    const isLast = index === authors.length - 1;
    const isSecondLast = index === authors.length - 2;
    const isSelf = /samin\s+ahsan/i.test(author);

    return (
      <Fragment key={`${author}-${index}`}>
        {isSelf ? (
          <b className="font-semibold text-foreground">{author}</b>
        ) : (
          author
        )}
        {isLast ? null : isSecondLast ? ' & ' : ', '}
      </Fragment>
    );
  });
}

function Research({ items = [] }) {
  const timelineItems = items.map((item) => ({
    ...item,
    authors: item.authors?.length ? <Authors authors={item.authors} /> : undefined,
  }));

  const description = researchInterests.length
    ? `My research interests include ${formatInterests(researchInterests)}.`
    : null;

  return (
    <TimelineSection
      id="research"
      title="Research"
      description={description}
      items={timelineItems}
      footnote="* = Equal contribution"
    />
  );
}

export default Research;
