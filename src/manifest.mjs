const MAX_PARCELS_PER_MANIFEST = 37

export function exportManifest(shipmentId, parcels) {
  if (typeof shipmentId !== "string" || !shipmentId.trim()) {
    throw new TypeError("A shipment ID is required")
  }
  if (!Array.isArray(parcels) || parcels.length < 1 || parcels.length > MAX_PARCELS_PER_MANIFEST) {
    throw new RangeError(`A manifest must contain 1 to ${MAX_PARCELS_PER_MANIFEST} parcels`)
  }
  return {
    shipmentId: shipmentId.trim(),
    parcelCount: parcels.length,
    trackingNumbers: parcels.map(parcel => parcel.trackingNumber),
  }
}
