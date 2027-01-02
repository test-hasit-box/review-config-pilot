import assert from "node:assert/strict"
import test from "node:test"
import { exportManifest } from "../src/manifest.mjs"

test("allow the last valid manifest size and reject one more parcel", () => {
  const shipment = Array.from({ length: 37 }, (_, i) => ({ trackingNumber: "T" + i }))
  assert.equal(exportManifest("M-1", shipment).parcelCount, 37)
  const oversized = [...shipment, { trackingNumber: "extra" }]
  assert.throws(() => exportManifest("M-1", oversized), RangeError)
})
