import React, { useState } from 'react';
import { Shirt } from 'lucide-react';
import './SafeImage.css';

export const SafeImage = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`safe-image-wrapper ${className}`}>
      {!src || hasError ? (
        <div className="safe-image-fallback" role="img" aria-label={alt}>
          <Shirt size={24} strokeWidth={1.25} aria-hidden="true" />
          <span className="safe-image-fallback-title">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          className="safe-image-img"
          style={{ objectPosition }}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
};
