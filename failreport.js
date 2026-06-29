import fs from 'fs';

export async function generateFailReport(testInfo, error) {

    const report = `
 
Failure Analysis Report

Test Name:
${testInfo.title}

Status:
${testInfo.status}

Failure Reason:
${error.message}

Stack Trace:
${error.stack || 'Not Available'}

Suggested Root Cause:
Check Playwright Trace, Screenshot and Video.

Resolution:
Review locator, synchronization, network calls and application logs.

Generated On:
${new Date().toLocaleString()}
`;

    fs.writeFileSync('analysis.txt', report);

    console.log('analysis.txt created successfully');
}


