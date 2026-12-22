
import { readFileSync } from 'node:fs';

const baseUrl = 'https://xray.cloud.getxray.app/api/v2';

// Read credentials from environment variables
const clientId = process.env.XRAY_CLIENT_ID;
const clientSecret = process.env.XRAY_CLIENT_SECRET;

if (!clientId || !clientSecret) {
  throw new Error('Xray credentials are missing from environment variables');
}

// Step 1: Authenticate with Xray
const authResponse = await fetch(`${baseUrl}/authenticate`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'text/plain'
  },
  body: JSON.stringify({
    client_id: clientId,
    client_secret: clientSecret
  })
});

if (!authResponse.ok) {
  throw new Error(`Authentication failed: HTTP ${authResponse.status}`);
}

const token = await authResponse.json();

// Step 2: Read the prepared test results
const results = JSON.parse(
  readFileSync('test-data/xray-results.json', 'utf8')
);

// Safety check
if (results.testExecutionKey !== 'SCRUM-21') {
  throw new Error('Unexpected Test Execution key. Import cancelled.');
}

// Step 3: Import results into Xray
const importResponse = await fetch(
  `${baseUrl}/import/execution`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(results)
  }
);

// Step 4: Display the response
const responseText = await importResponse.text();

if (!importResponse.ok) {
  console.log('Xray import failed. HTTP status:', importResponse.status);
  console.log(responseText);
  process.exit(1);
}

console.log('Xray import completed successfully!');
console.log('Target Test Execution: SCRUM-21');
console.log('Response:', responseText);
