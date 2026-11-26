const test = require('node:test')
const assert = require('node:assert/strict')
const {
  addressClaim,
  mergeOptions,
} = require('../lib/v50-identity')

test('addressClaim uses Title Case fields so toPgn is not all 0xFF', function () {
  const { toPgn } = require('@canboat/canboatjs')
  const opts = mergeOptions({ modelId: 'V60B', uniqueNumber: 28471 })
  const claim = addressClaim(opts)
  assert.equal(claim.data, undefined)
  assert.ok(claim.fields)
  assert.equal(claim.fields['Unique Number'], 28471)
  assert.equal(claim.fields['Manufacturer Code'], 381)
  assert.equal(claim.fields['Device Function'], 190)
  assert.equal(claim.fields['Device Class'], 70)
  assert.equal(claim.fields['Device Instance Lower'], 0)
  assert.equal(claim.fields['Device Instance Upper'], 0)
  assert.equal(claim.fields['Industry Group'], 4)

  const buf = toPgn(claim)
  assert.ok(buf)
  const hex = Buffer.from(buf).toString('hex')
  assert.notEqual(hex, 'ffffffffffffffff')
  assert.equal(hex, '376fa02f00be8dc0')
})

test('defaults avoid Triton2 address 25', function () {
  const opts = mergeOptions({ modelId: 'V60B' })
  assert.notEqual(opts.preferredAddress, 25)
  assert.equal(opts.preferredAddress, 28)
  assert.equal(opts.uniqueNumber, 28471)
})
