import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
let directory;
let css;

before(() => {
  directory = mkdtempSync(path.join(tmpdir(), 'heroui-styles-'));
  const output = path.join(directory, 'compiled.css');
  execFileSync(path.join(root, 'node_modules/.bin/tailwindcss'), [
    '-i', path.join(root, 'styles/web.css'), '-o', output, '--optimize', '--silent',
  ], { cwd: root });
  css = readFileSync(output, 'utf8');
});

after(() => {
  if (directory) rmSync(directory, { recursive: true, force: true });
});

test('loading text compiles a glyph gradient, reading-direction reversal, and a static reduced-motion fallback', () => {
  assert.match(css, /\.loading-text\s*\{[^}]*color: var\(--muted\)/);
  assert.match(css, /\.loading-text--sm\s*\{[^}]*font-size: 14px;[^}]*line-height: 20px/);
  assert.match(css, /\.loading-text--md\s*\{[^}]*font-size: 16px;[^}]*line-height: 24px/);
  assert.match(css, /\.loading-text--lg\s*\{[^}]*font-size: 18px;[^}]*line-height: 28px/);
  assert.match(css, /@supports[^{}]*background-clip: text/);
  assert.match(css, /\.loading-text\[data-variant="shimmer"\]\s*\{[^}]*background-image: linear-gradient\([^;]+var\(--foreground\)[^;]+;[^}]*color: #0000;[^}]*animation: 2s linear infinite loading-text-shimmer/);
  const shimmerBlocks = [...css.matchAll(/\.loading-text\[data-variant="shimmer"\]\s*\{([^}]+)\}/g)].map((match) => match[1]);
  const shimmer = shimmerBlocks.find((block) => block.includes('background-image'));
  assert.ok(shimmerBlocks.some((block) => block.includes('--loading-text-shimmer-base: color-mix(in oklab, var(--muted) 55%, transparent)')));
  assert.ok(shimmerBlocks.some((block) => block.includes('--loading-text-shimmer-base: var(--muted)')));
  assert.ok(shimmer);
  assert.ok(shimmer.includes('background-size: 300% 100%'));
  assert.ok(shimmer.includes('background-repeat: no-repeat'));
  assert.match(css, /@keyframes loading-text-shimmer\s*\{\s*(?:0%|from)\s*\{\s*background-position: 100%[^}]+\}\s*(?:100%|to)\s*\{\s*background-position: 0(?:%|px)?(?: (?:center|50%))?;/);
  assert.match(css, /\.loading-text\[data-variant="shimmer"\]:dir\(rtl\)\s*\{\s*animation-direction: reverse/);
  const reducedMotion = css.match(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.loading-text\[data-variant\]\s*\{([^}]+)\}/)?.[1];
  assert.ok(reducedMotion);
  for (const declaration of ['animation: none', 'background-image: none', 'color: var(--muted)', 'opacity: 1']) {
    assert.ok(reducedMotion.includes(declaration), declaration);
  }
  assert.ok(css.includes('@keyframes loading-text-shimmer'));
  assert.ok(css.includes('@keyframes loading-text-pulse'));
});

test('the compiled stylesheet overrides the React blue accent with YourAI purple in both themes', () => {
  const accents = [...css.matchAll(/--accent:\s*([^;}]+)/g)].map((match) => match[1]);
  assert.ok(accents.length >= 3);
  for (const accent of accents.slice(-2)) {
    assert.match(accent, /^oklch\((?:0?\.5405|54\.05%)\s+0?\.2571\s+281\.34\)$/);
  }
  const focus = [...css.matchAll(/--focus:\s*([^;}]+)/g)].map((match) => match[1]);
  assert.ok(focus.length >= 1);
  assert.ok(focus.every((value) => value === 'var(--accent)'));
  const links = [...css.matchAll(/--link:\s*([^;}]+)/g)].map((match) => match[1]);
  assert.deepEqual(links.slice(-2), ['var(--accent)', 'var(--accent-soft-foreground)']);
});

