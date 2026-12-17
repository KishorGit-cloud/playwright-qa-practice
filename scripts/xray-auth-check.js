
const response = await fetch(
  'https://xray.cloud.getxray.app/api/v2/authenticate',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'text/plain'
    },
    body: JSON.stringify({
      client_id: process.env.XRAY_CLIENT_ID,
      client_secret: process.env.XRAY_CLIENT_SECRET
    })
  }
);

if (!response.ok) {
  console.log('Xray authentication failed. HTTP status:', response.status);
  process.exit(1);
}

const token = await response.json();

if (typeof token !== 'string' || token.length === 0) {
  console.log('Authentication response did not contain a valid token.');
  process.exit(1);
}

console.log('Xray authentication successful!');
console.log('Bearer token received. Token is not displayed.');
