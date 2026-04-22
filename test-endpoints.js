const https = require('https');

const endpoints = [
  'https://saavn.dev/api/search/songs?query=punjabi',
  'https://jiosaavn-api-privatecvc2.vercel.app/search/songs?query=punjabi',
  'https://jiosaavn-api-v3.vercel.app/search/all?query=punjabi'
];

endpoints.forEach(url => {
  https.get(url, (res) => {
    let data = '';
    res.on('data', (c) => data += c);
    res.on('end', () => {
      try {
        const parsed = JSON.parse(data);
        console.log(`Success on ${url} - Status: ${res.statusCode} - Data length: ${data.length}`);
      } catch (e) {
        console.log(`Failed parsing JSON on ${url} - Status: ${res.statusCode}`);
      }
    });
  }).on('error', (e) => console.log(`Error on ${url} - ${e.message}`));
});
