const https = require('https');

const url = 'https://www.cosmos.so/e/2086050513';

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log(data.substring(0, 2000));
  });
});
