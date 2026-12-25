# Testing and verification

The repository uses static checks, type-level consumer fixtures, and pure mapping tests. A separate [Playwright suite](#end-to-end-tests) covers the web gallery in a browser and runs only on request. Do not use a check that starts a server or exercises browser or native rendering as part of routine verification.

## Package checks

```sh
pnpm run build
pnpm run typecheck
pnpm run typecheck:fixtures
pnpm run verify:upstream
pnpm run verify:owned
pnpm run typecheck:baselines
pnpm run build:baselines
pnpm run lint
pnpm test
```

The fixtures use separate `react-native` and `browser` export conditions. They check shared props, root and subpath exports, platform-specific options, compound parts, ref targets, and rejected adapter-owned overrides. The Node tests cover loading state, shared Button/Chip variant semantics, complete owned provenance and import resolution, keyboard type and Typography mappings, baseline provenance integrity, and rejection of installed upstream resolution without rendering React components. Static stylesheet tests compile the web CSS and check the default accent, button interaction selectors, disabled guards, size and variant feedback, and reduced-motion rules without a browser. Run `build:baselines` after `build`, which cleans all generated output. `pnpm run check` includes both builds and all package static checks; see the [baseline validation record](../upstream/validation.md) for verification limits.

## Example and package checks

```sh
pnpm --filter heroui-example exec tsc --noEmit --customConditions browser
pnpm --filter heroui-example exec tsc --noEmit --customConditions react-native
pnpm --filter heroui-example exec expo config --json
pnpm pack --dry-run
```

Expo's `expo export --platform web|ios|android` can verify JavaScript bundling and module resolution. Those exports do not start a server, open a browser, compile native code, or verify component rendering. Package dry-run output should contain only the generated platform builds, styles, and package metadata allowed by the `files` field.

## End-to-end tests

`tests/e2e/` holds Playwright tests that open the example's production web export and use it as a visitor would. They are not part of `pnpm test` or `pnpm run check`.

Download the browser once, and again after a Playwright upgrade:

```sh
pnpm run e2e:install
```

Then run the suite:

```sh
pnpm run test:e2e
```

| Command | Purpose |
| --- | --- |
| `pnpm run test:e2e` | Desktop Chromium, plus the phone layout in Chromium |
| `pnpm run test:e2e:all` | Adds Firefox and WebKit; run `pnpm run e2e:install:all` first |
| `pnpm run test:e2e:ui` | Playwright's UI mode, for writing and debugging tests |
| `pnpm run test:e2e:report` | Opens the last HTML report, with traces of failed tests |
| `pnpm run typecheck:e2e` and `pnpm run lint:e2e` | Static checks for the tests; no browser |

Pass Playwright arguments after the script name, for example `pnpm run test:e2e search.spec.ts`.

### Server and build

Playwright builds the package, exports the gallery to `example/dist`, and serves it at `http://localhost:4317`. Set `E2E_PORT` to use another port. `pnpm run build` clears `build/` first, so a running Expo development server can fail briefly, and `pnpm run build:baselines` must be rerun if you need its output.

To run tests repeatedly without rebuilding, run `pnpm run e2e:build` and keep `pnpm run e2e:serve` open in another terminal; Playwright reuses it outside CI. Rebuild after changing the package or the gallery, or the tests see the old export. `scripts/serve-web-export.mjs` exists because `expo serve` returns 404 for deep links in a single-page export.

### Coverage

- `pages.spec.ts` opens every page in `example/gallery/sidebar.ts` by its URL, so new pages are included automatically.
- `navigation.spec.ts`, `search.spec.ts`, `appearance.spec.ts`, and `mobile.spec.ts` cover the gallery shell.
- `components.spec.ts` covers overlays, selection, disclosure, and form validation.
- `chats.spec.ts` covers the Chats prototype.
- `accessibility.spec.ts` scans three pages in light and dark appearance with axe for WCAG 2 A and AA rules. Automated scans find only some accessibility problems.

### Writing tests

These follow Playwright's [best practices](https://playwright.dev/docs/best-practices):

- Import `test` and `expect` from `tests/e2e/fixtures.ts`. Its fixtures fail a test on an uncaught page error and block requests to other origins.
- Find elements by role and accessible name. A component page repeats the same control in many previews, so start from `preview('Section title')`, which uses the `preview` test ID on the gallery's `PreviewSection`.
- Use assertions that wait, such as `await expect(locator).toBeVisible()`, and never fixed delays.
- Open the page inside each test or `beforeEach`, so tests stay independent and can run in parallel.
- Test behavior a user can see rather than class names or component internals.

On CI, the configuration forbids `test.only`, retries twice, uses one worker, and records a trace on the first retry. The repository has no CI workflow yet.

## Runtime verification boundary

The static checks do not run web browsers, simulators, emulators, physical devices, or native builds. Component visual output, accessibility behavior, field interaction, system-theme lifecycle, and native compilation remain unverified by them. The end-to-end tests check only the web behavior listed above; nothing here covers iOS or Android rendering.
