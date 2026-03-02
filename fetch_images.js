const https = require('https');

https.get('https://edificioharmonia.com.br/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const matches = data.match(/<img[^>]+src="([^">]+)"/g);
    if (matches) {
      matches.forEach(m => {
        const src = m.match(/src="([^">]+)"/)[1];
        console.log(src);
      });
    } else {
      console.log('No images found');
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
