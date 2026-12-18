# How to run the tests

Run all commands from the project root in PowerShell.

## Local (Android emulator)

1. Start the emulator (`Pixel_10_Pro_XL`) and check `adb devices` lists it.
2. Run:

```powershell
npx mobilewright test tests/add-to-cart.spec.ts --project android
```

## BrowserStack (real device)

1. Ensure `.env` has `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY`.
2. Run:

```powershell
$env:MOBILEWRIGHT_CLOUD='browserstack'; npx mobilewright test tests/add-to-cart.spec.ts --project android
```

Results: App Automate dashboard (https://app-automate.browserstack.com/dashboard), build `mobilewright-run`.

Go back to local in the same window: `Remove-Item Env:MOBILEWRIGHT_CLOUD`

## Other

- All tests: `npx mobilewright test --project android`
- HTML report: `npm run mobile:report`
- Known local flake: `Cannot read properties of undefined (reading 'map')` on the first step. Re-run.
