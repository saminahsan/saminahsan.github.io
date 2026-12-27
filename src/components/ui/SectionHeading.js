import { Typography, cn } from '@heroui/react';

function SectionHeading({ children, className, wrapperClassName }) {
  return (
    <div
      className={cn(
        'mb-12 flex flex-col items-start gap-3 text-left sm:mb-16',
        wrapperClassName
      )}
    >
      <span
        aria-hidden="true"
        className="h-1 w-12 rounded-full bg-accent"
      />
      <Typography
        type="h2"
        weight="semibold"
        className={cn(
          'font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl',
          className
        )}
      >
        {children}
      </Typography>
    </div>
  );
}

export default SectionHeading;
