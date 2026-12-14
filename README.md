# Budget-friendly-

A mobile-friendly PWA for planning and tracking the Sikkim trip budget. It stores trip updates locally, shows category-wise expenses, settlements, trip roadmap, stopping points, and offline route information.

## Features

- Member, deposit, and expense management
- Total deposit, expense, fund balance, and per-person cost
- Add, edit, and delete transactions
- Category-wise spending and settlement calculation
- 7-day Sikkim/North Sikkim roadmap
- Offline route schematic and stop details
- WhatsApp, SMS, and email update buttons
- Mobile install support through PWA
- Login-protected app view

## Live App

After GitHub Pages is enabled:

https://Avi-nash4.github.io/Budget-friendly-/darjeeling-trip.html

## GitHub Pages Setup

1. Open the [repository settings](https://github.com/Avi-nash4/Budget-friendly-).
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`.
5. Click **Save**.
6. Wait 1-3 minutes and open the Live App URL above.

## Install on Android

1. Open the public app URL in Chrome.
2. Enter the login details.
3. Open Chrome's three-dot menu.
4. Select **Install app** or **Add to Home screen**.
5. Confirm the installation.

## Local Development

Open the project folder in a terminal and run:

```powershell
python -m http.server 8000
```

Then open:

http://localhost:8000/darjeeling-trip.html

## Permanent Data Storage

Trip members, deposits, expenses, and trip days are stored in browser `localStorage`. Data remains after refresh and app restart on the same browser/device.

Clearing browser site data or uninstalling browser data removes the local records.

## WhatsApp Notifications

Add a member's mobile number in the **Log** tab. After a transaction, use that member's WhatsApp button to open a prefilled WhatsApp update. WhatsApp requires the final Send tap manually.

## Security Note

The current login is a frontend app gate. It prevents casual access, but credentials stored inside a static website can be inspected. For real security and shared cloud data, use Firebase or Supabase Authentication with server-side database rules.

## Project Files

- `darjeeling-trip.html` - app structure
- `styles.css` - responsive mobile styling
- `script.js` - app logic and login
- `manifest.webmanifest` - PWA metadata
- `app-icon.svg` - app icon
- `sw.js` - offline app cache
