import { Buffer } from 'node:buffer';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

import { byName, byPart } from './gallery-reference-descriptions.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'example/gallery/docs-examples/reference');
const reactDocs = path.join(
  root,
  'upstream/heroui-react/apps/docs/content/docs/en/react/components'
);
const nativeDocs = path.join(
  root,
  'upstream/heroui-react/apps/docs/content/docs/en/native/components'
);
const check = process.argv.includes('--check');

const read = (file) => readFileSync(path.join(root, file), 'utf8');
const walk = (dir) =>
  readdirSync(dir, { recursive: true })
    .map(String)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => path.join(dir, file));
const reactPages = walk(reactDocs);
const nativePages = walk(nativeDocs);

async function loadGalleryData(file) {
  const { outputText } = ts.transpileModule(read(`example/gallery/${file}`), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`
  );
}

// ---------------------------------------------------------------- upstream MDX

function section(source, heading, level = 2) {
  const marker = `${'#'.repeat(level)} ${heading}\n`;
  const start = source.indexOf(marker);
  if (start < 0) return '';
  const rest = source.slice(start + marker.length);
  const end = rest.search(new RegExp(`^#{1,${level}} `, 'm'));
  return end < 0 ? rest : rest.slice(0, end);
}

function codeBlock(text, lang) {
  return text.match(new RegExp('```' + lang + '\\n([\\s\\S]*?)```'))?.[1]?.trimEnd() ?? '';
}

const cell = (value) =>
  value
    .trim()
    .replace(/\\\|/g, '|')
    .replace(/^`(.*)`$/, '$1')
    .trim();

/** Parses `### Part` tables into Map<part, Map<prop, {type, default, description}>>. */
function apiTables(source) {
  const tables = new Map();
  const body = section(source, 'API Reference');
  for (const block of body.split(/^### /m).slice(1)) {
    const heading = block.split('\n')[0].trim();
    const lines = block.split('\n').filter((line) => line.startsWith('|'));
    if (lines.length < 3) continue;
    const header = lines[0]
      .split(/(?<!\\)\|/)
      .slice(1, -1)
      .map((value) => value.trim().toLowerCase());
    const rows = new Map();
    for (const line of lines.slice(2)) {
      const cells = line.split(/(?<!\\)\|/).slice(1, -1);
      const get = (name) => {
        const index = header.indexOf(name);
        return index < 0 || cells[index] === undefined ? '' : cell(cells[index]);
      };
      const name = get('prop');
      if (name)
        rows.set(name, {
          type: get('type'),
          default: get('default'),
          description: get('description'),
        });
    }
    tables.set(heading, rows);
  }
  return tables;
}

function upstreamPage(slug) {
  const file = reactPages.find((page) => page.endsWith(`/${slug}.mdx`));
  return file ? readFileSync(file, 'utf8') : '';
}

function nativePage(slug) {
  const file = nativePages.find((page) => page.endsWith(`/${slug}.mdx`));
  return file ? readFileSync(file, 'utf8') : '';
}

// ---------------------------------------------------------------- types

function createProgram(config) {
  const parsed = ts.getParsedCommandLineOfConfigFile(
    path.join(root, config),
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic(diagnostic) {
        throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
      },
    }
  );
  return ts.createProgram(parsed.fileNames, parsed.options);
}

const oneLine = (text) =>
  text.replace(/\s+/g, ' ').replace(/<\s/g, '<').replace(/\s>/g, '>').replace(/,\s*>/g, '>').trim();

function describeType(checker, symbol) {
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  const written =
    declaration &&
    (ts.isPropertySignature(declaration) || ts.isPropertyDeclaration(declaration)) &&
    declaration.type
      ? oneLine(declaration.type.getText())
      : '';
  const type = checker.getTypeOfSymbol(symbol);
  if (type.isUnion() && type.types.every((member) => member.isLiteral())) {
    // Listing every member is unreadable for a large named union such as IconName.
    if (type.types.length > 20 && /^\w+$/.test(written)) return written;
    return type.types
      .map((member) => (member.isStringLiteral() ? `'${member.value}'` : String(member.value)))
      .join(' | ');
  }
  const resolved = checker
    .typeToString(
      type,
      undefined,
      ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType
    )
    .replace(symbol.flags & ts.SymbolFlags.Optional ? /\s*\|\s*undefined$/ : /$^/, '');
  if (resolved.length <= 90 && !/import\(/.test(resolved)) return resolved;
  return written || resolved;
}

function jsDoc(checker, symbol) {
  const description = ts
    .displayPartsToString(symbol.getDocumentationComment(checker))
    .replace(/\s+/g, ' ')
    .trim();
  const tags = symbol.getJsDocTags(checker);
  const tag = (name) => tags.find((item) => item.name === name);
  const text = (item) => ts.displayPartsToString(item?.text ?? []).trim();
  return {
    description,
    default: tag('default')
      ? text(tag('default'))
      : tag('defaultValue')
        ? text(tag('defaultValue'))
        : '',
    deprecated: tag('deprecated') ? text(tag('deprecated')) || 'Deprecated.' : '',
  };
}

function parts(program, entry, names) {
  const checker = program.getTypeChecker();
  const module = checker.getSymbolAtLocation(program.getSourceFile(path.join(root, entry)));
  const exports = new Map(
    checker.getExportsOfModule(module).map((symbol) => [symbol.name, symbol])
  );
  const result = new Map();
  for (const name of names) {
    const symbol = exports.get(name);
    if (!symbol) throw new Error(`${entry} does not export ${name}`);
    const type = checker.getTypeOfSymbol(symbol);
    const list = [{ name, type }];
    for (const property of type.getProperties()) {
      if (/^[A-Z]/.test(property.name))
        list.push({ name: `${name}.${property.name}`, type: checker.getTypeOfSymbol(property) });
    }
    const resolved = [];
    for (const part of list) {
      const signature = part.type.getCallSignatures()[0];
      if (!signature?.parameters[0]) continue;
      const propsType = checker.getTypeOfSymbol(signature.parameters[0]);
      const props = propsType
        .getProperties()
        .filter((property) => !['ref', 'key'].includes(property.name))
        .map((property) => ({
          name: property.name,
          type: describeType(checker, property),
          required: (property.flags & ts.SymbolFlags.Optional) === 0,
          ...jsDoc(checker, property),
        }));
      resolved.push({ name: part.name, propsType, props });
    }
    // `X.Root` and other aliases resolve to the same props type as an earlier part.
    const seen = new Map();
    const resolvedSymbol =
      symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = resolvedSymbol.declarations?.[0];
    result.set(name, {
      file: declaration ? path.relative(root, declaration.getSourceFile().fileName) : '',
      parts: resolved.map((part) => {
        const key = part.propsType.aliasSymbol ?? part.propsType.symbol ?? part.propsType;
        const aliasOf = key && part.name.endsWith('.Root') ? seen.get(key) : undefined;
        if (key && !seen.has(key)) seen.set(key, part.name);
        return { name: part.name, aliasOf, props: part.props };
      }),
    });
  }
  return result;
}

// ---------------------------------------------------------------- styles

const classPattern =
  /(?<![\w-])\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?)(?![\w-])/g;

function cssFiles(dir) {
  return readdirSync(path.join(root, dir))
    .filter((file) => file.endsWith('.css') && file !== 'index.css')
    .map((file) => ({ file: `${dir}/${file}`, source: read(`${dir}/${file}`) }));
}

const webCss = cssFiles('styles/react/components');
const nativeCss = cssFiles('styles/shared/components');

function definedClasses(files) {
  const map = new Map();
  for (const { file, source } of files) {
    const withoutComments = source.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const selector of withoutComments.matchAll(/([^{};]+)\{/g)) {
      for (const match of selector[1].matchAll(classPattern)) {
        if (!map.has(match[1])) map.set(match[1], file);
      }
    }
  }
  return map;
}

const webDefined = definedClasses(webCss);
const nativeDefined = definedClasses(nativeCss);

function stringTokens(files) {
  const tokens = new Set();
  for (const file of files) {
    const source = read(file);
    for (const literal of source.matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g)) {
      for (const token of literal[2].split(/\s+/))
        if (/^[a-z][a-z0-9-]*(__|--)?[a-z0-9-]*$/.test(token)) tokens.add(token);
    }
  }
  return tokens;
}

