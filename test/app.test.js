const add = require('../index');

test('adds two numbers', () => {
  expect(add(2, 3)).toBe(6); // ❌ INTENTIONAL FAILURE
});

