# Kutitap Collective – PHP website

> *Sa Kutitap, ikaw ang bida.* Talent development for live streamers and creators.

The Kutitap Collective site built with **PHP 8, HTML, CSS and plain JavaScript**:
no frameworks, no libraries and no build step. It is a conversion of the
React/Vite/Tailwind version in `C:\xampp\kutitap` and keeps its design, layout,
responsiveness and features.

## Run it

1. Start **Apache** in the XAMPP Control Panel.
2. Open <http://localhost/kutitap/>.

PHP 8.1 or newer is required (XAMPP ships PHP 8.2).

## Structure

```
kutitap/
├─ index.php  about.php  services.php  programmes.php  programme.php
├─ updates.php  contact.php  privacy.php  404.php
├─ newsletter.php            # handles the newsletter form (no page of its own)
├─ .htaccess                 # 404 page, no folder listings, hides .git and other dot-files
├─ includes/                 # blocked from the web (includes/.htaccess)
│  ├─ config.php             # settings: email, mail on/off, timezone; loads everything
│  ├─ header.php             # shared <head>, header, navigation, mobile menu
│  ├─ footer.php             # shared footer + script tag
│  ├─ functions.php          # helpers: e(), button(), eyebrow(), placeholder() …
│  ├─ forms.php              # validation, CSRF, rate limit, CSV storage, email
│  ├─ icons.php              # inline SVG icons (Lucide shapes, ISC licence)
│  ├─ data/                  # ← ALL CONTENT LIVES HERE
│  │  ├─ site.php            # org info, contact, registrations, navigation
│  │  ├─ services.php        # six services
│  │  ├─ programmes.php      # six programmes
│  │  └─ updates.php         # events + announcements
│  └─ partials/              # reusable sections (hero, CTA band, newsletter …)
├─ assets/
│  ├─ css/styles.css         # the whole design (tokens at the top)
│  ├─ js/main.js             # menu, reveals, tabs, filters, form validation
│  └─ favicon.svg
└─ storage/                  # saved form submissions (blocked from the web)
```

Every page follows the same pattern:

```php
<?php
require __DIR__ . '/includes/config.php';
$pageTitle   = 'About us';
$currentPage = 'about';
require __DIR__ . '/includes/header.php';
?>
… page content …
<?php require __DIR__ . '/includes/footer.php'; ?>
```

## Forms

**Contact form** (`contact.php`)
- Works without JavaScript. PHP checks everything on the server; JavaScript adds
  instant feedback with the same rules and messages.
- Protected by a CSRF token, a hidden honeypot field, a 30-second limit between
  sends and escaping of all output.
- Saves every message to `storage/contact-messages.csv`. Open it in Excel.
- **To email messages as well:** set `MAIL_ENABLED` to `true` in
  `includes/config.php`, then configure mail in XAMPP
  (`C:\xampp\sendmail\sendmail.ini` with an SMTP account, and `sendmail_path`
  in `C:\xampp\php\php.ini`). On a web host, `mail()` usually works as is.
- Links can pre-fill the form: `contact.php?topic=partnership`,
  `contact.php?topic=programme&programme=alliance-de-gtk`.

**Newsletter** (home and Events & Updates) saves sign-ups to
`storage/newsletter-signups.csv`.

The CSV files contain personal data: they are excluded in `.gitignore` and
blocked by `storage/.htaccess`.

## Updating content

Edit the files in `includes/data/`:

- **Social media:** add `['label' => 'Facebook', 'href' => 'https://…']` to `socials` in `site.php`.
- **Events:** add an entry to `events()` in `updates.php` (format in the file). Past dates hide automatically.
- **Programme descriptions:** fill in `description` / `focus` in `programmes.php`.
- **Images:** replace a `placeholder(…)` call with
  `<img src="assets/images/…" alt="…" loading="lazy">`.

## If the folder is moved

Links are relative, so the site works in any folder. Only the `ErrorDocument`
line in `.htaccess` names the folder (`/kutitap/404.php`): update it after
a move, or to `/404.php` when the site sits at the domain root.
