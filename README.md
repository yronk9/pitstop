<p align="center">
  <img src="assets/logo.png" alt="pitstop logo" width="196">
</p>

<h1 align="center">Pitstop</h1>

<p align="center">
  <em>Find the closest open restroom and open it straight in Maps—via Scriptable.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/app-Scriptable%20(iOS)-111111?style=flat-square" alt="Scriptable iOS">
  <img src="https://img.shields.io/badge/pack-edmonton%20v1-111111?style=flat-square" alt="Edmonton pack">
  <img src="https://img.shields.io/badge/handoff-Apple%20Maps-111111?style=flat-square" alt="Apple Maps handoff">
  <img src="https://img.shields.io/badge/data-OSM%20%2B%20ODbL-111111?style=flat-square" alt="ODbL">
</p>

<p align="center">
  <strong>JavaScript for Scriptable &middot; Local GeoJSON data &middot; Instant coordinate handoff to built-in Maps</strong><br>
  <strong>No LLM in the loop &middot; No account or tracking &middot; Works as a one-tap Home Screen / Siri shortcut</strong>
</p>

---

When you need a restroom right now, `pitstop` runs inside **Scriptable** on iOS, checks your current GPS location against a local restroom list, picks the nearest open spot, and launches built-in **Maps** with turn-by-turn directions.

## What it does

- **One-tap lookup:** Trigger directly from Scriptable, an iOS Shortcut, or Siri.
- **Distance + access screening:** Finds the nearest public restroom instead of vague mall or building pins.
- **No AI/LLM calls:** Runs simple, deterministic distance/coordinate math directly on-device.
- **Built-in Maps handoff:** Passes clean coordinates straight to Apple Maps so you can start navigating immediately.

## How it works

1. Run the `pitstop` script in **Scriptable** (or via an iOS Shortcut / Siri).
2. The script grabs your current coordinates (`Location.current()`).
3. It calculates the nearest eligible restroom location from the dataset.
4. It opens the destination coordinates directly in built-in **Maps** for navigation.

## Setup

1. Install **Scriptable** from the iOS App Store.
2. Copy the `pitstop` JavaScript file into a new script in Scriptable.
3. Grant **Location** permission when prompted on first run.
4. *(Optional)* Add it to the iOS **Shortcuts** app or your Home Screen for one-tap / hands-free use.

## FAQ

**Why Scriptable instead of a standalone app?**
Zero App Store overhead, instant tweaks in JavaScript, native access to iOS GPS/Shortcuts, and direct handoff to built-in Maps.

**Why no live scraping or AI?**
Deterministic coordinate math is faster, works reliably on weak cell signal, and never hallucinates a closed or fake location.

**Does it store my location or home address?**
No. Lookups happen locally on-device with no remote logging.

## License

OSM data © OpenStreetMap contributors (ODbL).