function runtimeFiles(entry, program) {
  const checker = program.getTypeChecker();
  const visited = new Set();
  function visit(file) {
    if (visited.has(file) || !file.startsWith('src/')) return;
    const source = program.getSourceFile(path.join(root, file));
    if (!source || source.isDeclarationFile) return;
    visited.add(file);
    function visitSymbol(symbol) {
      if (!symbol) return;
      const target =
        symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      for (const declaration of target.declarations ?? [])
        visit(path.relative(root, declaration.getSourceFile().fileName));
    }
    for (const node of source.statements) {
      if (!ts.isImportDeclaration(node) || !node.importClause || node.importClause.isTypeOnly)
        continue;
      const clause = node.importClause;
      if (clause.name) visitSymbol(checker.getSymbolAtLocation(clause.name));
      if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
        for (const item of clause.namedBindings.elements) {
          if (!item.isTypeOnly) visitSymbol(checker.getSymbolAtLocation(item.name));
        }
      } else if (clause.namedBindings) {
        const module = checker.getSymbolAtLocation(node.moduleSpecifier);
        if (module) for (const symbol of checker.getExportsOfModule(module)) visitSymbol(symbol);
      }
    }
  }
  visit(entry);
  return [...visited];
}

function componentClasses(webEntry, nativeEntry, slug) {
  const webTokens = stringTokens(runtimeFiles(webEntry, webProgram));
  const nativeTokens = stringTokens(runtimeFiles(nativeEntry, nativeProgram));
  const order = (a, b) => (a.includes('--') === b.includes('--') ? 0 : a.includes('--') ? 1 : -1);
  const web = [...webTokens]
    .filter((token) => webDefined.has(token))
    .sort()
    .sort(order);
  const native = [...nativeTokens]
    .filter((token) => nativeDefined.has(token))
    .sort()
    .sort(order);
  return {
    web,
    native,
    webFiles: [...new Set(web.map((token) => webDefined.get(token)))],
    nativeFiles: [...new Set(native.map((token) => nativeDefined.get(token)))],
    slug,
  };
}

