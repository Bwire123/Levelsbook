SURVEY ASSISTANT - how to put it on the internet and install it

Files in this folder (upload ALL of them, keeping the same names):
  index.html, sw.js, manifest.webmanifest,
  icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png

1. Free hosting with GitHub Pages
   a) Sign in at github.com and tap the + at the top, then "New repository".
   b) Name it levelbook, choose Public, tap "Create repository".
   c) Tap "uploading an existing file", add all the files above, tap "Commit changes".
   d) Go to Settings > Pages. Under "Branch" choose main and the folder "/ (root)", then Save.
   e) After a minute your app is at:  https://YOUR-USERNAME.github.io/levelbook/

2. Install it on a phone
   Android (Chrome): open the link, tap the menu (three dots), then "Install app" or "Add to Home screen".
   iPhone (Safari): open the link, tap Share, then "Add to Home Screen".
   Open the app ONCE with internet so it can save itself and its Excel, PDF and Word tools.
   After that it opens with no signal.

3. Updating later
   Upload the new index.html to the same repository. Also change VERSION in sw.js
   (for example "levelbook-v2") so phones pick up the new copy.
   People see "A new version is ready. Close the app and open it again to update."
   Their saved jobs are not touched.

4. Android APK or Google Play (optional)
   Go to pwabuilder.com, paste your https link, and choose Android. It gives you a package you can
   share as an APK, or upload to Google Play (needs a Google Play developer account, one-time fee).

Notes
 - Jobs are stored on each phone. Use "Backup and restore" on the first screen to back them up or move them.
 - "Read levels from a photo" is not in this version, because it needs Claude behind it.
