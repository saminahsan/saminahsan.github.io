import { useState } from 'react';
import { Avatar, cn } from '@heroui/react';
import siteConfig from '../config/site.json';

const FALLBACK_PORTRAIT_SRC = '/images/self-portrait.jpg';

function getDriveFileId(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'drive.google.com') {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (fileMatch) return fileMatch[1];
      return parsed.searchParams.get('id');
    }

    if (host === 'lh3.googleusercontent.com') {
      const fileMatch = parsed.pathname.match(/^\/d\/([^/=]+)/);
      if (fileMatch) return fileMatch[1];
    }
  } catch {
    return null;
  }

  return null;
}

function getPortraitSrc(url) {
  const value = typeof url === 'string' ? url.trim() : '';
  if (!value) return FALLBACK_PORTRAIT_SRC;

  const id = getDriveFileId(value);
  if (!id) return value;

  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1000`;
}

const configuredPortraitSrc = getPortraitSrc(siteConfig.portrait);

const AVATAR_VARIANTS = {
  hero: {
    root: 'size-56 shadow-lg shadow-accent/20 sm:size-64',
    radius: '2.5rem',
    fallback: 'text-[4rem] sm:text-[4.75rem]',
  },
  compact: {
    root: 'size-14',
    radius: '9999px',
    fallback: 'text-lg',
  },
  small: {
    root: 'size-10 shadow-md shadow-accent/20',
    radius: '9999px',
    fallback: 'text-sm',
  },
  nav: {
    root: 'size-5 shadow-sm shadow-accent/20 min-[360px]:size-6',
    radius: '9999px',
    fallback: 'text-[9px] min-[360px]:text-[10px]',
  },
};

function ProfileAvatar({ size = 'hero', decorative = false, className, ...props }) {
  const variant = AVATAR_VARIANTS[size] ?? AVATAR_VARIANTS.hero;
  const [portraitFailed, setPortraitFailed] = useState(false);
  const portraitSrc = portraitFailed ? FALLBACK_PORTRAIT_SRC : configuredPortraitSrc;

  const handlePortraitStatus = (status) => {
    if (status === 'error' && configuredPortraitSrc !== FALLBACK_PORTRAIT_SRC) {
      setPortraitFailed(true);
    }
  };

  return (
    <Avatar
      {...props}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : siteConfig.name}
      aria-hidden={decorative ? 'true' : undefined}
      className={cn('shrink-0', variant.root, className)}
      style={{ '--avatar-radius': variant.radius }}
    >
      <Avatar.Image
        key={portraitSrc}
        src={portraitSrc}
        alt={decorative ? '' : siteConfig.name}
        className="object-cover"
        onLoadingStatusChange={handlePortraitStatus}
      />
      <Avatar.Fallback
        aria-hidden="true"
        className={cn(
          'bg-linear-to-br from-blue-600 via-indigo-500 to-pink-500 font-display font-semibold tracking-tight text-white',
          variant.fallback
        )}
      >
        SA
      </Avatar.Fallback>
    </Avatar>
  );
}

export default ProfileAvatar;
