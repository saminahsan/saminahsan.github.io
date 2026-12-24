'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, ButtonGroup, cn } from '@heroui/react';
import { Check, Copy } from '@gravity-ui/icons';

async function copyToClipboard(text) {
  if (!navigator.clipboard?.writeText) return false;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function CopyButton({
  value,
  label = 'email',
  className = 'size-7 min-w-7',
  variant = 'ghost',
  size = 'sm',
  separator = false,
}) {
  const [copied, setCopied] = useState(false);
  const resetTimeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(resetTimeoutRef.current);
  }, []);

  const handlePress = async () => {
    const didCopy = await copyToClipboard(value);
    if (!didCopy) return;

    setCopied(true);
    clearTimeout(resetTimeoutRef.current);
    resetTimeoutRef.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Button
      isIconOnly
      size={size}
      variant={variant}
      aria-label={copied ? `Copied ${value}` : `Copy ${value}`}
      title={copied ? 'Copied!' : `Copy ${label}`}
      onPress={handlePress}
      className={cn(
        'shrink-0 text-muted hover:text-foreground',
        className,
        copied && 'text-success'
      )}
    >
      {separator ? <ButtonGroup.Separator /> : null}
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
    </Button>
  );
}

export default CopyButton;
