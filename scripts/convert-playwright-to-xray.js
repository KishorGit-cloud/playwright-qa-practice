
const fs = require('fs');

// Read the Playwright JSON report
const reportPath = 'test-results/playwright-report.json';
const report = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));

// Prepare Xray test results
const results = [];

function extractTests(suites) {
  for (const suite of suites) {
    if (suite.specs) {
      for (const spec of suite.specs) {
        const title = spec.title;

        // Extract Jira test key, e.g. SCRUM-12
        const match = title.match(/(SCRUM-\d+)/);

        if (!match) continue;

        const testKey = match[1];
        const test = spec.tests?.[0];

        if (!test) continue;

        const resultsList = test.results || [];
        const failed = resultsList.some(
          result => result.status === 'failed' || result.status === 'timedOut'
        );

        const status = failed ? 'FAILED' : 'PASSED';

        results.push({
          testKey,
          status,
          comment: `Automated using Playwright - ${title}`
        });
      }
    }

    if (suite.suites) {
      extractTests(suite.suites);
    }
  }
}

extractTests(report.suites);

// Create the Xray import JSON
const xrayResults = {
  testExecutionKey: 'SCRUM-21',
  tests: results
};

fs.writeFileSync(
  'test-data/xray-results.json',
  JSON.stringify(xrayResults, null, 2)
);

console.log(`Converted ${results.length} Playwright tests into Xray results.`);
console.log('Output: test-data/xray-results.json');
