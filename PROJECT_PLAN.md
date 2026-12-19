# Original Balinese Digital Wedding Invitation — Project Plan

## Purpose

Create a reusable, mobile-first digital wedding invitation platform with an original Balinese visual identity. The implementation should adapt the observed reference experience without copying its proprietary assets, layout construction, or exact visual treatment.

This is a planning document only. No application code is included.

## Recommended Stack

- Next.js App Router
- TypeScript
- Tailwind CSS or a small, documented CSS design system
- React component state for client interactions
- Local JSON/TypeScript configuration for static templates
- Optional API route or database for wishes and RSVP data
- Static-asset storage for original images and audio

The stack can be replaced if the existing project later establishes another framework; the component and data boundaries should remain framework-neutral.

## Product Principles

- Build reusable components around data, not one-off page markup.
- Use one invitation configuration and a template-variant token set.
- Preserve cultural context through original Balinese motifs, typography, colors, and spacing.
- Do not use or reproduce the reference site's proprietary photographs, logo, branding, or exact composition.
- Default to accessible semantic HTML and keyboard-visible controls.
- Keep external providers optional, especially YouTube, Maps, and comment services.
- Optimize every section for a 375–390 px mobile viewport before adding desktop enhancement.

## Folder Structure

```text
/
├── PROJECT_PLAN.md
├── REFERENCE_ANALYSIS.md
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── invite/
│   │   └── [slug]/
│   │       └── page.tsx
│   └── api/
│       └── wishes/
│           └── route.ts
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Icon.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── SectionHeading.tsx
│   │   ├── invitation/
│   │   │   ├── InvitationCover.tsx
│   │   │   ├── InvitationHero.tsx
│   │   │   ├── Countdown.tsx
│   │   │   ├── WelcomeSection.tsx
│   │   │   ├── CoupleProfiles.tsx
│   │   │   ├── QuoteSection.tsx
│   │   │   ├── EventDetails.tsx
│   │   │   ├── GiftSection.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── WishesSection.tsx
│   │   │   ├── ClosingSection.tsx
│   │   │   ├── FooterLinks.tsx
│   │   │   └── MusicPlayer.tsx
│   │   └── templates/
│   │       └── BalineseClassic/
│   │           ├── Template.tsx
│   │           ├── theme.ts
│   │           └── patterns/
│   ├── config/
│   │   ├── invitation.schema.ts
│   │   ├── templates.ts
│   │   └── defaults.ts
│   ├── data/
│   │   └── invitations/
│   │       └── example.ts
│   ├── hooks/
│   │   ├── useCountdown.ts
│   │   ├── useLightbox.ts
│   │   └── useMusicPlayer.ts
│   ├── lib/
│   │   ├── calendar.ts
│   │   ├── clipboard.ts
│   │   ├── maps.ts
│   │   ├── wishes.ts
│   │   └── validation.ts
│   └── types/
│       └── invitation.ts
├── public/
│   ├── images/
│   │   └── invitations/
│   ├── audio/
│   ├── icons/
│   └── patterns/
└── tests/
    ├── components/
    ├── integration/
    └── fixtures/
```

## Component Responsibilities

### InvitationCover

- Accept cover copy, guest name, background media, and callback from invitation data.
- Render a full-viewport welcome state.
- Own no data transformation.
- Emit one open action to the page/template controller.
- Lock page scrolling while visible and restore it on close.
- Support reduced motion and keyboard activation.

### InvitationHero

- Render the event label, couple name, and event date.
- Use template-owned presentation tokens and original imagery.
- Remain independent of countdown internals.

### Countdown

- Receive a valid event timestamp and optional labels.
- Calculate days, hours, minutes, and seconds at one-second intervals.
- Clamp all values to zero after the event.
- Expose a completed state and clean up timers on unmount.
- Not depend on template-specific markup.

### WelcomeSection

- Render blessing text and introductory content.
- Support optional Balinese-script text separately from the human-readable copy.
- Do not embed cultural phrases without reviewable source data.

### CoupleProfiles

- Render configurable groom/bride profiles.
- Display names, parent information, short biographies, location, and social links when supplied.
- Support one or two profiles and responsive stacking.
- Keep profile display independent of social-provider implementation.

### QuoteSection

- Render quote, attribution, and an optional accent style.
- Allow omission if content is not configured.

### EventDetails

- Render date, time, venue, address, and map action.
- Build a valid external map URL from coordinates or address data.
- Add external-link safety attributes when opening in a new tab.

### GiftSection

- Render gift instructions and multiple optional payment methods.
- Provide a copy action per account or payment value.
- Show success and failure feedback without replacing the underlying content.

### Gallery

