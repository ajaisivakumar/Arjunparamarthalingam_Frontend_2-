import { afterEach, describe, expect, it, vi } from 'vitest';
import { hideFailedImage, showLoadedImage } from './imageFallback';

describe('image fallback handlers', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('hides a failed image without removing its layout space and logs its source', () => {
    const image = {
      currentSrc: '/images/missing.webp',
      src: '/images/missing.webp',
      style: { visibility: 'visible' as const },
    };
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    hideFailedImage(image);

    expect(image.style.visibility).toBe('hidden');
    expect(warning).toHaveBeenCalledWith(
      '[PORTFOLIO] Image failed to load:',
      '/images/missing.webp'
    );
  });

  it('shows an image again after a later successful load', () => {
    const image = {
      currentSrc: '/images/recovered.webp',
      src: '/images/recovered.webp',
      style: { visibility: 'hidden' as const },
    };

    showLoadedImage(image);

    expect(image.style.visibility).toBe('visible');
  });
});
