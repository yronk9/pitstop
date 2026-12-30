# Pitstop Shortcut - for Scriptable

<p align="center">
  <img src="https://i.imgur.com/ICQlHFE.jpeg" alt="Pitstop Shortcut preview" width="320">
</p>

<p align="center">
  <img src="https://i.imgur.com/EJfPPBp.png" alt="Pins preview">
</p>

Locations: Edmonton

A lightweight Scriptable tool for iOS that finds the closest open public restroom and hands the coordinates straight off to Apple Maps.

## What it does
- Checks your current GPS location against a local Edmonton GeoJSON dataset.
- Screens out vague building pins using simple, on-device distance math (no AI, accounts, or tracking).
- Launches built-in Maps with turn-by-turn directions in one tap via Scriptable, Shortcuts, or Siri.

## How to run
1. Install **Scriptable** from the iOS App Store.
2. Copy the `pitstop` JavaScript file into a new script and grant **Location** permission.
3. *(Optional)* Add it to **Shortcuts** or your Home Screen for quick, hands-free use.
