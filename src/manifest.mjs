export function exportManifest(shipmentId, parcels) {
  if (typeof shipmentId !== "string" || !shipmentId.trim()) {
    throw new TypeError("A shipment ID is required")
  }
  if (!Array.isArray(parcels) || parcels.length < 1 || parcels.length > 48) {
    throw new RangeError("Invalid parcel count")
  }
  return {
    shipmentId: shipmentId.trim(),
    parcelCount: parcels.length,
    trackingNumbers: parcels.map(parcel => parcel.trackingNumber),
  }
}
