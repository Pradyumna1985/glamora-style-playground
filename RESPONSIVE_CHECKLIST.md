# Responsive check

For a repeatable manual pass, run `npm run build` and serve it with `npm run preview`. The Stage 5 check used the production preview at each width below, with the page at the top. After future UI changes, repeat the check after scrolling through the lower sections too.

| Viewport width | Layout to confirm | Result |
| ---: | --- | --- |
| 360 px | Phone layout, bottom navigation, no horizontal page overflow | Pass |
| 390 px | Phone layout, readable cards and controls | Pass |
| 768 px | Tablet top bar, stacked hero, no horizontal page overflow | Pass |
| 1024 px | Desktop header transition, no horizontal page overflow | Pass |
| 1280 px | Full desktop navigation and centered content width | Pass |
| 1536 px | Full desktop layout remains centered with comfortable gutters | Pass |

All six checks used the production preview in a browser. The document width stayed within the viewport at every size; the mobile bottom navigation appeared at 360/390 px, the tablet header at 768 px, and desktop navigation at 1024 px and above. The phone and desktop layouts were visually inspected at 390 px and 1536 px.

Search, navigation anchors, dialogs, filters, and save controls are also worth spot-checking after future UI changes. The service worker caches the static app shell and same-origin files; retailer and inspiration photography comes from remote sources and needs a connection.
