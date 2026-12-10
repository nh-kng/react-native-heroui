import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { git, hashes, mapPath, provenance, repositories, retainedPath, root, selected, upstreamTree } from './upstream-baselines.mjs';

// Refreshes the unchanged HeroUI baselines to the pinned submodule revisions and archives
// older-revision copies of owned files whose current upstream changes are deliberately unapplied.
const retainedRequests = JSON.parse(readFileSync(path.join(root, retainedPath), 'utf8'));
const map = JSON.parse(readFileSync(path.join(root, mapPath), 'utf8'));
for (const repo of repositories) {
  if (git(`upstream/${repo.id}`, 'rev-parse', 'HEAD') !== repo.commit) throw new Error(`Wrong revision: ${repo.id}`);
  if (git(`upstream/${repo.id}`, 'status', '--porcelain') !== '') throw new Error(`Dirty submodule: ${repo.id}`);
  rmSync(path.join(root, 'baselines', repo.id), { recursive: true, force: true });
  const tree = upstreamTree(repo);
  const files = [];
  for (const entry of tree.filter(({ origin }) => selected(repo, origin))) {
    if (entry.type !== 'blob' || !['100644', '100755'].includes(entry.mode)) throw new Error(`Unsupported upstream entry: ${entry.origin}`);
    const contents = readFileSync(path.join(root, 'upstream', repo.id, entry.origin));
    const digest = hashes(contents);
    if (digest.blob !== entry.blob) throw new Error(`Dirty upstream file: ${entry.origin}`);
    const local = `baselines/${repo.id}/${entry.origin}`;
    mkdirSync(path.dirname(path.join(root, local)), { recursive: true });
    writeFileSync(path.join(root, local), contents);
    files.push({ origin: entry.origin, local, upstreamBlob: entry.blob, sha256: digest.sha256 });
  }
  const components = repo.componentRoots.flatMap((directory) => {
    const names = [...new Set(files.filter(({ origin }) => origin.startsWith(`${directory}/`) && origin.slice(directory.length + 1).includes('/')).map(({ origin }) => origin.slice(directory.length + 1).split('/')[0]))].sort();
    return names.map((name) => {
      const origin = `${directory}/${name}`;
      const record = `baselines/${repo.id}/${origin}/UPSTREAM.md`;
      writeFileSync(path.join(root, record), provenance(repo, origin));
      return { name, origin, local: `baselines/${repo.id}/${origin}`, provenance: record, status: 'copied', apiTransformations: [], behaviorDeviations: [], stylingDeviations: [], knownUnappliedChanges: [] };
    });
  });
  const excluded = tree.filter(({ origin }) => !selected(repo, origin));
  const excludedRoots = [...new Set(excluded.map(({ origin }) => origin.split('/')[0]))].sort();
  const index = map.repositories.findIndex(({ id }) => id === repo.id);
  map.repositories[index] = { ...repo, lastReviewedCommit: repo.commit, lastIncorporatedCommit: repo.commit, localDeviations: [], files, components, exclusions: excludedRoots.map((name) => ({ path: name, fileCount: excluded.filter(({ origin }) => origin === name || origin.startsWith(`${name}/`)).length, reason: 'Upstream application, documentation, release tooling, or repository configuration; not part of the owned runtime baseline.' })) };
}
writeFileSync(path.join(root, mapPath), `${JSON.stringify(map, null, 2)}\n`);

rmSync(path.join(root, 'baselines/retained'), { recursive: true, force: true });
for (const group of retainedRequests.groups) {
  group.files = group.files.map(({ origin }) => {
    const contents = execFileSync('git', ['-C', path.join(root, 'upstream', group.repository), 'show', `${group.commit}:${origin}`], { maxBuffer: 32 * 1024 * 1024 });
    const local = `baselines/retained/${group.repository}-${group.version}/${origin}`;
    mkdirSync(path.dirname(path.join(root, local)), { recursive: true });
    writeFileSync(path.join(root, local), contents);
    const digest = hashes(contents);
    return { origin, local, upstreamBlob: digest.blob, sha256: digest.sha256 };
  });
}
writeFileSync(path.join(root, retainedPath), `${JSON.stringify(retainedRequests, null, 2)}\n`);
console.log('Refreshed baselines:', map.repositories.map(({ id, version, files }) => `${id} ${version} (${files.length} files)`).join(', '), `; retained ${retainedRequests.groups.reduce((n, g) => n + g.files.length, 0)} files.`);
