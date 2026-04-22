import https from 'https';

https.get('https://saavn.dev/api/search/songs?query=punjabi', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log('Success:', parsed.success);
      console.log('First song name:', parsed.data.results[0].name);
    } catch (e) {
      console.error('Error parsing:', e.message);
    }
  });
}).on('error', (err) => {
  console.error('Error:', err.message);
});