- Render a responsive image grid or carousel.
- Own active-index state for the lightbox.
- Support next/previous, counter, Escape close, backdrop close, zoom/fullscreen if available, and focus restoration.
- Require alt text and optional photographer credit.

### WishesSection

- Render name and message fields, validation feedback, submit state, existing wishes, reply links, and pagination.
- Separate form fields from network/API operations.
- Never render user-provided text as HTML.
- Keep an optional local/in-memory fallback only for development.

### MusicPlayer

- Render a fixed, compact control after invitation opening.
- Use an abstraction for HTML5 audio or an iframe/YouTube provider.
- Start only from an allowed user gesture unless browser policy permits otherwise.
- Synchronize actual provider state with the visible play/pause control.
- Hide or provide a fallback when audio is unavailable.

### ClosingSection and FooterLinks

- Render closing copy and configurable social/brand links.
- Keep footer branding separate from the main template design.

### Template component

- Compose all section components in the selected order.
- Apply a template theme and background assets.
- Use the same dynamic data contract for every future template.
- Do not place invitation-specific copy in shared components.

## Dynamic Invitation Data Schema

```ts
type InvitationData = {
  slug: string;
  templateId: "balinese-classic";
  locale: "id-ID";
  status: "draft" | "published";

  cover: {
    eyebrow?: string;
    guestLabel?: string;
    guestName?: string;
    buttonLabel: string;
    background?: MediaAsset;
  };

  couple: {
    groom: Profile;
    bride: Profile;
    weddingTitle?: string;
  };

  event: {
    label: string;
    date: string;
    timezone: string;
    startTime: string;
    endTime?: string;
    venue: string;
    address: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };

  countdown: {
    enabled: boolean;
    target: string;
  };

  welcome: {
    blessing?: string;
    title?: string;
    message: string;
  };

  quote?: {
    text: string;
    attribution?: string;
  };

  gift?: {
    message: string;
    methods: PaymentMethod[];
  };

  gallery: {
    enabled: boolean;
    title: string;
    images: MediaAsset[];
  };

  wishes: {
    enabled: boolean;
    title: string;
    prompt: string;
  };

  music?: {
    provider: "local" | "youtube";
    source: string;
    autoplayAfterOpen: boolean;
    loop: boolean;
    startSeconds?: number;
  };

  closing: {
    message: string;
    blessing?: string;
  };

  footer?: {
    label?: string;
    links: ExternalLink[];
  };

  theme: ThemeOverrides;
};

type Profile = {
  fullName: string;
  shortName?: string;
  role: "groom" | "bride";
  parentMessage?: string;
  parents?: string[];
  address?: string;
  socialLinks?: ExternalLink[];
  portrait?: MediaAsset;
};

type MediaAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: string;
  focalPoint?: "center" | "top" | "bottom";
};

type PaymentMethod = {
  label: string;
  accountName: string;
  accountNumber: string;
  bankOrProvider?: string;
  copyValue?: string;
};

type ExternalLink = {
  label: string;
  href: string;
  icon?: string;
};

type ThemeOverrides = {
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    surface?: string;
    text?: string;
  };
  typography?: {
    display?: string;
    body?: string;
  };
  motifs?: string[];
  borderRadius?: "none" | "small" | "medium" | "large";
};
```

## Validation Rules

- `slug` must be unique and URL-safe.
- `templateId` must resolve to a registered template.
- `event.date`, `event.startTime`, and `countdown.target` must be valid ISO timestamps or date plus timezone data.
- `countdown.target` should default to the event start timestamp.
- Gallery entries require a source and non-empty alt text.
- External links must use an allowed `http` or `https` URL.
- Payment copy values must be explicit; never copy hidden placeholder text.
- Music source must be validated by provider.
- All text fields must have server-side length limits.

## State and Interaction Architecture

### Invitation state

The page template owns:

- Cover open/closed state.
- Main page visibility.
- Music play/pause state and provider readiness.
- Optional guest-name personalization.

### Shared hooks

- `useCountdown` owns interval lifecycle and event-time calculation.
- `useLightbox` owns active gallery index, open/close state, and keyboard behavior.
- `useMusicPlayer` owns provider state and exposes play/pause/failed actions.

### Wishes API

Use an API boundary for production wishes:

- Create wish.
- List approved wishes.
- Paginate wishes.
- Optional reply/create-reply operation.

The UI must not assume that a hosted comment plugin is available. The API contract should return success, pagination, validation errors, and a safe list of wish records.

## Mobile-First Responsive Design

### Base viewport

Design and test against 375 x 812 and 390 x 844 first.

### Layout rules

