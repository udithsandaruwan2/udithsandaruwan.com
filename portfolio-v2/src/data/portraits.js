// Any image saved in src/portraits/ is picked up by file name: hero.webp fills the "hero" slot.
const files = import.meta.glob('../portraits/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const portraits = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
);