/** Upstream class descriptions and interactive states, kept only where this package's web CSS defines them. */
function upstreamStyling(source, web, webFiles) {
  const styling = section(source, 'Styling Reference');
  const descriptions = {};
  for (const match of styling.matchAll(/^- `\.([^`]+)`(?: - (.+))?$/gm)) {
    if (/^[a-z0-9_-]+$/.test(match[1]) && web.includes(match[1]) && match[2])
      descriptions[match[1]] = match[2].trim();
  }
  const css = webFiles.map((file) => read(file)).join('\n');
  const states = [];
  for (const match of section(styling, 'Interactive States', 3).matchAll(
    /^- \*\*(.+?)\*\*:? ?(.+)$/gm
  )) {
    const selectors = [...match[2].matchAll(/`([^`]+)`/g)].map((item) => item[1]);
    const supported = selectors.filter((selector) => {
      const attribute = selector.match(/\[([a-z-]+)/)?.[1];
      const pseudo = selector.match(/^:([a-z-]+)/)?.[1];
      return attribute
        ? css.includes(`[${attribute}`)
        : pseudo
          ? css.includes(`:${pseudo}`)
          : false;
    });
    if (supported.length) states.push({ name: match[1].replace(/:$/, ''), selectors: supported });
  }
  return { descriptions, states };
}

// ---------------------------------------------------------------- descriptions

/** Matches only the same part, so a root prop description is never reused for a child part. */
function lookup(tables, partName, prop, type) {
  const row = tables.get(partName)?.get(prop);
  if (!row) return undefined;
  // Upstream render-function wording does not apply where this adapter accepts plain values only.
  if (/render/i.test(row.description) && !/=>/.test(type)) return { ...row, description: '' };
  return row;
}

