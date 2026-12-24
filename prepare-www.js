// Builds the "www" folder for the Android app from the web app's index.html.
// - bundles the Excel / PDF / Word libraries so the app works offline from first launch
// - adds native-bridge.js (native saving and sharing)
const fs = require("fs");
fs.rmSync("www", { recursive: true, force: true });
fs.mkdirSync("www/lib", { recursive: true });
let h = fs.readFileSync("index.html", "utf8");
const libs = [
  ["https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js", "node_modules/exceljs/dist/exceljs.min.js", "exceljs.min.js"],
  ["https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js", "node_modules/jszip/dist/jszip.min.js", "jszip.min.js"],
  ["https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js", "node_modules/jspdf/dist/jspdf.umd.min.js", "jspdf.umd.min.js"],
  ["https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js", "node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.min.js", "jspdf.plugin.autotable.min.js"]
];
for (const [url, src, name] of libs) {
  if (!h.includes(url)) throw new Error("Script tag not found in index.html: " + url);
  if (!fs.existsSync(src)) throw new Error("Library file missing: " + src);
  fs.copyFileSync(src, "www/lib/" + name);
  h = h.split(url).join("lib/" + name);
}
const i = h.lastIndexOf("</body>");
if (i < 0) throw new Error("No </body> in index.html");
h = h.slice(0, i) + '<script src="native-bridge.js"></script>' + h.slice(i);
fs.writeFileSync("www/index.html", h);
for (const f of ["native-bridge.js", "icon-192.png", "icon-512.png"]) {
  if (fs.existsSync(f)) fs.copyFileSync(f, "www/" + f);
}
// No service worker or web manifest in the app: the app files are already on the phone.
console.log("www ready:", fs.readdirSync("www").join(", "));
