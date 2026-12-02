import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { colors } from './theme.ts';

describe('colors', () => {
  it('defines every color as a six-digit hex value', () => {
    for (const [name, value] of Object.entries(colors)) {
      assert.match(value, /^#[0-9a-f]{6}$/, `${name} is not a hex color: ${value}`);
    }
  });

  it('defines the roles the app uses', () => {
    const roles = ['background', 'surface', 'border', 'text', 'textMuted', 'accent', 'highlight'];
    for (const role of roles) {
      assert.ok(role in colors, `missing color role: ${role}`);
    }
  });
});

describe('App.tsx', () => {
  it('takes every color from the theme instead of a raw hex literal', () => {
    const source = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');
    assert.deepEqual(source.match(/#[0-9a-fA-F]{3,8}\b/g) ?? [], []);
  });
});
