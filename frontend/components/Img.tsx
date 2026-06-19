'use client';

import { useState } from 'react';

/**
 * <img> that transparently retries on a failed load (LoremFlickr can be
 * flaky on the first hit). Adds a cache-busting param and re-requests up to
 * twice before giving up.
 */
export function Img({
  src,
  alt = '',
  className,
  ...rest
}: {
  src: string;
  alt?: string;
  className?: string;
  [key: string]: any;
}) {
  const [url, setUrl] = useState(src);
  const [tries, setTries] = useState(0);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      className={className}
      onError={() => {
        if (tries < 3) {
          const next = tries + 1;
          setTries(next);
          setUrl(`${src}${src.includes('?') ? '&' : '?'}r=${next}`);
        }
      }}
      {...rest}
    />
  );
}