- One-column section flow by default.
- Maximum readable content width on larger screens.
- Avoid fixed viewport heights except for the opening cover and intentional full-screen media.
- Never rely on horizontal overflow for profiles or gallery columns.
- Use `100svh` or a fallback for mobile viewport behavior.
- Stack couple profiles and event details below 640 px.
- Use a 2-column event card and 3–4-column gallery only at larger breakpoints.
- Keep fixed music controls within safe-area boundaries.
- Preserve the same section order across breakpoints.

### Accessibility

- Semantic headings, landmarks, lists, and form labels.
- Visible focus rings and touch targets of at least 44 px.
- Dialog role, focus trap, Escape close, and focus restoration for the lightbox.
- `aria-live` countdown updates only at a restrained interval or on meaningful completion.
- Reduced-motion alternatives for opening, section, and gallery transitions.
- Keyboard-accessible copy, map, gallery, music, and form controls.
- High contrast between Balinese motif/photographic backgrounds and text.

### Performance

- Lazy-load gallery images and keep an original first-cover image separate.
- Use responsive image dimensions and modern formats where supported.
- Do not autoplay a third-party iframe before the user opens the invitation.
- Preload only the cover and immediately visible hero assets.
- Keep the countdown and lightbox interactions free of broad page rerenders.

## Original Visual Identity

Create a new identity based on:

- A restrained Balinese-inspired palette derived from temple stone, tropical foliage, gold, and deep indigo or charcoal.
- Geometric or botanical ornamental motifs created specifically for this project.
- Original typography pairing for readable body copy and a formal display title.
- Decorative borders and section dividers with consistent spacing.
- An original photo/art direction for cover and hero assets.
- Cultural accents used as supporting ornament, not repeated as decorative clutter.

Do not copy the reference's exact couple photo style, temple image, logo, font treatment, color proportions, or section composition.

## Template Extensibility

A future template should require only:

1. A template ID.
2. A theme file.
3. A template composition file.
4. Optional original assets.
5. Theme and section feature flags.
6. Fixture invitation data for previews.

Shared components must not know template IDs or import template-specific assets. Template components may compose shared components but must not mutate shared data contracts.

Register templates in `src/config/templates.ts`, for example:

```text
templateId -> TemplateComponent + theme + supportedFeatureKeys
```

## Implementation Stages

### Stage 1 — Foundation

- Create the Next.js/TypeScript workspace.
- Define the invitation and theme TypeScript contracts.
- Add global CSS tokens, reset rules, responsive breakpoints, and semantic primitives.
- Register one `balinese-classic` template.
- Create fixture data and a preview route.

### Stage 2 — Static Invitation Sections

- Implement cover, hero, welcome, profiles, quote, event details, gift, closing, and footer components.
- Keep all copy and assets sourced from invitation data.
- Add original visual assets and a fallback visual treatment.
- Add calendar URL generation and map URL generation.

### Stage 3 — Interactive Features

- Implement countdown lifecycle.
- Implement cover open state and scrolling behavior.
- Implement accessible lightbox and gallery navigation.
- Implement clipboard copy and success/error feedback.
- Implement local audio or provider abstraction for music.
- Add external-link safe handling.

### Stage 4 — Wishes and RSVP

- Define the wishes API contract.
- Add server-side validation and sanitization.
- Implement form state, submit retry/duplicate protection, and pagination.
- Add optional reply support.
- Add moderation or approval behavior if the deployed product requires it.

### Stage 5 — Responsive and Accessibility QA

- Test 375 x 812, 390 x 844, tablet, and desktop widths.
- Verify no horizontal overflow.
- Test keyboard focus, dialog behavior, form errors, external links, and copy controls.
- Test cover and music behavior in browsers with autoplay restrictions.
- Validate countdown around DST/timezone boundaries and event completion.

### Stage 6 — Performance and Production Hardening

- Optimize images and audio delivery.
- Add content validation and build-time fixture checks.
- Add error/loading states.
- Configure metadata and social sharing from invitation data.
- Add analytics only if explicitly approved.
- Document deployment and template creation.

### Stage 7 — Template System Verification

- Create a second minimal fixture with a different theme and content.
- Confirm that only template composition/theme/assets change.
- Confirm shared component data contracts remain stable.
- Add a checklist for adding future invitation templates.

## Acceptance Criteria

- A new invitation can be created by changing configuration data and assets, without editing shared section components.
- The initial page works without horizontal overflow on mobile.
- The cover, countdown, music, gallery, wishes, copy, calendar, and map behaviors are independently testable.
- The first template is visibly original and does not copy or embed proprietary reference assets.
- Future templates can reuse the entire component system.
- User wishes are validated, escaped, and not submitted twice.
- Interactive controls have visible keyboard focus and accessible labels.
- External media failure does not prevent the invitation content from remaining usable.
