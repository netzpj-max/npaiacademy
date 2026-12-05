# NPAi Academy

Public course introduction and registration landing page, served from the root of main by GitHub Pages.

## Course catalog

The static catalog snapshot in courses.json and the cards in index.html match the Academy catalog as of December 5, 2026. Five courses are open: 2D CAD, BIM 4D / Web Viewer, Free Web Hosting, Effective Prompts and AI Interior Modeling with SketchUp. Thirteen courses are Coming Soon.

## Price and promotion deadline

offer.json defines the price of 1,490 THB until December 6, 2026, at 00:00 Asia/Bangkok. The regular price of 1,990 THB takes effect at that timestamp. offer.js calculates price and remaining time against that shared deadline.

academy-page.js updates the price labels, payment QR and Messenger draft. At the deadline, an open checkout retains contact details and clears the selected slip and prepared message. The regular-price checkout includes a Messenger link for slips paid during the promotion.

Checkout loads assets/promptpay-1490.jpg during the promotion and the instructor-supplied assets/promptpay-1990.jpg at the regular price. The 1,490-THB QR encodes the same recipient as the original QR.

## Registration and privacy

The form collects name, email, phone and a local slip preview, prepares a message for copying, and offers a link to https://m.me/netz. The learner must paste the message, attach the original slip and send it themselves. This page does not upload a slip, automatically send messages, verify bank payments, grant credits or enroll a learner.

Form data is cleared when the dialog closes.

## Files

- index.html: static page and public catalog cards; original visual assets referenced from assets/.
- academy-updates.css: catalog and countdown styles.
- academy-page.js: countdown and registration interactions.
- offer.js: pure campaign validation and time/price calculations.
- offer.json: fixed promotion deadline, promo price and regular price.
- courses.json: public catalog snapshot.

No Supabase authentication, payment webhook, provider secret or protected course content is deployed here. Real lesson access remains at https://app.npairender.com/academy/.
## Hero slideshow

The Hero uses the two instructor-supplied CAD and BIM screenshots. Optimized preview images load in the slideshow; the full-image dialog loads separate lossless WebP assets that retain the original dimensions and decoded pixel data. Images use contain sizing, with a full-image dialog for detail. hero-slideshow.js provides previous/next, direct selectors, keyboard arrows, pause/play, and a 7-second rotation. Automatic rotation is paused for reduced-motion preferences, hidden tabs, interactions and the expanded image. The first image remains visible without JavaScript.
