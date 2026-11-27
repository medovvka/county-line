import assert from 'node:assert/strict';
import { createRun, seeded, act, updateRun, FINISH } from './src/run.js';
import { spawnHazards } from './src/hazards.js';

const audio = { play() {} };
const tick = s => updateRun(s, 1 / 60, audio);
const a = seeded(7), b = seeded(7);
assert.deepEqual(Array.from({ length: 30 }, a), Array.from({ length: 30 }, b));

function collision(type, action) {
  const s = createRun(7);
  s.spawn = 10;
  s.hazards = [{ x: 396, lane: 1, type }];
  if (action === 'hop') { act(s, 'hop', audio); s.hop = .4; }
  if (action === 'slide') act(s, 'slide', audio);
  tick(s);
  return s;
}
assert.equal(collision('oven').lives, 2);
assert.equal(collision('knife').lives, 2);
assert.equal(collision('oven', 'hop').lives, 3);
assert.equal(collision('knife', 'slide').lives, 3);
assert.equal(collision('oven', 'slide').lives, 2);
assert.equal(collision('knife', 'hop').lives, 2);
assert(collision('corn').score >= 50);
assert(collision('oven', 'hop').score >= 50);

const recovery = collision('oven');
const gap = recovery.gap;
for (let i = 0; i < 30; i++) tick(recovery);
assert(recovery.gap > gap);
const dodging = collision('oven');
const lives = dodging.lives;
dodging.hazards.push({ x: 396, lane: 1, type: 'knife' });
tick(dodging);
assert.equal(dodging.lives, lives, 'one collision cannot drain several feathers');

const bounds = createRun(1);
for (let i = 0; i < 10; i++) act(bounds, 'up', audio);
assert.equal(bounds.lane, 0);
for (let i = 0; i < 10; i++) act(bounds, 'down', audio);
assert.equal(bounds.lane, 2);

for (const seed of [0, 1, 7, 42, 0xffffffff]) {
  const s = createRun(seed);
  for (let i = 0; i < 4000 && !s.outcome; i++) {
    const danger = s.hazards.filter(h => h.type !== 'corn' && !h.done && h.x > 395 && h.x < 680);
    if (danger.some(h => h.lane === s.lane)) {
      const safe = [0, 1, 2].find(lane => !danger.some(h => h.lane === lane));
      if (safe !== undefined) s.lane = safe;
    }
    tick(s);
  }
  assert.equal(s.outcome, 'escaped', `lane route should be winnable with seed ${seed}`);
  assert.equal(s.yards, FINISH);
}
const caught = createRun(7);
for (let i = 0; i < 4000 && !caught.outcome; i++) tick(caught);
assert.equal(caught.outcome, 'caught');
assert.equal(caught.lives, 0);
const frozen = JSON.stringify(caught);
tick(caught);
assert.equal(JSON.stringify(caught), frozen);

const waves = createRun(7);
waves.yards = 700;
for (let i = 0; i < 12; i++) {
  waves.hazards = [];
  spawnHazards(waves);
  assert(new Set(waves.hazards.filter(h => h.type !== 'corn').map(h => h.lane)).size <= 2);
}
console.log('PASS: seeded runs, collision actions, pickups, recovery, lane bounds, safe waves, caught and escaped.');
