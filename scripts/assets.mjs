import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
const symbol = readFileSync('public/symbol.svg', 'utf8');
mkdirSync('public/licenses', { recursive: true });
for (const font of ['ubuntu', 'ubuntu-mono'])
  copyFileSync(
    `node_modules/@fontsource/${font}/LICENSE`,
    `public/licenses/${font}.txt`,
  );
const icon = (size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="#000"/><svg x="160" y="100" width="680" height="800" viewBox="240 160 770 940">${symbol.match(/<path[\s\S]*<\/svg>/)[0].replace('</svg>', '')}</svg></svg>`.replace(
    /<path/g,
    '<path fill="#00E89D"',
  );
for (const [file, size] of [
  ['favicon.png', 64],
  ['apple-touch-icon.png', 180],
])
  await sharp(Buffer.from(icon(size)))
    .png()
    .toFile(`public/${file}`);
const sizes = [16, 32, 48];
const buffers = await Promise.all(
  sizes.map((size) =>
    sharp(Buffer.from(icon(size)))
      .png()
      .toBuffer(),
  ),
);
const header = Buffer.alloc(6 + 16 * 3);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(3, 4);
let offset = header.length;
buffers.forEach((buffer, i) => {
  const p = 6 + i * 16;
  header[p] = sizes[i];
  header[p + 1] = sizes[i];
  header.writeUInt16LE(1, p + 4);
  header.writeUInt16LE(32, p + 6);
  header.writeUInt32LE(buffer.length, p + 8);
  header.writeUInt32LE(offset, p + 12);
  offset += buffer.length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...buffers]));
// Satori uses the locally distributed Ubuntu font for consistent wordmarks and social artwork.
const { ImageResponse } = await import('next/og.js');
const font = readFileSync(
  'node_modules/@fontsource/ubuntu/files/ubuntu-latin-400-normal.woff',
);
const logoUri = `data:image/svg+xml;base64,${Buffer.from(symbol).toString('base64')}`;
const e = (type, props, ...children) => ({
  type,
  props: { ...props, children: children.length === 1 ? children[0] : children },
});
const image = new ImageResponse(
  e(
    'div',
    {
      style: {
        width: '100%',
        height: '100%',
        background: '#000',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        padding: '65px 80px',
        fontFamily: 'Ubuntu',
        border: '1px solid #263c2d',
      },
    },
    e(
      'div',
      {
        style: { display: 'flex', alignItems: 'center', gap: 18, fontSize: 32 },
      },
      e('img', { src: logoUri, width: 44, height: 54 }),
      'TxWardKit',
    ),
    e(
      'div',
      {
        style: {
          display: 'flex',
          fontSize: 94,
          lineHeight: 1.03,
          letterSpacing: -5,
          marginTop: 65,
          flexDirection: 'column',
        },
      },
      'Inspect before',
      e('span', { style: { color: '#00e89d' } }, 'you sign.'),
    ),
    e(
      'div',
      {
        style: {
          display: 'flex',
          fontSize: 21,
          color: '#9caaa2',
          marginTop: 35,
        },
      },
      'Offline transaction inspection for Bitcoin and Ethereum.',
    ),
    e(
      'div',
      {
        style: {
          display: 'flex',
          marginTop: 'auto',
          paddingTop: 28,
          borderTop: '1px solid #263c2d',
          fontSize: 16,
          color: '#9caaa2',
        },
      },
      'TYPESCRIPT  /  MIT LICENSED  /  v0.1.0',
    ),
  ),
  {
    width: 1200,
    height: 630,
    fonts: [{ name: 'Ubuntu', data: font, weight: 400, style: 'normal' }],
  },
);
writeFileSync('public/og.png', Buffer.from(await image.arrayBuffer()));
for (const [name, color] of [
  ['logo-dark', '#f8fafc'],
  ['logo-light', '#0f172a'],
]) {
  const logo =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="100" viewBox="0 0 600 100"><svg width="75" height="92" y="4" viewBox="240 160 770 940">${symbol.match(/<path[\s\S]*<\/svg>/)[0].replace('</svg>', '')}</svg><text x="94" y="68" fill="${color}" font-family="Ubuntu,sans-serif" font-size="55" font-weight="700">TxWardKit</text></svg>`.replace(
      /<path/g,
      '<path fill="#00E89D"',
    );
  writeFileSync(`public/${name}.svg`, logo);
}
console.log(
  'Generated SVG wordmarks, symbol, PNG icons, ICO and Ubuntu social image.',
);
