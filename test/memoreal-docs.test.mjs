import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const README_PATH = path.resolve(__dirname, '../README.md');
const PACKAGE_PATH = path.resolve(__dirname, '../package.json');

describe('kolivri-voice-mcp Memoreal companion and standalone documentation suite', () => {
  it('verifies README.md has Memoreal call-center companion section and zero leaks', () => {
    assert.ok(fs.existsSync(README_PATH), 'README.md must exist');
    const readme = fs.readFileSync(README_PATH, 'utf8');

    // Required section header and key links
    assert.ok(
      readme.includes('## 12.9 ms Returning-Caller & Agent Memory (Powered by Memoreal)'),
      'README.md must contain the 12.9 ms Returning-Caller section header'
    );
    assert.ok(
      readme.includes('https://memoreal.kolivri.com/?market=call-center&utm_source=kolivri-voice-mcp'),
      'README.md must contain the UTM-tagged Memoreal call-center link'
    );
    assert.ok(
      readme.includes('@kolivri/memoreal-mcp'),
      'README.md must reference the @kolivri/memoreal-mcp npm package'
    );
    assert.ok(
      readme.includes('npx -y @kolivri/memoreal-mcp setup'),
      'README.md must include the setup command'
    );

    // Standalone paths verification
    assert.ok(
      readme.includes('/path/to/kolivri-voice-mcp/src/server.mjs'),
      'README.md must document the standalone server path'
    );
    assert.ok(
      readme.includes('npm test'),
      'README.md must document npm test in Running Tests'
    );

    // Negative assertions: zero legacy memoria domain and zero kolivri-code path references
    assert.ok(
      !readme.includes('memoria.kolivri.com'),
      'README.md must not contain legacy memoria.kolivri.com URLs'
    );
    assert.ok(
      !readme.includes('kolivri-code'),
      'README.md must not contain monorepo kolivri-code paths'
    );
  });

  it('verifies package.json scripts.test includes both unit test files', () => {
    assert.ok(fs.existsSync(PACKAGE_PATH), 'package.json must exist');
    const pkg = JSON.parse(fs.readFileSync(PACKAGE_PATH, 'utf8'));

    assert.ok(pkg.scripts && typeof pkg.scripts.test === 'string', 'package.json must define scripts.test');
    assert.ok(
      pkg.scripts.test.includes('./test/voice-mcp.test.mjs'),
      'scripts.test must run voice-mcp.test.mjs'
    );
    assert.ok(
      pkg.scripts.test.includes('./test/memoreal-docs.test.mjs'),
      'scripts.test must run memoreal-docs.test.mjs'
    );
  });
});
