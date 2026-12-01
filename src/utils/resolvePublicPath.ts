// lysz210_profile/src/utils/resolvePublicUrl.ts
declare const __webpack_public_path__: string;

export default function resolvePublicUrl(path: string): string {
  const base = __webpack_public_path__.endsWith('/')
    ? __webpack_public_path__
    : `${__webpack_public_path__}/`;

  const cleanPath = path.replace(/^\/+/, '');
  return `${base}${cleanPath}`;
}
