import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLanyardRibbonPaths,
  clampLanyardOffset,
  computePendulumAngle,
} from './lanyardPhysics';

test('clampLanyardOffset keeps displacements within elastic tether bounds', () => {
  const origin = clampLanyardOffset(0, 0);
  assert.deepEqual(origin, { x: 0, y: 0 });

  const farRightDown = clampLanyardOffset(500, 400);
  assert.ok(farRightDown.x <= 84);
  assert.ok(farRightDown.y <= 58);

  const farUp = clampLanyardOffset(-300, -250);
  assert.ok(farUp.x >= -84);
  assert.ok(farUp.y >= -20);
});

test('computePendulumAngle tilts opposite horizontal pull within bounds', () => {
  assert.equal(computePendulumAngle(0, 0, -3.5), -3.5);
  const pulledRight = computePendulumAngle(50, 0, -3.5);
  assert.ok(pulledRight < -3.5);
  const extremeLeft = computePendulumAngle(-400, 0, -3.5);
  assert.equal(extremeLeft, 20.5);
});

test('buildLanyardRibbonPaths creates continuous loop paths anchored at top apex and meeting at buckle', () => {
  const paths = buildLanyardRibbonPaths(150, 118);
  assert.ok(paths.leftStrap.startsWith('M130 14'));
  assert.ok(paths.leftStrap.endsWith('145 118'));
  assert.ok(paths.rightStrap.startsWith('M130 14'));
  assert.ok(paths.rightStrap.endsWith('155 118'));
});
