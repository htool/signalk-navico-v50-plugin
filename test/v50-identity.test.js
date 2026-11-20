const test = require('node:test')
const assert = require('node:assert/strict')
const {
  addressClaim,
  mergeOptions,
} = require('../lib/v50-identity')

test('addressClaim is canboat .fields form (N2kDevice reads fields only)', function () {
  const opts = mergeOptions({ modelId: 'V60B', uniqueNumber: 28471 })
  const claim = addressClaim(opts)
  assert.equal(claim.data, undefined)
  assert.ok(claim.fields)
  assert.equal(claim.fields.uniqueNumber, 28471)
  assert.equal(claim.fields.manufacturerCode, 381)
  assert.equal(claim.fields.deviceFunction, 190)
  assert.equal(claim.fields.deviceClass, 'Communication')
  assert.equal(claim.fields.industryGroup, 'Marine')

  // N2kDevice only fills uniqueNumber if missing — other fields must already be set.
  claim.fields = claim.fields || {}
  if (claim.fields.uniqueNumber === undefined) {
    claim.fields.uniqueNumber = opts.uniqueNumber
  }
  assert.equal(claim.fields.deviceFunction, 190)
  assert.equal(claim.fields.manufacturerCode, 381)
})

test('defaults avoid Triton2 address 25', function () {
  const opts = mergeOptions({ modelId: 'V60B' })
  assert.notEqual(opts.preferredAddress, 25)
  assert.equal(opts.preferredAddress, 28)
  assert.equal(opts.uniqueNumber, 28471)
})
