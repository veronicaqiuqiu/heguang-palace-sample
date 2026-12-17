import test from 'node:test';
import assert from 'node:assert/strict';
import { createInteraction } from './interaction.mjs';

test('prompt stays visible across minor movement around the entry edge', () => {
  const scene = createInteraction();
  assert.equal(scene.update(2.1), false);
  assert.equal(scene.update(2), true);
  assert.equal(scene.update(2.1), true);
  assert.equal(scene.update(2.31), false);
});

test('activation requires proximity and ignores repeat presses during cooldown', () => {
  const scene = createInteraction();
  assert.equal(scene.activate(0), false);
  scene.update(1);
  assert.equal(scene.activate(0), true);
  assert.equal(scene.activate(50), false);
  scene.update(4);
  scene.update(1);
  assert.equal(scene.activate(1199), false);
  assert.equal(scene.activate(1200), true);
});

test('invalid measurements and clock values do not trigger the action', () => {
  const scene = createInteraction();
  assert.equal(scene.update(Infinity), false);
  assert.equal(scene.update(-1), false);
  scene.update(1);
  assert.equal(scene.activate(NaN), false);
  assert.throws(() => createInteraction({ enter: 4, leave: 3 }), RangeError);
});
