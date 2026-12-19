# Reference Website Analysis

Source: https://nauhin.com/adat-bali-basic-template/

Scope: lightweight visual and interaction reconnaissance from the live page. No source code or proprietary assets were copied or downloaded.

## 1. Page Structure

The page is a long, single-column invitation experience with these sections in page order:

- Full-screen opening/cover overlay with the couple name and invitation button.
- Hero/wedding introduction with the couple names and event date.
- Live countdown labeled "Hitung Mundur Acara".
- Balinese welcome text and a short invitation paragraph.
- Couple profiles for the groom and bride, including parent and location text.
- Scriptural-style quote and attribution.
- Event information: date, time, location, and Google Maps link.
- Wedding-gift/account section.
- "Moment Bahagia" image gallery.
- Guest wishes/comments form and comment list with pagination.
- Closing thank-you section.
- Website credit/footer with Instagram, WhatsApp, and Facebook links.

## 2. Layout and Visual Hierarchy

- The primary visual language is a full-bleed temple/wedding photograph, with dark overlays for readable white text.
- Names and the opening statement use the strongest hierarchy: a large script-style name treatment sits above smaller descriptive text.
- Secondary information is organized into centered blocks and simple cards. The countdown uses four equal numerical units.
- Balinese script and ornamental details provide a cultural identity and separate major sections from the background photography.
- The long page alternates between photographic atmosphere and quieter text-focused content.
- On desktop at 1440 x 900, the hero remains a centered, full-viewport composition with the couple and countdown clearly visible.
- On mobile at 390 x 844, content collapses to a narrower centered layout. The measured page width was 375 px, with no evidence of horizontal overflow.

## 3. Main UI Components

- Invitation cover modal/overlay.
- Primary outlined CTA: "Buka Undangan".
- Text and script-style headings.
- Four-part live countdown.
- External calendar link: "Simpan Tanggal".
- Two side-by-side/collapsing couple-profile blocks.
- Event details card.
- Google Maps CTA.
- Wedding-gift account card with copy button.
- Image gallery of eight wedding photographs.
- Name and message text inputs.
- Comment submit button and pagination.
- Floating music/media control.
- Social footer links.

## 4. Interactive Features

Observed or accessible interactions:

- "Buka Undangan" removes the opening overlay and reveals the invitation content.
- The countdown visibly updates its minute and second values.
- "Simpan Tanggal" points to a Google Calendar event template.
- Gallery items are links to their full-size image URLs.
- "Salin Rekening" is present as a copy-account control.
- "Kirim" submits the wishes form.
- Comments provide pagination and reply links.
- The event section provides a Google Maps action.
- Hero content appears in a carousel/grouping with 1/2 and 2/2 indicators.
- Instagram, WhatsApp, and Facebook links are present in the footer.
- The floating media control is visually interactive, though the embedded YouTube media reported playback/embedding warnings in the test environment.

Copy, form submission, and external navigation were not completed to avoid unintended side effects.

## 5. Mobile and Desktop Behavior

- Desktop: 1440 x 900 is treated as a wide, full-viewport presentation. The hero stays centered and the invitation content is spacious.
- Mobile: 390 x 844 is a vertically oriented layout with the hero, couple profiles, event details, gift panel, gallery, and comments available through normal page scrolling.
- The mobile page remained within the viewport width; its rendered body width was 375 px.
- Mobile and desktop share the same section order and UI components, with single-column stacking replacing the wider desktop arrangement.
- Observed page lengths: approximately 9872 px at 1440 px width and 7976 px at 390 px width.
- The opening overlay adapts to both viewports and keeps the CTA and invitation copy near the visual center.

## Evidence and Limitations

- Findings were observed from the live DOM/accessibility snapshot and screenshots at desktop and mobile viewport sizes.
- Countdown values change while the page is open and are time-dependent.
- Some embedded-media console warnings and blocked YouTube requests occurred during observation; this may affect only playback, not the static invitation layout.

# Interactive Elements — Follow-up Reconnaissance

## Opening Invitation

### Observed behavior
- On initial load, a full-screen cover/overlay is visible and presents the couple name, guest label, "Buka Undangan", and the name-warning note.
- Clicking "Buka Undangan" removes the cover interaction; the opening button is no longer present afterward.
- The page then exposes the main invitation and begins countdown/media behavior.

