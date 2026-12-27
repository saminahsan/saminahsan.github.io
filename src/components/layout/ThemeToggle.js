'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@heroui/react';
import { Moon, Sun } from '@gravity-ui/icons';

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <span aria-hidden="true" className="inline-block size-10 md:size-9" />;
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <Button
      isIconOnly
      variant="secondary"
      aria-label="Toggle color theme"
      className="max-[359px]:size-9"
      onPress={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
    </Button>
  );
}

export default ThemeToggle;
