// LevelsPro: Android app bridge.
// Only runs inside the Android app. It replaces browser downloads and browser sharing
// with the phone's own file saving and share sheet, which accept Excel and Word files.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins || {}, FS = P.Filesystem, SH = P.Share;
  // Lets the app's "Do you want to exit?" box close the app.
  if (P.App && P.App.exitApp) window.exitApp = function () { P.App.exitApp(); };
  if (!FS || !SH) return;
  var uris = {};
  function b64(blob) {
    return new Promise(function (ok, no) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result).split(",")[1] || ""); };
      r.onerror = no;
      r.readAsDataURL(blob);
    });
  }
  function note(t) { try { msg(t); } catch (e) {} }
  async function shareNative(name) {
    var uri = uris[name];
    if (!uri) { note("The file could not be prepared for sharing."); return; }
    try {
      await SH.share({ title: name, files: [uri], dialogTitle: "Send or save " + name });
    } catch (e) {
      var m = String((e && (e.message || e.errorMessage)) || e || "");
      if (/cancel/i.test(m)) return;
      note("Sharing failed: " + m);
    }
  }
  // 1. "Saving" writes the file into the app's own folder so it can be shared.
  window.saveFile = async function (blob, name) {
    var data = await b64(blob);
    var res = await FS.writeFile({ path: name, data: data, directory: "CACHE", recursive: true });
    uris[name] = res.uri;
  };
  // 2. After an export, go straight to the phone's share sheet.
  window.askShare = function (blob, name) {
    note("Choose where to send or save " + name + ".");
    shareNative(name);
  };
  window.shareFileOnly = function (blob, name) { shareNative(name); };
})();
