
import React, { useEffect, useState } from 'react';
import { Shirt } from 'lucide-react';
import { resolveImageSrc } from '../../utils/imageResolver';
import './SafeImage.css';

export const SafeImage = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  // Resolve the correct image URL
  const imageSrc = resolveImageSrc(src);

  // Reset image error when the source changes
  useEffect(() => {
    setHasError(false);
  }, [imageSrc]);

  return (
    <div className={`safe-image-wrapper ${className}`}>
      {!imageSrc || hasError ? (
        <div className="safe-image-fallback" role="img" aria-label={alt}>
          <Shirt size={24} strokeWidth={1.25} aria-hidden="true" />
          <span className="safe-image-fallback-title">{alt}</span>
        </div>
      ) : (
        <img
          src={imageSrc}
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
