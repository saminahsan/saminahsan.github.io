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
        className="h-1 w-12 rounded-full bg-linear-to-r from-blue-500 via-indigo-500 to-pink-500"
      />
      <Typography
        type="h2"
        weight="semibold"
        className={cn(
          'bg-linear-to-r from-blue-600 via-indigo-600 to-pink-600 bg-clip-text font-display text-3xl leading-tight tracking-tight text-transparent dark:from-sky-400 dark:via-indigo-400 dark:to-fuchsia-400 sm:text-4xl lg:text-5xl',
          className
        )}
      >
        {children}
      </Typography>
    </div>
  );
}

export default SectionHeading;
