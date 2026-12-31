SURVEY ASSISTANT
A levelling book for road works. It works on a phone, with or without internet.

WHAT IT DOES
- Works out reduced levels from your BS, IS and FS readings (HOC = RL + BS, IS RL = HOC - IS, change points carry the level forward).
- Road book: for each chainage it takes the centreline (CL) level and the crossfall for your side (LHS or RHS) from your uploaded centreline file, and works out the design level for the layer you are booking (AC, Base, Subbase, Subgrade, G7 Top or Roadbed). The difference is shown as measured minus design, in metres: red for positive, green for negative.
- Normal booking: a plain BS, IS and FS booking sheet with HOC and RL columns. No chainages, crossfalls or CL.
- Accuracy check (green when fine, red when not):
    Arithmetic check: sum of BS minus sum of FS must equal last RL minus first RL.
    Misclosure: the level you measure on a closing benchmark against its known level, compared with the allowed misclosure in Project settings.
  If the check is red when you export, the app asks you to confirm.
- Exports to Excel (with formulas), PDF, image (PNG) and Word. After saving, the app offers to share the file.

HOW TO USE IT
1. First page, "Project settings": consultant, employer, contractor, project, layer thicknesses, backslope, allowed misclosure. These are the defaults for new jobs.
2. First page, "Uploads":
     1. Benchmark list: two columns, name and level. Type a name in a job and its level fills in.
     2. Centreline and crossfalls: four columns, chainage, left crossfall, right crossfall, finished centreline level. Type a chainage in a road book and its CL and crossfall fill in.
   Accepted files: Excel (.xlsx), CSV, TSV or TXT.
3. Create a job, choose the booking type (a layer, or Normal booking), and for a layer choose the side.
4. Enter readings. Use +CP after any IS to add a change point, +IS to add another intermediate sight. An FS with no BS means you have closed on a benchmark. Every removal asks you to confirm. Undo and redo are at the top right.
5. Export file (Excel, PDF, PNG or Word).

Settings and uploads inside a job belong to that job only. The ones on the first page are copied into each new job when it is created.

YOUR DATA
Jobs are stored on the phone itself, not on the internet. Nobody else can see them, and they are not backed up for you. Use "Backup And Restore" in General Project Settings: back up to a file, or (optional) to your own Google Drive, and restore after a reinstall.
Updating the app does not delete your jobs. Uninstalling it or clearing the browser's site data does.

FILES IN THIS FOLDER (upload ALL, same names)
  index.html, sw.js, manifest.webmanifest,
  icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, README.txt

PUTTING IT ONLINE (GitHub Pages)
1. Make a public repository on github.com and upload all the files above.
2. Settings > Pages > Deploy from a branch > main > / (root) > Save.
3. After a minute the app is at https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/
   The address is case sensitive.

INSTALLING ON A PHONE
Android (Chrome): open the link, tap the menu (three dots), then "Install app" or "Add to Home screen".
iPhone (Safari): open the link, tap Share, then "Add to Home Screen".
Open the app once with internet so it can save itself and its Excel, PDF and Word tools. After that it opens with no signal.

UPDATING LATER
Upload the new index.html and sw.js to the same repository (they replace the old ones). Change the VERSION line in sw.js each time (for example "levelbook-v5") so phones pick up the new copy. People see "A new version is ready. Close the app and open it again to update." Saved jobs are not touched.

ANDROID APP / GOOGLE PLAY (optional)
Go to pwabuilder.com, paste your https link and choose Android. It gives a package you can share as an APK, or upload to Google Play (needs a Google Play developer account, one-time fee).
