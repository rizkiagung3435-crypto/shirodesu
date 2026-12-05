import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import {
  filterProjects,
  getAdjacentProjectId,
  validateContactForm,
} from './portfolioFilters';

test('filterProjects returns all projects when category is all', () => {
  const result = filterProjects(PROJECTS, 'all');
  assert.equal(result.length, 5);
});

test('filterProjects filters mobile, web, and system categories accurately', () => {
  const mobile = filterProjects(PROJECTS, 'mobile');
  assert.deepEqual(
    mobile.map((p) => p.id),
    ['travlo', 'balancify']
  );

  const web = filterProjects(PROJECTS, 'web');
  assert.deepEqual(
    web.map((p) => p.id),
    ['sanora', 'agoda']
  );

  const system = filterProjects(PROJECTS, 'system');
  assert.deepEqual(
    system.map((p) => p.id),
    ['factory-flow']
  );
});

test('getAdjacentProjectId wraps cleanly at list boundaries', () => {
  assert.equal(getAdjacentProjectId(PROJECTS, 'travlo', 'prev'), 'balancify');
  assert.equal(getAdjacentProjectId(PROJECTS, 'balancify', 'next'), 'travlo');
  assert.equal(getAdjacentProjectId(PROJECTS, 'sanora', 'next'), 'factory-flow');
  assert.equal(getAdjacentProjectId([], 'travlo', 'next'), null);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'Hi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Rizki Agung',
    email: 'rizki@example.com',
    message: 'Would love to collaborate on a UI/UX project.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
