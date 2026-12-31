# A Little New Year Note — from Chetan

A mobile-first New Year greeting page for GitHub Pages. Tap the envelope to open the letter and start the original browser-generated melody. Tap the envelope again to close the letter and stop the music. The music button can also pause/resume music independently.

## Publish/update your existing GitHub Pages site

1. Extract this ZIP.
2. Upload the **contents** of `new-year-greeting` into the root of your existing `new-year` repository, replacing the previous files when asked. Keep `assets/` beside `index.html`.
3. Commit the changes to the branch/folder used by GitHub Pages.
4. Your site is configured for `https://chetanw11.github.io/new-year/`.

## WhatsApp preview

The Open Graph and Twitter card metadata point to the dedicated 1200×630 image at `https://chetanw11.github.io/new-year/assets/og-image.png`. WhatsApp can cache old previews; add `?v=2` to the shared link if it continues to show an old preview.

## Personalised links

Append `?to=Ananya` (or another name) to the site URL. Example: `https://chetanw11.github.io/new-year/?to=Ananya`.

## Music and mobile autoplay

Mobile browsers generally block audio until a visitor interacts with the page. The envelope-opening tap is the required user gesture, so the melody starts from that tap. Closing the envelope stops it. No external audio file or copyrighted recording is used.


### Mobile music
The page uses `assets/love-melody.wav` with an HTML audio element.
Mobile browsers require a user tap before sound can play; opening the envelope
provides that tap. Music starts on open, stops on close, and the music button
can pause/resume it. Upload the complete `assets` folder.


### Latest fix
Removed the extra decorative headings and helper text requested. Fixed a duplicate
JavaScript variable declaration that caused a syntax error and stopped the envelope
open/close interaction from running.


### Couple photo update
Added a private couple photograph inside the opened letter in a blush Polaroid-style frame, with a personal caption and a short P.S. The WhatsApp/Open Graph preview image remains the existing envelope artwork and does not use the couple photo.