### Required implementation logic
- Maintain an initial `isInvitationOpen`/cover state.
- Hide or animate the overlay on a user-initiated button click.
- Restore page scrolling and reveal the main document.
- Optionally trigger browser-approved media playback only after this user gesture.
- Do not present opening state as permanently accessible if the cover must be dismissed by one primary action.

## Countdown Timer

### Observed behavior
- The hero contains four live units: Hari, Jam, Menit, and Detik.
- The timer changed from 285 / 23 / 45 / 22 to 285 / 23 / 45 / 20 over a 2.2-second observation interval.
- It continues to update while the invitation remains open.

### Required implementation logic
- Use the configured event timestamp, not decrement static unit values.
- Calculate `remaining = eventTime - currentTime` every second or through a one-second interval.
- Derive days, hours, minutes, and seconds and pad values to two digits where needed.
- Stop at all zeros after the event time and show a completed state rather than negative values.
- Handle timezone/date parsing consistently.

## Background Music

### Observed behavior
- A fixed bottom-right music widget is present after opening.
- The implementation uses a hidden YouTube iframe as the audio source, with autoplay, loop, controls disabled, and a configured start point.
- The widget exposes separate play and pause SVG states.
- In the test environment, YouTube embedding requests emitted cross-origin/postMessage and unavailable-video warnings.
- A direct widget click did not produce a measurable icon-state change in the observed DOM; due to cross-origin iframe restrictions, the host page could not verify whether playback was actually running.

### Required implementation logic
- Start playback only after the opening interaction or an explicit play gesture, respecting browser autoplay policies.
- Implement a play/pause state owned by the invitation UI.
- For a YouTube/iframe implementation, synchronize the host button with the player API and call play/pause through the iframe API.
- If a local audio file is used, a simple HTMLAudioElement play/pause flow is more deterministic.
- Provide reduced-motion or manual playback fallbacks and handle blocked/failed media with a visible, usable control.

## Image Gallery

### Observed behavior
- The "Moment Bahagia" section exposes eight gallery image links.
- Clicking the first image opens a lightbox-style viewer on top of the page.
- The viewer displays "1 / 8", zoom and fullscreen controls, and Previous/Next slide controls.
- The page remains the same URL while the lightbox is open.
- A Close control is present for dismissing the viewer.

### Required implementation logic
- Store an ordered gallery of image sources and alt text.
- Open a modal/lightbox with keyboard focus management and a backdrop.
- Track `activeIndex` and implement next/previous wrapping or bounded navigation.
- Render counter text from the active index and total count.
- Support close controls and Escape-key dismissal.
- Prevent background scrolling while the modal is open.
- Use responsive image sizing and preserve accessibility for controls and images.

## RSVP / Wishes Form

### Observed behavior
- The wishes section shows a name input ("Nama"), a message textarea ("Ucapan"), and a submit control ("Kirim").
- Both fields accept text; test values were entered without submitting.
- The section also loads existing comments, reply links, and pagination controls.

### Required implementation logic
- Validate required name and message fields before submission.
- Prevent duplicate or empty submissions and surface success/error feedback.
- Submit to the comment/RSVP endpoint and append or refresh the comment list after success.
- Sanitize rendered names/messages and implement server-side validation.
- Preserve pagination and reply behavior.
- Disable duplicate submits while a request is in progress.

## Copy Bank Account

### Observed behavior
- The gift section shows account text "123xxxxx", account name "Lorem Ipsum", and a "Salin Rekening" control.
- The control has a clipboard payload attribute containing `weddingpress`, not the visible account number `123xxxxx`.
- The click did not change the visible button text in the test.

### Required implementation logic
- Copy the real configured account number, or a complete account string, only when the control is activated.
- Use the secure Clipboard API with a fallback for unsupported contexts.
- Show explicit success feedback and handle clipboard or permission failures.
- Avoid coupling copy data to template/plugin placeholder values.

## Google Maps

### Observed behavior
- The event section includes a "Google Maps" link and text instructing the visitor to open the event location.
- In the reference template, the link `href` is currently `#` and has no external target.
- Therefore, clicking it did not navigate to a real configured map location during observation.

### Required implementation logic
- Use a valid Google Maps URL derived from a configured address or latitude/longitude.
- Open the location in a new tab only if that behavior is intended.
- Use `noopener` for a new-tab external link.
- Provide a readable fallback address if geocoding or Maps loading fails.
