// Run after deploying your site to production:
// SITE_HOST=primewoodworks.pk INDEXNOW_KEY=primewoodworks-indexnow-key node scripts/submit-indexnow.mjs

const host = process.env.SITE_HOST || 'primewoodworks.pk';
const key = process.env.INDEXNOW_KEY || 'primewoodworks-indexnow-key';
const keyLocation = `https://${host}/${key}.txt`;

const paths = [
  '/',
  '/kitchen-cabinets',
  '/wardrobes-almari',
  '/wooden-doors',
  '/custom-furniture',
  '/wallpaper-pvc',
  '/ceiling-wall-panels',
  '/wood-polish-painting',
  '/home-interiors',
  '/about',
  '/contact',
  '/privacy-policy',
];

const urlList = paths.map((p) => `https://${host}${p}`);

async function submit() {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key,
      keyLocation,
      urlList,
    }),
  });

  console.log(`IndexNow status: ${response.status} ${response.statusText}`);
  if (!response.ok) {
    console.error(await response.text());
    process.exitCode = 1;
  }
}

submit().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exitCode = 1;
});
