const PINS = "https://raw.githubusercontent.com/yronk9/pitstop/main/pins_filtered.geojson";

// Download the pins; fall back to the last saved copy if offline
const fm = FileManager.local();
const cache = fm.joinPath(fm.documentsDirectory(), "pitstop-pins.json");
let data;
try {
  const req = new Request(PINS);
  req.timeoutInterval = 8;
  data = await req.loadJSON();
  if (!data.features) throw new Error("bad pin file");
  fm.writeString(cache, JSON.stringify(data));
} catch (e) {
  if (!fm.fileExists(cache)) throw e;
  data = JSON.parse(fm.readString(cache));
}

function status(hours) {
  if (hours === "24/7") return "open";
  // Only simple daily hours are trusted; anything else is unverified
  const m = /^(?:Mo-Su )?(\d\d):(\d\d)-(\d\d):(\d\d)$/.exec(hours || "");
  if (!m) return "unverified";
  const d = new Date();
  const now = d.getHours() * 60 + d.getMinutes();
  const start = +m[1] * 60 + +m[2], end = +m[3] * 60 + +m[4];
  if (end <= start) return "unverified";
  if (now < start || now >= end) return "closed";
  return end - now <= 30 ? "closing soon" : "open";
}

function km(aLat, aLon, bLat, bLon) {
  const r = x => x * Math.PI / 180;
  const h = Math.sin(r(bLat - aLat) / 2) ** 2 +
    Math.cos(r(aLat)) * Math.cos(r(bLat)) * Math.sin(r(bLon - aLon) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

Location.setAccuracyToHundredMeters();
const here = await Location.current();

const stops = data.features
  .filter(f => f.properties.access === "public")
  .map(f => {
    const [lon, lat] = f.geometry.coordinates;
    return { name: f.properties.name, lat, lon,
      status: status(f.properties.opening_hours),
      km: km(here.latitude, here.longitude, lat, lon) };
  })
  .filter(s => s.status !== "closed")
  .sort((a, b) => a.km - b.km);

const s = stops[0];
const note = !s ? "" : s.status === "unverified" ? ", hours unverified"
  : s.status === "closing soon" ? ", closing soon" : "";
// Test log: one row per run. Your location is not recorded.
try {
  const icloud = FileManager.iCloud();
  const path = icloud.joinPath(icloud.documentsDirectory(), "pitstop-log.csv");
  let text = "time,suggestion,hours,km,got_in,notes\n";
  if (icloud.fileExists(path)) {
    await icloud.downloadFileFromiCloud(path);
    text = icloud.readString(path).replace(/\n*$/, "\n");
  }
  const t = new Date();
  const two = n => String(n).padStart(2, "0");
  const when = `${t.getFullYear()}-${two(t.getMonth() + 1)}-${two(t.getDate())} ${two(t.getHours())}:${two(t.getMinutes())}`;
  const name = `"${(s ? s.name : "No stop found").replace(/"/g, '""')}"`;
  const row = [when, name, s ? s.status : "", s ? s.km.toFixed(1) : "", "", ""];
  icloud.writeString(path, text + row.join(",") + "\n");
} catch (e) {
  console.log("Log failed: " + e); // never block directions
}

Script.setShortcutOutput({
  say: s ? `${s.name}, ${s.km.toFixed(1)} kilometres${note}` : "No stop found",
  url: s ? `maps://?daddr=${s.lat},${s.lon}` : ""
});
// Opened in Scriptable: open Maps directly
if (config.runsInApp && s) {
  Safari.open(`maps://?daddr=${s.lat},${s.lon}`);
}
Script.complete();
