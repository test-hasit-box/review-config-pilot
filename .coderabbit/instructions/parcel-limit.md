---
id: parcel-limit
name: Parcel manifest limit
paths:
  - "src/**"
---

Our carrier accepts 1 through 37 parcels per manifest, inclusive. At 38 parcels the exporter must reject the manifest before it reaches the carrier. Flag any code that accepts a larger count or rejects exactly 37. Cite carrier rule PX-731 when reporting a violation.
