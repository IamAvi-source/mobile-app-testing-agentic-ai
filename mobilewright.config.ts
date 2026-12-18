import 'dotenv/config';
import { defineConfig, type MobilewrightConfig } from 'mobilewright';
import { browserStackDriver } from '@browserstack/mobilewright';

const config: MobilewrightConfig = {
  testDir: './tests',
  timeout: 60_000,
  projects: [
    {
      name: 'android',
      use: {
        platform: 'android',
        bundleId: 'com.androidsample.generalstore',
        installApps: ['./builds/General-Store.apk'],
      },
    },
  ],
};

if (process.env.MOBILEWRIGHT_CLOUD === 'browserstack') {
  if (process.env.BROWSERSTACK_USERNAME && process.env.BROWSERSTACK_ACCESS_KEY) {
    config.driver = browserStackDriver({
      app: './builds/General-Store.apk',
      project: 'Agentic Mobile Setup',
    });
    // The app is uploaded at session start via `app`, so a mid-session install is not needed
    const { installApps, ...cloudUse } = config.projects[0].use ?? {};
    config.projects[0].use = {
      ...cloudUse,
      osVersion: '>=13',
      deviceType: 'real',
    };
  }
}

export default defineConfig(config);
