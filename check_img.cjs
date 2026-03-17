const https = require('https');
const sizeOf = require('image-size'); // wait, image-size might not be installed.
// Let's just fetch the first few bytes to see if it's a jpeg.
const url = 'https://cdn.cosmos.so/9bad0ea4-63ba-4fe6-9606-370588caf0d3?format=jpeg';

https.get(url, (res) => {
  console.log('Headers:', res.headers);
});