const members = (type) =>
  type
    .split(' | ')
    .map((item) => item.trim().replace(/"/g, "'"))
    .sort()
    .join(' | ');

/** Keeps the upstream member order for literal unions with the same members, which reads better than checker order. */
function orderUnion(type, ...upstreamTypes) {
  if (!type.includes(' | ')) return type;
  for (const candidate of upstreamTypes) {
    const normalized = candidate?.replace(/"/g, "'");
    if (normalized && members(normalized) === members(type)) return normalized;
  }
  return type;
}

/** A starting point for native overrides that uses plain declarations, as the shipped native stylesheets do. */
function nativeTemplate(classes, slug) {
  const rootClass =
    classes.find((token) => token === `${slug}__root`) ?? classes.find((token) => token === slug);
  if (!rootClass) return '';
  const rules = [`  .${rootClass} {\n    border-radius: var(--radius-2xl);\n  }`];
  return `@layer components {\n${rules.join('\n\n')}\n}`;
}

const noDefault = (value) => !value || value === '-' || value === '—' || value === '`-`';

// ---------------------------------------------------------------- build

const [{ docsExamples }, { components }, { expandedPages }] = await Promise.all([
  loadGalleryData('docs-examples/catalog.ts'),
  loadGalleryData('component-names.ts'),
  loadGalleryData('expanded/pages.ts'),
]);
const catalogNames = Object.keys(docsExamples);
const names = [
  ...catalogNames,
  ...[...components, ...Object.keys(expandedPages)]
    .filter((name) => !Object.hasOwn(docsExamples, name))
    .sort(),
];
const webProgram = createProgram('tsconfig.web.json');
const nativeProgram = createProgram('tsconfig.native.json');
const web = parts(webProgram, 'src/index.web.ts', names);
const native = parts(nativeProgram, 'src/index.native.ts', names);

const api = {};
const styling = {};
const report = { missingDescriptions: [] };

for (const name of names) {
  const slug = docsExamples[name]?.slug;
  const source = slug ? upstreamPage(slug) : '';
  const nativeSlug = slug ?? name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  const tables = apiTables(source);
  const nativeTables = apiTables(nativePage(nativeSlug));
  const webParts = web.get(name).parts;
  const nativeParts = native.get(name).parts;
  const partNames = [...new Set([...webParts, ...nativeParts].map((part) => part.name))];
  api[name] = partNames.map((partName) => {
    const w = webParts.find((part) => part.name === partName);
    const n = nativeParts.find((part) => part.name === partName);
    const aliasOf = w?.aliasOf ?? n?.aliasOf;
    if (aliasOf)
      return {
        name: partName,
        aliasOf,
        platforms: w && n ? 'both' : w ? 'web' : 'native',
        props: [],
      };
    const propNames = [
      ...new Set([...(w?.props ?? []), ...(n?.props ?? [])].map((prop) => prop.name)),
    ];
    const props = propNames.map((prop) => {
      const wp = w?.props.find((item) => item.name === prop);
      const np = n?.props.find((item) => item.name === prop);
      const info = wp ?? np;
      const reactRow = lookup(tables, partName, prop, info.type);
      const nativeRow = lookup(nativeTables, partName, prop, info.type);
      let description =
        info.description ||
        byPart[`${partName}.${prop}`] ||
        reactRow?.description ||
        nativeRow?.description ||
        byName[prop] ||
        '';
      if (info.deprecated)
        description =
          `Deprecated. ${info.deprecated}${description && description !== info.deprecated ? ` ${description}` : ''}`.trim();
      let fallback = '';
      if (!noDefault(reactRow?.default) && nativeRow && nativeRow.default === reactRow.default)
        fallback = reactRow.default;
      const defaultValue = (wp?.default || np?.default || fallback || '').replace(
        /^`([^`]+)`$/,
        '$1'
      );
      if (!description) report.missingDescriptions.push(`${partName}.${prop}`);
      const sameType = !wp || !np || members(wp.type) === members(np.type);
      const type =
        prop === 'nativeProps'
          ? 'NativeProps'
          : prop === 'webProps'
            ? 'WebProps'
            : sameType
              ? orderUnion(info.type, reactRow?.type, nativeRow?.type)
              : `${wp.type} (web) / ${np.type} (native)`;
      return {
        name: prop,
        type,
        default: defaultValue,
        description,
        required: Boolean(wp?.required || np?.required),
        platforms: wp && np ? 'both' : wp ? 'web' : 'native',
      };
    });
    return { name: partName, platforms: w && n ? 'both' : w ? 'web' : 'native', props };
  });

  if (!slug) continue;
  const classes = componentClasses(web.get(name).file, native.get(name).file, slug);
  const upstream = upstreamStyling(source, classes.web, classes.webFiles);
  styling[name] = {
    web: classes.web.map((token) => ({
      name: token,
      description: upstream.descriptions[token] ?? '',
    })),
    native: classes.native,
    webFiles: classes.webFiles,
    nativeFiles: classes.nativeFiles,
    states: upstream.states,
    globalCss: (() => {
      const code = codeBlock(section(section(source, 'Customization'), 'Global CSS', 3), 'css');
      const used = [...code.matchAll(classPattern)].map((match) => match[1]);
      return code && used.length && used.every((token) => classes.web.includes(token)) ? code : '';
    })(),
    nativeCss: nativeTemplate(classes.native, slug),
  };
}

const header = (description) =>
  `/* Generated by scripts/generate-gallery-reference.mjs; do not edit by hand. */\n/** ${description} */\n`;

const typed = (value) => `Record<DocsComponentName, ${value}>`;
const imports = (type) =>
  `import type { DocsComponentName } from '../catalog';\nimport type { ${type} } from './types';\n\n`;

const files = {
  'api.ts':
    header(
      'Props of every public part, read from both platform entry points and annotated from JSDoc or matching upstream rows.'
    ) +
    `import type { ComponentName } from '../../component-names';\nimport type { ApiPart } from './types';\n\n` +
    `export const apiReference: Record<ComponentName, ApiPart[]> = ${JSON.stringify(api, null, 2)};\n`,
  'styling.ts':
    header("BEM classes this package's web and native stylesheets define for each component.") +
    imports('StylingReference') +
    `export const stylingReference: ${typed('StylingReference')} = ${JSON.stringify(styling, null, 2)};\n`,
};

let stale = false;
for (const [file, content] of Object.entries(files)) {
  const target = path.join(out, file);
  if (check) {
    if (!existsSync(target) || readFileSync(target, 'utf8') !== content) {
      console.error(`${path.relative(root, target)} is out of date`);
      stale = true;
    }
  } else writeFileSync(target, content);
}
if (process.argv.includes('--report')) console.log(JSON.stringify(report, null, 2));
if (stale) process.exit(1);
