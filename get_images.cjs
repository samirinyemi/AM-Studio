const https = require('https');

const urls = [
  'https://www.cosmos.so/e/2086050513',
  'https://www.cosmos.so/e/118750030',
  'https://www.cosmos.so/e/1473460403'
];

async function fetchOgImage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/i);
        if (match) {
          resolve(match[1]);
        } else {
          resolve('Not found');
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  for (const url of urls) {
    const img = await fetchOgImage(url);
    console.log(`${url} -> ${img}`);
  }
}

main();
