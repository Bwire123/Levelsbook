// Builds the "www" folder for the Android app from the web app's index.html.
// - bundles the Excel / PDF / Word libraries so the app works offline from first launch
// - adds native-bridge.js (native saving and sharing)
const fs = require("fs");
const esbuild = require("esbuild");
// Older phones have an old built-in browser (WebView) that cannot read modern JavaScript.
// Rewriting the app code to an older style makes it run on those phones too.
const old = (code) => esbuild.transformSync(code, { target: "chrome55", loader: "js" }).code;
const POLY = `if(!Array.prototype.flat){Object.defineProperty(Array.prototype,"flat",{value:function d(n){n=n===undefined?1:n;return this.reduce(function(a,x){return a.concat(Array.isArray(x)&&n>0?d.call(x,n-1):x)},[])},writable:true,configurable:true})}
if(!Array.prototype.flatMap){Object.defineProperty(Array.prototype,"flatMap",{value:function(f,t){return this.map(f,t).flat()},writable:true,configurable:true})}
if(!Array.prototype.at){Object.defineProperty(Array.prototype,"at",{value:function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]},writable:true,configurable:true})}
if(!Object.fromEntries){Object.fromEntries=function(it){var o={};for(var e of it)o[e[0]]=e[1];return o}}
if(!String.prototype.replaceAll){String.prototype.replaceAll=function(a,b){return a instanceof RegExp?this.replace(a,b):this.split(a).join(b)}}
if(!window.structuredClone){window.structuredClone=function(x){return JSON.parse(JSON.stringify(x))}}
(function(){function rc(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments)}
[window.Element,window.Document,window.DocumentFragment].forEach(function(C){if(C&&!C.prototype.replaceChildren)Object.defineProperty(C.prototype,"replaceChildren",{value:rc,writable:true,configurable:true})})})();
(function(){function fix(){try{var f=document.createElement("div");f.style.cssText="display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden";f.innerHTML="<i></i><i></i>";document.documentElement.appendChild(f);var ok=f.scrollHeight===1;document.documentElement.removeChild(f);if(!ok){document.documentElement.className+=" nogap";var st=document.createElement("style");st.textContent="#dlg{top:0;left:0;right:0;bottom:0}.nogap .job>*+*{margin-left:8px}.nogap .brow>*{margin:0 6px 6px 0}.nogap #prows .act>*+*{margin-left:2px}";document.head.appendChild(st)}}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix()})();
window.addEventListener("error",function(e){try{var d=document.getElementById("errbox");if(!d){d=document.createElement("div");d.id="errbox";d.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#b00020;color:#fff;font:12px monospace;padding:8px;max-height:40%;overflow:auto";document.body&&document.body.appendChild(d)}if(d)d.textContent="Error: "+(e.message||"")+" ("+(e.lineno||"?")+")"}catch(x){}});`;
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
// rewrite the app's own inline scripts (those without a src) to the older style
let nInline = 0;
h = h.replace(/<script>([\s\S]*?)<\/script>/g, (m, code) => { nInline++; return "<script>" + old(code) + "</script>"; });
if (!nInline) throw new Error("No inline script found in index.html");
h = h.replace("<head>", "<head><script>" + POLY + "</script>");
const i = h.lastIndexOf("</body>");
if (i < 0) throw new Error("No </body> in index.html");
h = h.slice(0, i) + '<script src="native-bridge.js"></script>' + h.slice(i);
fs.writeFileSync("www/index.html", h);
fs.writeFileSync("www/native-bridge.js", old(fs.readFileSync("native-bridge.js", "utf8")));
for (const f of ["icon-192.png", "icon-512.png"]) {
  if (fs.existsSync(f)) fs.copyFileSync(f, "www/" + f);
}
// No service worker or web manifest in the app: the app files are already on the phone.
console.log("www ready:", fs.readdirSync("www").join(", "));
