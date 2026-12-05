const assert = require('node:assert/strict')
assert.equal(require('picocolors').createColors(false).green('pnpm'), 'pnpm')
console.log('pnpm install + pnpm test OK')
