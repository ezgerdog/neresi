# Neresi? 📍

**Play:** https://ezgerdog.github.io/neresi/

A daily street-photo geography game. You are dropped on a street, look around the photo, then pin where you think you are on the map. The closer your guess, the more points (max 5,000).

## Modes
| Mode | Locations | Scoring scale |
|---|---|---|
| 🏙️ İstanbul | 694 spots in 400+ neighbourhoods across all 39 districts | metres to a few km |
| 🇹🇷 Türkiye | 622 spots in 76 provinces, from city centres to small towns | tens to hundreds of km |
| 🌍 World | 1,629 spots in 1,500+ cities and towns in 189 countries | hundreds to thousands of km |

Every mode has one daily spot, the same for everyone, refreshed at midnight Istanbul time, so players can compare scores. Random mode gives unlimited spots.

## Features
- 360° street imagery with walking navigation (MapillaryJS)
- Result map with your guess, the real spot and the distance
- Emoji result sharing (🟩🟨🟧🟥), stats and streaks per mode
- Turkish / English UI, mobile-first layout
- No sign-up, no backend: progress is stored locally

## Tech
Vanilla JavaScript, Leaflet, MapillaryJS, seeded PRNG for the daily sets. The location pools were built with the Mapillary Graph API: a grid over İstanbul and Türkiye plus Natural Earth populated places worldwide, preferring recent panoramic images. İstanbul neighbourhood names come from OpenStreetMap Nominatim reverse geocoding (`tools/`).

## Credits
Street photos: Mapillary contributors (CC BY-SA). Place names: Natural Earth (public domain) and © OpenStreetMap contributors. Map: OpenFreeMap, © OpenMapTiles, © OpenStreetMap contributors. Libraries: Leaflet (BSD-2), MapLibre GL JS (BSD-3), MapillaryJS (MIT).

Made by [Ezgi Erdoğan](https://ezgerdog.github.io).
