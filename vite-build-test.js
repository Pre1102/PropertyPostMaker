import { build } from 'vite';
import fs from 'fs';

async function run() {
  try {
    console.log("Starting programmatic Vite Build...");
    await build({
      logLevel: 'silent',
    });
    console.log("Vite Build Succeeded!");
  } catch (err) {
    console.error("Vite Build Crashed!");
    let errorDetail = "";
    if (err instanceof Error) {
      errorDetail = `Error Name: ${err.name}\nError Message: ${err.message}\nStack Trace:\n${err.stack}`;
    } else {
      errorDetail = JSON.stringify(err, null, 2);
    }
    fs.writeFileSync('build-log-native.txt', errorDetail, 'utf8');
    process.exit(1);
  }
}

run();
