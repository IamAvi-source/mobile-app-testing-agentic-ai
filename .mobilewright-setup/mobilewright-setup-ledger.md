# Mobilewright setup ledger

Last updated: 2026-12-13T17:29:18+05:30
Overall status: blocked
Setup file version/hash: CC0D1F77BA50FC9AA7098EDAE80949B146E4697B789152D8808B5BB265689D0A

## Choices
| Question | Answer |
|---|---|
| Driving mode | CLI primary, MCP fallback |
| Platforms | Android |
| Execution target | Local Android plus BrowserStack |
| MCP clients configured | GitHub Copilot in VS Code |
| App ids | Android package: com.androidsample.generalstore / APK: General-Store.apk |
| Package manager | npm |
| Existing package.json adjusted | yes (created) |

## Status
| # | Step | Status | Evidence / notes |
|---|---|---|---|
| 1 | Environment detected (OS, Node >= 22.12, npm) | done | Windows; Node v22.18.0; npm 10.9.3; Java 21.0.5; adb 37.0.3; ANDROID_HOME=C:\SDKTools; emulator-5554 visible |
| 2 | Questions answered | done | CLI primary/MCP fallback; Android; local Android plus BrowserStack; VS Code MCP fallback; TypeScript; package com.androidsample.generalstore; APK General-Store.apk |
| 3 | Prerequisites (Android Studio/SDK/adb/JDK, or Xcode, or cloud account) | done | Android SDK, ADB, JDK 21, and emulator available |
| 4 | `mobilewright` and `@mobilewright/test` installed | done | mobilewright 1.1.0; @mobilewright/test 1.1.0; dotenv 18.0.10 |
| 5 | Cloud driver installed (if any) | done | @browserstack/mobilewright 0.2.0 |
| 6 | `mobilewright-cli` installed (if chosen) | done | @mobilewright/cli 1.1.0 |
| 7 | MCP registered, client restarted (if chosen) | blocked | `.vscode/mcp.json` written; VS Code must reload/restart |
| 8 | `mobilewright.config.ts` created or merged | done | BrowserStack/local selector config created |
| 9 | `.env.example` created, `.env` ignored by git | blocked | `.env.example` created and `.env` rule added; user `.env` not created |
| 10 | Credentials present in `.env` (names only) | blocked | `.env` missing; BrowserStack username/access key and selector required |
| 11 | App binary present (`.apk` / `.ipa`) | done | builds/General-Store.apk; package com.androidsample.generalstore |
| 12 | `mobilewright doctor` | done | ready; 15 pass, 2 Windows warnings, 0 errors |
| 13 | Device or emulator visible | done | Pixel_10_Pro_XL; emulator-5554 online |
| 14 | CLI check (`devices`, `launch`, `snapshot`) | done | devices, launch, and snapshot passed |
| 15 | MCP check (`mobile_list_available_devices`, screenshot) | blocked | awaiting VS Code reload; MCP tools not exercised |
| 16 | Smoke test passes | done | 1 Android smoke test passed |

## Installed versions
| Package or tool | Version |
|---|---|
| node | v22.18.0 |
| npm | 10.9.3 |
| Java | 21.0.5 |
| adb | 37.0.3 |
| ANDROID_HOME | C:\SDKTools |
| mobilewright | |
| @mobilewright/test | |
| @mobilewright/cli | 1.1.0 |
| @mobilewright/mcp or @mobilenext/mobile-mcp | pending; VS Code config uses @mobilewright/mcp@latest |
| cloud driver | @browserstack/mobilewright 0.2.0 |

## Files created or changed
- `.mobilewright-setup/mobilewright-setup-ledger.md`: setup ledger

## Credentials and files checklist (names only, never values)
| Item | Status |
|---|---|
| BROWSERSTACK_USERNAME / BROWSERSTACK_ACCESS_KEY | missing |
| MOBILENEXT_API_KEY | n/a |
| SAUCE_USERNAME / SAUCE_ACCESS_KEY | n/a |
| Android .apk | found at General-Store.apk; package com.androidsample.generalstore |
| iOS .ipa / .app | n/a |

## Open items (what the user must do next)
- [ ] Create `.env`, fill BrowserStack username/access key, and set `MOBILEWRIGHT_CLOUD=browserstack`
- [ ] Reload/restart VS Code to activate the MCP fallback
- [ ] Optionally run a BrowserStack session after credentials are approved

## History log (newest last, append only)
- 2026-12-13T17:29:18+05:30: Initial setup run; environment detection started
- 2026-12-13T17:29:18+05:30: Choices set: CLI primary/MCP fallback, Android, local plus BrowserStack, VS Code MCP, TypeScript
- 2026-12-13T17:29:18+05:30: APK detected and package read as com.androidsample.generalstore
- 2026-12-13T17:29:18+05:30: npm project, dependencies, BrowserStack driver, global CLI, folders, config, env template, gitignore, and VS Code MCP config created
- 2026-12-13T17:29:18+05:30: Doctor ready; CLI devices/launch/snapshot passed; local Android smoke test passed
- 2026-12-13T17:29:18+05:30: BrowserStack setup blocked because `.env` was not created
