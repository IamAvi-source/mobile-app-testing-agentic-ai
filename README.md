# Agentic Mobile Setup

Mobile UI automation project using Mobilewright and Playwright-style tests.

## Guided setup

For a complete, interactive setup, follow [mobilewright-setup.md](./mobilewright-setup.md). It guides you through choosing the CLI, MCP, or test-framework workflow; selecting local or cloud devices; checking prerequisites; configuring the project; and verifying a smoke test.

To use it with a coding agent, provide `mobilewright-setup.md` as context or agent instructions and ask:

> Set up Mobilewright using this file.

The guide asks before global installs, changes outside the project, or paid cloud runs. Add provider credentials to your local `.env` only; never commit that file.

## Manual setup

### Prerequisites

- Node.js 22.12 or newer and npm
- For local Android testing: Android Studio and SDK, Java 11 or newer, and `adb`
- An Android emulator running or a connected Android device
- The Android app APK used by this project

### Install dependencies

```bash
git clone https://github.com/IamAvi-source/mobile-app-testing-agentic-ai.git
cd mobile-app-testing-agentic-ai
npm ci
```

### Add the Android app

The test configuration expects the APK at `builds/General-Store.apk`. Create the `builds/` directory and place your APK there. App binaries are excluded from Git, so you need to supply this file locally.

### Configure cloud credentials (optional)

For the BrowserStack configuration, copy `.env.example` to `.env`, then fill in `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY`. Set `MOBILEWRIGHT_CLOUD=browserstack` to select BrowserStack. Keep `.env` local and do not share its values.

The current test configuration uses local Android by default. Other cloud providers require configuration; see the provider sections in [mobilewright-setup.md](./mobilewright-setup.md).

### Check and run

Start your emulator or connect your device, then run:

```bash
npx mobilewright doctor
npx mobilewright devices
npx mobilewright test --project android
```

The project also includes a VS Code MCP configuration at `.vscode/mcp.json`. If you use Mobilewright through MCP, reload VS Code after enabling the server.

For more test-running details, see [RUN-TESTS.md](./RUN-TESTS.md).
