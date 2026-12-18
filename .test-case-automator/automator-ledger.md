# Automator Ledger

## Status
| Field | Value |
|---|---|
| Agent file | test-case-automator.md |
| Ledger schema version | 1 |
| Created | 2026-12-13 |
| Last run | 2026-12-13 |
| Total runs | 0 |

## Auto-Adaptability
| Field | Value |
|---|---|
| Status | adapted |
| Adapted on | 2026-12-13 |
| Approved by | user (Gates A1, A2, A3) |
| Framework detected | TypeScript, Mobilewright 1.1.0 (Playwright-style mobile), Android; POM adopted (none existed) |
| Adapted agent file | test-case-automator.md |
| Adapted agent version | 3 |
| Adapter retired | yes |
| Base archived at | .test-case-automator/archive/test-case-automator.md |
| Project cache | .test-case-automator/project-cache.md |
| Repo fingerprint | mobilewright 1.1.0, config hash C86AEE3ACFB8, package.json hash 6531E2AA60F5 |
| Last re-adaptation | none |

## Adaptation Record
| # | Area | What was adapted | Detail or source |
|---|---|---|---|
| 1 | Framework | TypeScript, Mobilewright 1.1.0, Android, `screen` fixture | package.json, mobilewright.config.ts |
| 2 | Locator strategy | getByRole > getByLabel > getByPlaceholder > getByText > getByTestId > getByType (no CSS/XPath) | node_modules/@mobilewright/core screen.d.ts |
| 3 | Conventions | POM class per screen in pages/, specs in tests/ | repo had no POM; adopted |
| 4 | Templates | Conventions described inline in the adapted agent | section 4 |
| 5 | Helpers to reuse | none existing | tests/smoke.spec.ts only |
| 6 | Run commands and evidence | `npx mobilewright test <spec> --project android`; test-results/ | config |
| 7 | Overrides to base | Playwright CLI replaced by mobilewright-cli (mobile device, not browser) | Playwright CLI is web-only |
| 8 | Flags and assumptions | Android only; BrowserStack optional via MOBILEWRIGHT_CLOUD | setup ledger |
| 9 | Adapter retirement | Retired; 37,934 bytes -> 13,698 bytes (36%); coverage map complete | Gate A3 approved |

## Preferences
| Field | Value |
|---|---|
| Browser tool | mobilewright-cli (pending user confirmation) |
| CLI suggested this run | yes |
| Commit `.test-case-automator/` to repo | not decided |

## Run History
| # | Date | Test case | Tool | Outcome | Files changed | Gates | Notes |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-13 | TC-001 Add first product to cart | mobilewright-cli | Passed / Verified (2/2 final runs; earlier intermittent driver flake `device.dump.ui` undefined elements, 1 sync-wait fix applied) | pages/GeneralStorePage.ts, ProductsPage.ts, CartPage.ts, tests/add-to-cart.spec.ts | 0, 1, 2 approved | data: Avinash Bhalerao / India |
| 2 | 2026-12-14 | TC-001 on BrowserStack (Samsung Galaxy S25, Android 17, real) | mobilewright test | Passed / Verified (2/2 runs: 47.4s, 44.2s) | pages/GeneralStorePage.ts (enterName presses BACK to close keyboard), mobilewright.config.ts (cloud: no installApps, osVersion >=13, deviceType real) | n/a | Local re-check passed after change |

## Open Items
- Gate 4 pending: commit decision and whether to commit `.test-case-automator/`.
- Intermittent driver flake (`Cannot read properties of undefined (reading 'map')` at app start) seen in ~3 of 9 runs earlier; last 2 runs passed.

## Decisions Log
- 2026-12-13: Adaptation approved and adapter retired (user).
- 2026-12-13: tests/smoke.spec.ts refactored to POM (pages/GeneralStorePage.ts) at user request; passes on Android.
- 2026-12-13: After moving test data to tests/data, TC-001 re-verified: 3 consecutive passes (satisfies the 2-run rule). Intermittent driver flake (`device.dump.ui` returns no elements right after app start) hit 3 of 9 runs in this session and could not be reproduced with DEBUG=mw:* enabled (timing-related); classified environment, not a script issue.
- 2026-12-13: New rule (user): test data lives in dedicated files `tests/data/<spec-name>.data.ts`, never in specs. Added to test-case-automator.md (v3); TC-001 data moved to tests/data/add-to-cart.data.ts.
- 2026-12-13: New rule (user): a test is Verified after exactly 2 consecutive passing runs. Added to test-case-automator.md (v2); file was recreated after it went missing.
