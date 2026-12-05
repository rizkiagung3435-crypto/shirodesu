import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFlexibleLanyardPaths,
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

test('buildFlexibleLanyardPaths anchors inside top collar and splits seamlessly into clasp buckle', () => {
  const rest = buildFlexibleLanyardPaths(0, 0);
  assert.ok(rest.leftStrap.startsWith('M60.0 24.0'));
  assert.ok(rest.leftStrap.endsWith('134.5 196.0'));
  assert.ok(rest.leftLowerBatik.endsWith('134.5 196.0'));
  assert.ok(rest.rightStrap.startsWith('M220.0 24.0'));
  assert.ok(rest.rightStrap.endsWith('145.5 196.0'));
  assert.ok(rest.rightLowerBatik.endsWith('145.5 196.0'));

  const pulledRight = buildFlexibleLanyardPaths(40, 16);
  assert.ok(pulledRight.leftStrap.endsWith('174.5 212.0'));
  assert.ok(pulledRight.rightStrap.endsWith('185.5 212.0'));
  assert.notEqual(pulledRight.rightUpperBlue, rest.rightUpperBlue);
  assert.ok(rest.leftShoulderPoint.x > 60 && rest.leftShoulderPoint.x < 100);
  assert.ok(rest.rightShoulderPoint.x > 180 && rest.rightShoulderPoint.x < 220);
  assert.ok(rest.rightLowerPoint.y > 140 && rest.rightLowerPoint.y < 190);
  assert.ok(rest.rightLowerAngle > 90 && rest.rightLowerAngle < 140);
  assert.notEqual(pulledRight.collarArch, rest.collarArch);
  assert.notEqual(pulledRight.leftFoldOuter, rest.leftFoldOuter);
  assert.notEqual(pulledRight.rightFoldOuter, rest.rightFoldOuter);
});
