#!/usr/bin/env python3
"""Turn pins.csv (the database) into pins.geojson. Run: python3 build.py"""
import csv, json, sys
from datetime import date

pins, errors, seen = [], [], set()
summer = 5 <= date.today().month <= 9
with open("pins.csv", newline="", encoding="utf-8-sig") as f:
    for n, r in enumerate(csv.DictReader(f), 2):
        r = {k: (v or "").strip() for k, v in r.items()}
        if r["include"].lower() != "yes":
            continue
        if r["access"] not in ("", "yes", "public", "permissive"):
            continue
        if r["seasonal"] == "summer" and not summer:
            continue
        try:
            lat, lon = float(r["lat"]), float(r["lon"])
            assert 53.3 < lat < 53.8 and -113.8 < lon < -113.2
        except (ValueError, AssertionError):
            errors.append(f"row {n}: bad coordinates")
            continue
        if not r["id"] or r["id"] in seen:
            errors.append(f"row {n}: missing or repeated id")
            continue
        seen.add(r["id"])
        pins.append({"type": "Feature", "id": r["id"],
            "geometry": {"type": "Point", "coordinates": [lon, lat]},
            "properties": {"stop_id": r["id"], "name": r["name"], "category": r["category"],
                "access": "public", "opening_hours": r["opening_hours"] or None,
                "wheelchair": r["wheelchair"] or None, "coord_type": r["coord_type"],
                "confidence": r["confidence"], "source": r["source"]}})

if errors or not pins:
    sys.exit("\n".join(errors) or "no pins to write")
with open("pins.geojson", "w", encoding="utf-8") as f:
    json.dump({"type": "FeatureCollection", "features": pins}, f, ensure_ascii=False, indent=1)
print(f"Wrote {len(pins)} pins")
