# NPAi Academy

Public course introduction and registration landing page, served from the root of main by GitHub Pages.

## Course catalog

The page includes the current public Academy catalog: CAD and BIM 4D / Web Viewer are open; Free Web Hosting and 13 other courses are Coming Soon. The static metadata snapshot is in courses.json. Coming Soon cards do not have lesson links or invented release dates. Protected lesson content is not included here.

## Price and recurring countdown

The price is fixed at 990 THB at all times. offer.json defines the price and a shared 24-hour cycle anchored at midnight in Asia/Bangkok. offer.js computes each cycle from that fixed anchor; it automatically starts the next cycle after 24 hours, including after multiple unattended days. Reloading does not restart an individual visitor's timer.

The page explicitly labels the timer as a recurring cycle and states that the price remains 990 THB after a reset. It does not advertise a price increase or an expiring discount. academy-page.js synchronizes all price labels, the mobile bar, checkout and the locally prepared Messenger message. A cycle change preserves the learner's draft because the amount does not change.

Checkout displays only the original instructor-supplied assets/promptpay-990.jpg and its matching download link. The QR image, logo and portrait bytes are unchanged. The previously supplied 1,990-THB image is retained as an unreferenced historical asset and is not offered for this checkout.

## Registration and privacy

The form collects name, email, phone and a local slip preview, prepares a message for copying, and offers a link to https://m.me/netz. The learner must paste the message, attach the original slip and send it themselves. This page does not upload a slip, automatically send messages, verify bank payments, grant credits or enroll a learner.

Form data is not persisted in browser storage and is cleared on closing the dialog. The supplied logo, portrait, original QR image and QR download bytes are preserved. No example learner data is embedded in production.

## Files

- index.html: static page and public catalog cards; original visual assets referenced from assets/.
- academy-updates.css: catalog and countdown styles.
- academy-page.js: countdown and registration interactions.
- offer.js: pure campaign validation and time/price calculations.
- offer.json: shared daily-cycle anchor, 24-hour duration and fixed 990-THB price.
- courses.json: public catalog snapshot.

No Supabase authentication, payment webhook, provider secret or protected course content is deployed here. Real lesson access remains at https://app.npairender.com/academy/.
## Hero slideshow

The Hero uses the two instructor-supplied CAD and BIM screenshots. Optimized preview images load in the slideshow; the full-image dialog loads separate lossless WebP assets that retain the original dimensions and decoded pixel data. Images use contain sizing, with a full-image dialog for detail. hero-slideshow.js provides previous/next, direct selectors, keyboard arrows, pause/play, and a 7-second rotation. Automatic rotation is paused for reduced-motion preferences, hidden tabs, interactions and the expanded image. The first image remains visible without JavaScript. Offer pricing/deadline and registration modules are unchanged.
