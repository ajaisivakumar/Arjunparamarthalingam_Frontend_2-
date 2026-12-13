type ImageTarget = Pick<HTMLImageElement, 'currentSrc' | 'src'> & {
  style: Pick<CSSStyleDeclaration, 'visibility'>;
};

export function hideFailedImage(image: ImageTarget) {
  image.style.visibility = 'hidden';
  console.warn('[PORTFOLIO] Image failed to load:', image.currentSrc || image.src);
}

export function showLoadedImage(image: ImageTarget) {
  image.style.visibility = 'visible';
}
