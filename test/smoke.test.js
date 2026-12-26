const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

test('core application files exist', () => {
  for (const rel of ['server.js', 'public/index.html', 'public/app.js', 'public/index.css']) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing required file: ${rel}`);
  }
});

test('data JSON files are valid JSON when present', () => {
  for (const rel of ['data/db.json', 'data/watchlist.json']) {
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full)) {
      const parsed = JSON.parse(fs.readFileSync(full, 'utf8'));
      assert.ok(parsed && typeof parsed === 'object', `${rel} must be a JSON object or array`);
    }
  }
});