test('information recolors every component that has a color variant on web', () => {
  for (const block of [
    'alert',
    'alert-dialog__icon',
    'avatar',
    'badge',
    'chip',
    'meter',
    'progress-bar',
    'progress-circle',
    'spinner',
    'toast',
  ]) {
    const accent = css.lastIndexOf(`.${block}--accent`);
    assert.ok(css.lastIndexOf(`.${block}--information`) > accent, `${block} follows the accent rule`);
  }
});

test('selected text in the focused field uses the soft accent on web', () => {
  const rules = [...css.matchAll(/([^{}]*)::selection\s*\{([^{}]*)\}/g)].filter(([, selector, body]) => selector.includes(':focus') && body.includes('--accent-soft'));
  for (const field of ['input', 'textarea', 'input-group__input', 'search-field__input', 'number-field__input', 'color-input-group__input'])
    assert.ok(rules.some(([, selector]) => new RegExp(`\\.${field}(?![\\w-])`).test(selector)), field);
});

test('ghost fields clear every upstream field box on web', () => {
  const start = css.indexOf('.field--ghost');
  assert.ok(start > css.lastIndexOf('.textarea--secondary'), 'ghost follows the upstream variants');
  const rules = css.slice(start);
  for (const shell of ['input', 'textarea', 'input-group', 'date-input-group', 'color-input-group', 'search-field__group', 'number-field__group', 'autocomplete__trigger'])
    assert.match(rules, new RegExp(`\\.${shell}\\b`), shell);
  assert.match(rules, /--field-background: (?:transparent|#0000)/);
});

test('web variant generators retain the pinned React classes and utilities', () => {
  const map = JSON.parse(readFileSync(path.join(root, 'docs/upstream/owned-source-map.json'), 'utf8'));
  for (const entry of map.files.filter(({local}) => local.startsWith('src/styles/web/components/') && local.endsWith('.styles.ts'))) {
    const body = readFileSync(path.join(root, entry.local), 'utf8').replace(/^\/\*[\s\S]*?\*\//, '').replace(/\s/g, '');
    const upstream = readFileSync(path.join(root, entry.baseline), 'utf8').replace(/\s/g, '');
    assert.equal(body, upstream, entry.local);
  }
});

test('published React CSS includes every pinned component and support stylesheet unchanged', () => {
  const map = JSON.parse(readFileSync(path.join(root, 'docs/upstream/owned-source-map.json'), 'utf8'));
  const entries = map.files.filter(({local}) => local.startsWith('styles/react/') && !['styles/react/motion.css', 'styles/react/index.css'].includes(local));
  const files = (directory) => readdirSync(directory, {withFileTypes:true}).flatMap((entry) => entry.isDirectory() ? files(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
  const baseline = path.join(root, 'baselines/heroui-react/packages/styles');
  const expected = ['base', 'components', 'themes', 'utilities', 'variants'].flatMap((directory) => files(path.join(baseline, directory))).filter((file) => file.endsWith('.css')).map((file) => path.relative(root, file));
  assert.deepEqual(entries.map(({baseline}) => baseline).sort(), expected.sort());
  for (const entry of entries) assert.equal(readFileSync(path.join(root, entry.local), 'utf8'), readFileSync(path.join(root, entry.baseline), 'utf8'), entry.local);
});

test('compiled button feedback includes upstream sizing, variants, state and motion rules', () => {
  for (const selector of ['.button', '.button--sm', '.button--lg', '.button--danger', '.button--danger-soft', '.button--icon-only', '.button--full-width']) assert.ok(css.includes(selector), selector);
  assert.ok(css.includes('[data-pressed="true"]'));
  assert.ok(css.includes('[data-hovered="true"]'));
  for (const scale of ['.97', '.98', '.96']) assert.ok(css.includes('transform: scale(' + scale + ')'));
  assert.ok(css.includes('[data-reduce-motion="true"]'));
  assert.ok(css.includes('(prefers-reduced-motion: reduce)'));
});

test('feedback CSS keeps scaling behind reduced-motion preferences and leaves ripple animation to WAAPI', () => {
  assert.match(css, /\.pressable-feedback__web-root\[data-scale="true"\]\[data-pressed="true"\]:not\(\[data-disabled\]\)/);
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)\s*\{\s*\.pressable-feedback__web-scale\[data-active="true"\]\s*\{\s*transform: scale\(\.985\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.pressable-feedback__web-root[^{}]+\{\s*transition: none/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.pressable-feedback__web-root[^{}]+\.pressable-feedback__web-ripple-surface\s*\{\s*transition: none/);
});

test('feedback overlays are decorative and feedback roots expose a visible keyboard focus style', () => {
  assert.match(css, /\.pressable-feedback__web-highlight,\s*\.pressable-feedback__web-ripple\s*\{\s*pointer-events: none/);
  assert.match(css, /\.pressable-feedback__web-root\[data-focus-visible\]\s*\{\s*outline: 2px solid var\(--focus\)/);
  assert.match(css, /\.pressable-feedback__web-ripple-surface\s*\{[^}]*opacity: var\(--pressable-feedback-ripple-pressed-opacity, (?:0?\.12)\)/);
  assert.match(css, /\.pressable-feedback__web-highlight\[data-active="true"\]\s*\{\s*opacity: var\(--pressable-feedback-highlight-pressed-opacity, (?:0?\.12)\)/);
});

test('hover feedback is enabled only on hover-capable pointers and press takes precedence', () => {
  assert.match(css, /@media \(hover: hover\)\s*\{\s*\.pressable-feedback__web-root:not\(:disabled\):not\(\[aria-disabled="true"\]\):not\(\[data-disabled\]\) \.pressable-feedback__web-highlight\[data-hovered="true"\]:not\(\[data-active="true"\]\)\s*\{\s*opacity: var\(--pressable-feedback-highlight-opacity, (?:0?\.08)\)/);
  assert.match(css, /\.pressable-feedback__web-root:not\(:disabled\):not\(\[aria-disabled="true"\]\):not\(\[data-disabled\]\) \.pressable-feedback__web-ripple\[data-hovered="true"\]:before\s*\{\s*opacity: var\(--pressable-feedback-ripple-hover-opacity, (?:0?\.08)\)/);
  const overlay = css.match(/\.pressable-feedback__web-highlight,\s*\.pressable-feedback__web-ripple\s*\{([^{}]+)\}/);
  assert.ok(overlay?.[1].includes('z-index: -1'), 'Feedback stays behind content');
  const rootRule = css.match(/\.pressable-feedback__web-root\s*\{([^{}]+)\}/);
  assert.ok(rootRule?.[1].includes('isolation: isolate'), 'Feedback stays above the root background');
  assert.ok(!css.includes('.pressable-feedback__web-scale[data-hovered'), 'Scale remains press-only');
});

test('web feedback owns its positioning and clipping without native styles', () => {
  const rootRule = css.match(/\.pressable-feedback__web-root\s*\{([^}]+)\}/)?.[1];
  assert.ok(rootRule);
  assert.match(rootRule, /position: relative/);
  assert.match(rootRule, /overflow: hidden/);
  const overlays = css.match(/\.pressable-feedback__web-highlight,\s*\.pressable-feedback__web-ripple\s*\{([^}]+)\}/)?.[1];
  assert.ok(overlays);
  assert.match(overlays, /position: absolute/);
  assert.match(overlays, /inset: 0/);
  assert.match(overlays, /border-radius: inherit/);
});

test('highlight and ripple use configurable translucent colors, release fading and clipping', () => {
  assert.match(css, /\.pressable-feedback__web-highlight\s*\{[^}]*background-color: var\(--pressable-feedback-highlight-color, currentColor\);[^}]*opacity: 0;[^}]*transition: opacity (?:\.1s|100ms) ease-out/);
  assert.match(css, /\.pressable-feedback__web-ripple\s*\{\s*overflow: hidden/);
  const surface = css.match(/\.pressable-feedback__web-ripple-surface\s*\{([^}]+)\}/)?.[1];
  assert.ok(surface, 'Ripple has a circular press surface');
  assert.ok(!surface.includes('animation:') && !surface.includes('transition:'), 'CSS does not compete with independent WAAPI animations');
  assert.match(surface, /border-radius: 50%/);
  assert.match(surface, /background-color: var\(--pressable-feedback-ripple-color, currentColor\)/);
  assert.match(css, /\.pressable-feedback__web-ripple\[data-feedback-disabled="true"\]\s*\{\s*visibility: hidden/);
  assert.match(css, /\.pressable-feedback__web-highlight\[data-feedback-disabled="true"\]\s*\{\s*opacity: 0;\s*transition: none/);
  assert.ok(!css.includes('radial-gradient(circle at center'), 'Ripple uses pointer geometry rather than a centered gradient');
});

test('web component selectors match the upstream slots rather than native approximations', () => {
  for (const selector of ['.surface--secondary', '.avatar--sm', '.alert', '.input-otp__slot', '.slider__thumb', '.checkbox__control', '.switch__control', '.tabs__tab', '.select__popover', '.toast__title']) assert.ok(css.includes(selector), selector);
  for (const selector of ['.switch-field', '.checkbox-field', '.tabs__trigger', '.toast__root', '.slider__thumb-knob']) assert.ok(!css.includes(selector), selector);
});

test('compiled motion retains accordion expansion, tabs movement, overlay entry and exit, and distinct skeleton animations', () => {
  assert.match(css, /height (?:\.2s|200ms) var\(--ease-out-quad\)/);
  assert.ok(css.includes('height: var(--disclosure-panel-height)'));
  assert.ok(css.includes('transition-property: translate, width, height'));
  for (const selector of ['.popover[data-entering="true"]', '.popover[data-exiting="true"]', '.select__popover[data-entering="true"]', '.select__popover[data-exiting="true"]']) assert.ok(css.includes(selector), selector);
  for (const keyframes of ['enter', 'exit', 'skeleton', 'caret-blink', 'spin']) assert.ok(css.includes('@keyframes ' + keyframes), keyframes);
  assert.match(css, /animation: (?:2s linear infinite skeleton|skeleton 2s linear infinite)/);
  assert.ok(css.includes('animation: var(--animate-pulse)'));
  assert.ok(!css.includes('heroui-shared-pulse'));
  assert.ok(css.includes('inset-inline-start .3s var(--ease-out-fluid)'));
  assert.ok(css.includes('transform var(--toast-translate-duration) var(--toast-ease)'));
});

test('both web and shared Expo entries compile the React rules, with native components gated', () => {
  const output = path.join(directory, 'shared.css');
  execFileSync(path.join(root, 'node_modules/.bin/tailwindcss'), ['-i', path.join(root, 'styles/index.css'), '-o', output, '--optimize', '--silent'], {cwd:root});
  const shared = readFileSync(output, 'utf8');
  assert.ok(shared.includes('@supports selector(div > div)'));
  assert.ok(shared.includes('@media native'));
  for (const marker of ['.switch__control', '.tabs__tab', '.popover[data-entering="true"]', '@keyframes skeleton', '@keyframes enter']) assert.ok(shared.includes(marker), marker);
  assert.ok(!css.includes('.switch__root'), 'Standalone web CSS excludes Native component rules');
  for (const token of ['--field-hover', '--accent-hover', '--accent-soft-foreground']) assert.ok(shared.includes('var(' + token + ','), 'Shared utilities prefer React theme token: ' + token);
  assert.match(shared, /\.toast--accent \.toast__indicator\s*\{\s*color: var\(--accent-soft-foreground/);
});

test('accent toast icons use the same semantic color as their titles', () => {
  for (const slot of ['title', 'indicator']) assert.match(css, new RegExp('\\.toast--accent \\.toast__' + slot + '\\s*\\{\\s*color: var\\(--accent-soft-foreground\\)'));
});

test('web checkbox retains background scaling and SVG drawing transitions', () => {
  assert.ok(css.includes('.checkbox__control:before'));
  assert.match(css, /transition: stroke-dashoffset (?:\.15s|150ms) linear (?:\.015s|15ms)/);
  assert.ok(css.includes('[data-slot="checkbox-default-indicator--checkmark"]'));
  assert.ok(!css.includes('.checkbox__indicator:not([data-selected])'));
});

test('web browser controls and package scrollbars follow the active theme', () => {
  assert.match(css, /:root\.dark\s*\{\s*color-scheme: dark/);
  assert.match(css, /:root\.light\s*\{\s*color-scheme: light/);
  assert.match(css, /\.heroui-scrollbar,\s*\.scroll-shadow\s*\{[^}]*scrollbar-width: thin;[^}]*scrollbar-color: var\(--color-muted\) transparent/);
});

test('Markdown defaults compile into the web stylesheet with scoped slots and semantic tokens', () => {
  for (const slot of ['root', 'heading', 'paragraph', 'inline-code', 'code-block', 'code-copy', 'code-text', 'link', 'quote', 'list', 'list-item', 'list-marker', 'task-marker', 'table', 'table-header', 'table-cell', 'image', 'separator', 'math']) assert.ok(css.includes(`.markdown__${slot}`), slot);
  assert.match(css, /\.markdown__code-text\s*\{[^}]*overflow-x: auto/);
  assert.match(css, /\.markdown__code-text--wrap\s*\{[^}]*white-space: pre-wrap/);
  assert.match(css, /\.markdown__code-text--numbered\.markdown__code-text--wrap > code\s*\{[^}]*display: grid/);
  assert.match(css, /\.markdown__code-line-number\s*\{[^}]*user-select: none/);
  assert.match(css, /\.markdown__code-line-number\s*\{[^}]*color: var\(--color-border-tertiary\)/);
  assert.match(css, /\.markdown__quote-bar\s*\{[^}]*border-radius: 9999px/);
  assert.match(css, /\.markdown__quote-bar\s*\{[^}]*[^-]width: 4px/);
  assert.match(css, /\.markdown__table-scroll\s*\{[^}]*overflow-x: auto/);
  assert.match(css, /\.markdown__code-block\s*\{[^}]*border-radius: var\(--radius-2xl\);[^}]*overflow: hidden/);
  assert.match(css, /\.markdown__table-content\s*\{[^}]*width: max-content;[^}]*min-width: 100%/);
  const scrollRegions = String.raw`:is\(\.markdown__code-text, \.markdown__code-scroll, \.markdown__table-scroll\)`;
  assert.match(css, new RegExp(String.raw`${scrollRegions}\s*\{[^}]*scrollbar-color: auto`));
  assert.match(css, new RegExp(String.raw`${scrollRegions}::-webkit-scrollbar\s*\{[^}]*height: 10px`));
  assert.match(css, new RegExp(String.raw`${scrollRegions}::-webkit-scrollbar-thumb\s*\{[^}]*background-color: (?:transparent|#0000)`));
  assert.match(css, /@supports not selector\(::-webkit-scrollbar\)\s*\{[^}]*scrollbar-color: (?:transparent transparent|#0000 #0000)/);
  const revealed = (declaration) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((match) => match[2].includes(declaration)).map((match) => match[1]).join();
  const drawn = revealed('background-color: var(--color-muted)');
  const standard = revealed('scrollbar-color: var(--color-muted)');
  for (const selector of ['.markdown__code-block:hover', '.markdown__table:hover .markdown__table-scroll', '.markdown__table-scroll):is(:hover, :focus-visible)']) {
    assert.ok(drawn.includes(selector), selector);
    assert.ok(standard.includes(selector), selector);
  }
  assert.match(css, /\.markdown__code-copy\s*\{[^}]*position: absolute/);
  assert.match(css, /\.markdown__link\s*\{[^}]*color: var\(--color-link\)/);
  const displayMath = css.match(/\.markdown__math--display\s*\{([^}]+)\}/)?.[1];
  assert.ok(displayMath);
  assert.doesNotMatch(displayMath, /background|border-radius/);
  const sourceMath = css.match(/pre\.markdown__math\s*\{([^}]+)\}/)?.[1];
  assert.ok(sourceMath);
  assert.match(sourceMath, /overflow-x: auto/);
  assert.match(sourceMath, /white-space: pre/);
  assert.doesNotMatch(sourceMath, /background|border-radius/);
  const shared = readFileSync(path.join(root, 'styles/shared/components/index.css'), 'utf8');
  assert.ok(shared.includes("@import './markdown.css'"));
  assert.ok(!css.includes('.md-content'), 'No application stylesheet injection is retained');
});

test('web tables reveal a drawn scrollbar and clip the primary card on the scroll container', () => {
  assert.match(css, /\.table-root--primary\s*\{[^}]*--table-inner-radius: max\(0px, calc\(var\(--table-radius\) - var\(--table-inset\)\)\)/);
  assert.match(css, /\.table-root--primary \.table__scroll-container\s*\{[^}]*border-radius: var\(--table-inner-radius\)/);
  assert.match(css, /\.table-root--primary \.table__body tr:last-child td:is\(:first-child, :last-child\)\s*\{[^}]*border-end-end-radius: 0/);
  assert.match(css, /\.table-root--primary \.table__body tr:first-child td:is\(:first-child, :last-child\)\s*\{[^}]*border-start-end-radius: 0/);
  assert.match(css, /\.table-root--primary \.table__scroll-container\[data-table-body-clip\]\s*\{[^}]*mask:[^}]*var\(--table-body-top\)[^}]*radial-gradient\(circle at (?:100% 100%|right bottom|bottom right)/);
  assert.match(css, /\.table__scroll-container::-webkit-scrollbar\s*\{[^}]*height: 10px/);
  assert.match(css, /\.table-root--primary \.table__scroll-container::-webkit-scrollbar-track\s*\{[^}]*background-color: var\(--color-surface\)/);
  assert.match(css, /\.table-root:hover \.table__scroll-container::-webkit-scrollbar-thumb/);
});

test('secondary tables paint the rounded header behind the stationary viewport', () => {
  assert.match(css, /\.table__viewport\s*\{[^}]*position: relative/);
  assert.match(css, /\.table-root--secondary \.table__header-background\s*\{[^}]*pointer-events: none;[^}]*height: var\(--table-header-height, 0px\);[^}]*border-radius: min\(32px, var\(--radius-2xl\)\);[^}]*background-color: var\(--color-surface-secondary\)/);
  assert.match(css, /\.table-root--secondary \.table__scroll-container \.table__header \.table__column\[data-slot="table-column"\]\s*\{[^}]*background-color: (?:transparent|#0000);[^}]*border-radius: 0/);
});

test('segmented controls compile a shared track, decorative sliding pill, focus, and reduced-motion styles', () => {
  assert.match(css, /\.segmented-control\s*\{[^}]*position: relative/);
  assert.match(css, /\.segmented-control__list\s*\{[^}]*(?:flex-wrap: nowrap|flex-flow: row(?: nowrap)?;)/);
  assert.match(css, /\.segmented-control__indicator\s*\{[^}]*pointer-events: none/);
  assert.match(css, /\.segmented-control__indicator\[data-animate\]\s*\{[^}]*transition: transform/);
  assert.match(css, /\.segmented-control__item\[data-focus-visible\]/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.segmented-control__indicator\[data-animate\]\s*\{\s*transition: none/);
});

test('segmented control items match the Button heights', () => {
  assert.match(css, /\.segmented-control__list\s*\{[^}]*padding: calc\(var\(--spacing\) \* 1\)|\.segmented-control__list\s*\{[^}]*padding: var\(--spacing\)/);
  for (const [size, base, wide] of [['sm', 9, 8], ['md', 10, 9], ['lg', 11, 10]]) {
    const heights = [...css.matchAll(new RegExp(`\\.segmented-control--${size} \\.segmented-control__item\\s*\\{[^}]*?height: calc\\(var\\(--spacing\\) \\* (\\d+)\\)`, 'g'))];
    assert.deepEqual(heights.map((match) => Number(match[1])), [base, wide], size);
  }
});

test('web embeds Mulish as the default font and keeps weight utilities as weights', () => {
  const faces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)]
    .map((match) => match[1])
    .filter((face) => /font-family: ["']?Mulish["']?;/.test(face));
  for (const style of ['normal', 'italic']) {
    assert.equal(faces.filter((face) => face.includes(`font-style: ${style};`)).length, 3, style);
  }
  for (const face of faces) {
    assert.match(face, /font-weight: 400 700;/);
    assert.match(face, /src: url\(["']?data:font\/woff2;base64,/);
  }
  assert.match(css, /--font-sans: ["']?Mulish["']?,/);
  assert.match(css, /--default-font-family: var\(--font-sans\)/);
  assert.match(css, /\.label\s*\{[^}]*font-weight: var\(--font-weight-medium\)/);
});

test('native text defaults to the Mulish family without replacing weight utilities', () => {
  const read = (file) => readFileSync(path.join(root, file), 'utf8');
  const variables = read('styles/shared/variables.css');
  for (const platform of ['ios', 'android']) {
    const block = variables.match(new RegExp(`@media ${platform} \\{([^}]*)\\}`))?.[1];
    assert.match(block ?? '', /--font-sans: 'Mulish';/, platform);
  }
  assert.match(read('styles/shared/base.css'), /\.hero-text\s*\{[^}]*font-family: var\(--font-sans\)/);
  for (const [file, name] of [['tabs', 'tabs__label'], ['menu', 'menu__label'], ['select', 'select__value']]) {
    assert.match(
      read(`styles/shared/components/${file}.css`),
      new RegExp(`\\.${name}\\s*\\{[^}]*font-family: var\\(--font-sans\\)`),
      name
    );
  }
  for (const component of ['hero-text', 'hero-text-input']) {
    assert.match(
      read(`src/primitives/native/helpers/internal/components/${component}.tsx`),
      /className=\{cn\('hero-text', className\)\}/,
      component
    );
  }
  const stylesheets = readdirSync(path.join(root, 'styles'), { recursive: true })
    .filter((file) => file.endsWith('.css'));
  for (const file of stylesheets) {
    assert.doesNotMatch(
      read(path.join('styles', file)),
      /--font-(?:normal|medium|semibold|bold)\s*:/,
      `${file} would turn a weight utility into a font family`
    );
  }
});

test('published Mulish files match the weights and styles the example registers', () => {
  const directory = path.join(root, 'styles/fonts');
  const files = readdirSync(directory).filter((file) => file.endsWith('.ttf')).sort();
  const { expo } = JSON.parse(readFileSync(path.join(root, 'example/app.json'), 'utf8'));
  const [, { ios, android }] = expo.plugins.find((plugin) => plugin[0] === 'expo-font');
  const [family] = android.fonts;
  const prefix = './node_modules/@nh-kng/react-native-heroui/styles/fonts/';
  const registered = family.fontDefinitions.map((definition) => definition.path);

  assert.equal(family.fontFamily, 'Mulish');
  assert.deepEqual([...ios.fonts].sort(), files.map((file) => prefix + file));
  assert.deepEqual([...registered].sort(), files.map((file) => prefix + file));
  assert.deepEqual(
    family.fontDefinitions.map(({ weight, style = 'normal' }) => `${weight} ${style}`).sort(),
    [400, 500, 600, 700].flatMap((weight) => [`${weight} italic`, `${weight} normal`])
  );
  for (const { path: file, weight, style } of family.fontDefinitions) {
    const metadata = readFontMetadata(readFileSync(path.join(directory, path.basename(file))));
    assert.deepEqual(metadata, { family: 'Mulish', weight, italic: style === 'italic' }, file);
  }
  assert.match(readFileSync(path.join(directory, 'OFL.txt'), 'utf8'), /SIL Open Font License/i);
});

function readFontMetadata(font) {
  const tables = {};
  for (let index = 0; index < font.readUInt16BE(4); index += 1) {
    const record = 12 + index * 16;
    tables[font.toString('latin1', record, record + 4)] = font.readUInt32BE(record + 8);
  }
  const names = {};
  const strings = tables.name + font.readUInt16BE(tables.name + 4);
  for (let index = 0; index < font.readUInt16BE(tables.name + 2); index += 1) {
    const record = tables.name + 6 + index * 12;
    if (font.readUInt16BE(record) !== 3) continue;
    const start = strings + font.readUInt16BE(record + 10);
    const value = Buffer.from(font.subarray(start, start + font.readUInt16BE(record + 8)));
    names[font.readUInt16BE(record + 6)] = value.swap16().toString('utf16le');
  }
  return {
    family: names[16] ?? names[1],
    weight: font.readUInt16BE(tables['OS/2'] + 4),
    italic: (font.readUInt16BE(tables['OS/2'] + 62) & 1) === 1,
  };
}
