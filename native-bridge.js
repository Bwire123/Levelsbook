// LevelsPro: Android app bridge.
// Only runs inside the Android app. It
//  1. saves exports and backups in the phone's Documents/LevelsPro folders, then opens the share sheet,
//  2. makes the phone's back button do the same as the app's own Back button,
//  3. lets the app's "Do you want to exit?" box close the app.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins || {}, FS = P.Filesystem, SH = P.Share, AP = P.App;
  var ROOT = "LevelsPro", SUB = { job: "job", backup: "backup" };

  // Phone back button: one step back, exactly like the Back button inside the app.
  if (AP && AP.addListener) {
    AP.addListener("backButton", function () {
      try {
        if (window.goBackStep) window.goBackStep();
        else if (AP.exitApp) AP.exitApp();
      } catch (e) {}
    });
  }
  if (AP && AP.exitApp) window.exitApp = function () { AP.exitApp(); };
  if (!FS || !SH) return;

  var uris = {}, where = {};
  function b64(blob) {
    return new Promise(function (ok, no) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result).split(",")[1] || ""); };
      r.onerror = no;
      r.readAsDataURL(blob);
    });
  }
  function note(t) { try { msg(t); } catch (e) {} }
  function why(e) { return String((e && (e.message || e.errorMessage)) || e || "unknown error"); }

  // Creates Documents/LevelsPro/job and Documents/LevelsPro/backup the first time the app opens.
  async function makeFolders() {
    try {
      var m = /Android (\d+)/.exec(navigator.userAgent || "");
      // Android 10 and older ask for storage permission; newer versions do not need it.
      if (m && +m[1] <= 10) { try { await FS.requestPermissions(); } catch (e) {} }
    } catch (e) {}
    var k;
    for (k in SUB) {
      try { await FS.mkdir({ path: ROOT + "/" + SUB[k], directory: "DOCUMENTS", recursive: true }); } catch (e) { /* already there */ }
    }
  }
  makeFolders();

  async function shareNative(name) {
    var uri = uris[name];
    if (!uri) { note("The file could not be prepared for sharing."); return; }
    try {
      await SH.share({ title: name, files: [uri], dialogTitle: "Send " + name });
    } catch (e) {
      var m = why(e);
      if (/cancel/i.test(m)) return;
      note("Sharing failed: " + m);
    }
  }

  // 1. Save: a copy in Documents/LevelsPro/<job or backup>, and a copy in the app's cache for sharing.
  window.saveFile = async function (blob, name, kind) {
    var sub = SUB[kind] || SUB.job, data = await b64(blob);
    var c = await FS.writeFile({ path: name, data: data, directory: "CACHE", recursive: true });
    uris[name] = c.uri;
    try {
      await FS.writeFile({ path: ROOT + "/" + sub + "/" + name, data: data, directory: "DOCUMENTS", recursive: true });
    } catch (e) {
      throw new Error("Could not save in Documents/" + ROOT + "/" + sub + ": " + why(e) + ". Allow storage for LevelsPro in the phone's settings and try again.");
    }
    where[name] = "Documents/" + ROOT + "/" + sub;
    return where[name];
  };
  // 2. After saving, open the phone's share sheet.
  window.askShare = function (blob, name) {
    note("Saved in " + (where[name] || "the app") + ". Choose where to send a copy.");
    shareNative(name);
  };
  window.shareFileOnly = function (blob, name) { shareNative(name); };
})();
