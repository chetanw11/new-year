# A Little New Year Note — from Chetan

A mobile-first New Year greeting page for GitHub Pages. It opens a small animated envelope, reveals a personal note, and has an optional original chime melody generated in the browser (no music file or third-party music service required).

## Publish to your existing GitHub Pages repo

1. Download and unzip this project.
2. Upload **the contents** of this folder to the folder GitHub Pages currently publishes from (commonly the repository root or `/docs`). Keep the `assets` folder alongside `index.html`.
3. In `index.html`, replace every occurrence of:
   - `https://YOUR-USERNAME.github.io/YOUR-REPO/`
   with your exact GitHub Pages base URL, including the trailing slash.
4. Commit and push. Your existing Pages deployment should publish the update.

For a user/org site, the URL may look like `https://your-username.github.io/`. For a project site, it often looks like `https://your-username.github.io/your-repo/`.

## WhatsApp link preview

The page includes Open Graph and Twitter card metadata in the original HTML, plus a dedicated 1200×630 preview image at `assets/og-image.png`. The image URL in the metadata must be the **full public HTTPS URL** after deployment; that is why you must replace the placeholder above.

WhatsApp may cache previews. After publishing, open the page once in a browser and then send the exact Pages URL. If WhatsApp keeps showing an old preview, try sharing the URL with a harmless query suffix such as `?v=2` (or increment the number for another refresh). Preview refresh behavior is controlled by WhatsApp, so a cache refresh is not guaranteed.

## Personalise the greeting

Edit the message in `index.html` inside `<section class="letter-note">`. The sender name is currently **Chetan** and the greeting is written for **2027**.

## Personal greeting links

You can make the salutation address a friend by adding a `to` query parameter to the same page URL. For example: `https://your-username.github.io/your-repo/?to=Ananya`. For a name with spaces, use `%20`, such as `?to=Ananya%20Sharma`. The name is inserted as text, not HTML. The WhatsApp preview image and preview wording stay the same for everyone.

## Music

The music is a short original, bell-like melody synthesized with the Web Audio API after the visitor taps **Play music**. It does not autoplay (mobile browsers generally require a user gesture), and it does not rely on copyrighted recordings or external audio files.
