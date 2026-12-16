# AC Service Website — Starter Project

This is a responsive, single-page HTML/CSS/JavaScript website starter using the Navy Blue + Orange brand palette.

## 1. Run locally

1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Replace all square-bracket placeholders such as `[BUSINESS NAME]`, `[BUSINESS_PHONE]`, `[SERVICE_AREA]`, `[BUSINESS_EMAIL]`, `[BUSINESS_ADDRESS]`, `[BUSINESS_HOURS]`, `[WHATSAPP_NUMBER]`, `[GOOGLE_MAPS_URL]`, `[GOOGLE_REVIEWS_URL]`, `[FACEBOOK_URL]` and `[INSTAGRAM_URL]`.
4. Replace placeholder photos and videos with your own genuine business media.

**Important:** The forms are intentionally in preview mode. They validate fields but do not send or save enquiries. The page does not pretend that a form submission succeeded.

## 2. Folder structure

```text
ac-service-website/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── images/
    │   ├── hero/
    │   ├── about/
    │   ├── services/
    │   ├── brands/
    │   ├── projects/
    │   ├── testimonials/
    │   └── icons/
    └── videos/
        ├── video-1.mp4
        └── video-2.mp4
```

## 3. Replace images and videos

- Hero: replace the `.hero-bg` image in `assets/css/style.css` and the `.hero-image` source in `index.html`.
- About: replace `.about-visual img`.
- Gallery: replace the image `src` and matching `data-full` attributes on `.gallery-item`.
- Video 1: `assets/videos/video-1.mp4`.
- Video 2: `assets/videos/video-2.mp4`.

Keep the videos encoded as MP4/H.264 where possible. The video container uses `aspect-ratio: 9/16` and `object-fit: contain`, so portrait videos are not cropped.

The sample remote photos are visual placeholders. Download properly licensed images or use your own images before production. Brand text labels are placeholders, not official logos. Show only brands the business actually services.

## 4. WordPress setup (single public-facing page)

The supplied project is a frontend starter, not a finished installable WordPress theme. A straightforward WordPress setup is:

1. Install WordPress and create one public page named **Home**.
2. Set **Settings → Reading → Your homepage displays → A static page → Home**.
3. Install a page builder such as Elementor (optional) or use a Custom HTML block.
4. Add the page sections in one continuous page. For a developer-assisted setup, enqueue `assets/css/style.css` and `assets/js/main.js` in a child theme and place the page markup in the homepage template. Keep all section IDs unchanged (`home`, `about`, `services`, `brands`, `buy-sell`, `work`, `reviews`, `faq`, `contact`).
5. Do not create separate public pages for each section. Navbar items should remain same-page anchors.

For an exact visual match, the supplied `index.html` can be used as the source markup when moving the layout into your WordPress homepage template. The static project itself can also be hosted as a normal website without WordPress.

## 5. Connect forms properly in WordPress

Recommended simple setup:

1. Install **Contact Form 7**.
2. Install **Flamingo** to store Contact Form 7 submissions in the WordPress dashboard. Contact Form 7 alone does not provide a searchable submissions inbox.
3. Configure **WP Mail SMTP** with a verified sender account/domain and test email delivery.
4. Create two Contact Form 7 forms: **Main AC Enquiry** and **Old AC Buy/Sell Enquiry**.
5. Include the appropriate fields in each form, and make the enquiry category a required select field. Use distinct values such as `AC Repair`, `AC Installation`, `AC Servicing`, `Old AC Sell`, and `Old AC Buy`.
6. Paste each form's shortcode into the matching location in your WordPress homepage. Replace the corresponding static `<form>` element; do not leave the preview form active beside it.
7. In Flamingo, verify that submissions are stored and categories can be searched/filtered. If you need a dedicated category filter, export, status tracking, or a custom enquiry dashboard, use a form plugin/add-on that explicitly supports those features or have a developer build a small custom integration.
8. Submit test enquiries and verify both dashboard storage and email delivery before launch.

Example Contact Form 7 field set for the main enquiry form (adapt field names and styling to your plugin):

```text
[text* your-name placeholder "Full name"]
[tel* your-phone placeholder "Mobile number"]
[email your-email placeholder "Email address"]
[select* enquiry-category "AC Repair" "AC Installation / Uninstallation" "AC Servicing" "AC Gas Refilling" "Old AC Sell" "Old AC Buy" "Other"]
[text ac-brand placeholder "AC brand"]
[select ac-type "Split" "Window" "Commercial" "Central" "Other"]
[text* customer-location placeholder "Area / city"]
[date preferred-date]
[textarea* your-message placeholder "Describe your requirement"]
[submit "Send enquiry"]
```

Example old AC form fields:

```text
[text* your-name placeholder "Customer name"]
[tel* your-phone placeholder "Mobile number"]
[select* enquiry-type "Sell Old AC" "Buy Old AC"]
[text ac-brand placeholder "AC brand"]
[select ac-type "Split" "Window" "Other"]
[text ac-capacity placeholder "Capacity"]
[select ac-condition "Working" "Needs repair" "Not sure"]
[text customer-location placeholder "Area / city"]
[textarea your-message placeholder "Additional details"]
[submit "Send enquiry"]
```

Set the email notification recipient to the real business email in Contact Form 7. Add a clear privacy notice and spam protection (Akismet or reCAPTCHA/Turnstile integration supported by your form plugin).

## 6. Admin-editable content

For non-technical editing:
- Logo, business name, phone, email, address and hours: use the WordPress Site Identity / theme settings or your page builder's global settings.
- Text, images, services, gallery, FAQ and videos: keep them as editable page-builder sections or Gutenberg blocks on the single Home page.
- Reviews: add only real reviews and ratings with permission.
- For structured repeatable items (services, gallery items, testimonials), use Advanced Custom Fields (ACF) with a suitable custom post type / repeater-capable setup, or a page builder's dynamic content feature. Check plugin licensing before relying on repeater fields.
- Keep the public navigation links pointed to section anchors; editing the content does not require creating extra public pages.

## 7. Before publishing checklist

- Replace every `[PLACEHOLDER]`.
- Remove brands that are not serviced.
- Replace placeholder testimonials with real, permissioned reviews or remove the review cards.
- Add verified service areas, business hours and map location.
- Connect both forms to WordPress storage and email notifications.
- Test mobile menu, anchors, gallery lightbox, video controls, form validation, phone and WhatsApp links.
- Test keyboard navigation and reduced-motion preferences.
- Add a real privacy policy and consent notice suitable for your business.
- Add LocalBusiness structured data only after real business name, address, telephone and service area are known. Do not publish placeholder business data as schema.

## 8. Notes

- External Google Fonts, Font Awesome CDN and sample Unsplash photos require an internet connection.
- The starter does not include real booking availability, automated price quotes, customer accounts, or a custom CRM.
- No fake customer ratings, years of experience, guarantees, service statistics or stock availability are included.
