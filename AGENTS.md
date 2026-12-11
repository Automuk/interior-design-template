Luxury Interior Design Studio Website
1. Mission
Build a premium, Awwwards-calibre website for a luxury residential interior design studio.

Creative direction: Quiet Luxury meets Architectural Editorial.

The website must feel like an independent architecture and design publication—not a conventional interior decorator business website. Let architecture, photography, typography, whitespace and restrained motion communicate quality.

Core principle: Make visitors feel the spaces before they enquire.

Use the placeholder studio identity ATELIER / FORM until real brand assets and copy are provided. Keep the studio name, contact details, locations and project content easy to replace from a central content/configuration layer.

Do not invent real client names, testimonials, awards, project credentials or contact details. Use clearly identified sample content where actual content is unavailable.
2. Expected result
Deliver a complete, polished, responsive website—not just a static mockup.

Priorities, in order:
1. Exceptional art direction and visual hierarchy.
2. High-quality, image-led storytelling.
3. Cohesive typography, spacing and layout.
4. Purposeful, refined interactions and animation.
5. Excellent mobile and tablet experience.
6. Accessibility, performance, SEO and maintainable code.
Avoid generic SaaS layouts, generic agency templates, excessive cards, gradients, glassmorphism, pill-shaped UI, decorative icons and unnecessary UI chrome.
3. Technology
Use the existing project stack and conventions where possible. Do not replace working infrastructure without a clear reason.

Preferred stack when starting from scratch:
- Next.js with App Router
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger for scroll-led and complex animation
- Framer Motion for small interface transitions where useful
- Lenis only if it can be integrated without harming native scrolling, accessibility or performance
- Lucide icons, used sparingly
- Next.js Image for responsive image delivery
Use semantic HTML and reusable React components. Avoid adding dependencies for effects that can be implemented simply with CSS.
4. Art direction
Overall mood
- Minimal, sophisticated, warm, architectural and editorial.
- Natural materials, tactile surfaces, considered proportions.
- Calm confidence rather than conspicuous luxury.
- Generous negative space and deliberate asymmetry.
- Photography should dominate the experience.
Colour palette
Define these as design tokens:
Token	Value	Use
--background	#F3F0E9	Main warm ivory background
--foreground	#24231F	Primary text
--muted	#A18F7B	Secondary text and accents
--surface	#E8E3D9	Subtle alternate surfaces
--limestone	#D7CFC1	Supporting neutral
--walnut	#51483E	Deep warm accent


Do not use every colour in every section. Keep the interface predominantly ivory and charcoal.
Typography
- Display/headlines: Cormorant Garamond (or a close editorial serif).
- Body/UI: Manrope (or a similarly clean sans-serif).
- Use a clear type scale with responsive clamp() sizing.
- Headlines should be expressive, not oversized everywhere.
- Metadata can use uppercase lettering and subtle tracking.
- Keep body copy readable and line lengths controlled.
Photography direction
Use authentic-looking, high-end residential architecture imagery:
- Warm natural daylight and dramatic but believable shadows.
- Travertine, limestone, oak, walnut, plaster, linen, brass and tactile finishes.
- Sculptural furniture and carefully composed interiors.
- Wide architectural compositions balanced with detail photography.
- Neutral, sophisticated colour grading.
- Avoid obvious stock-photo clichés, over-staging and artificial-looking renders.
Use available, licensed or supplied imagery. Do not hotlink random images from unverified sources. If imagery is unavailable, use a reliable image source already configured in the project or clearly marked local placeholders. Keep image assets easy to replace.
5. Site map
Implement these routes:
- / — Homepage
- /projects — All selected projects
- /projects/[slug] — Individual project story
- /studio — Studio philosophy and approach
- /services — Services and process
- /contact — Project enquiry
If time or project scope requires prioritisation, complete the homepage and project detail template first, then build the remaining routes consistently.
6. Global shell
Header
- Studio wordmark ATELIER / FORM aligned left.
- Navigation: Projects, Studio, Services, Contact.
- Minimal typography and generous horizontal spacing.
- Transparent or visually integrated over the hero at the top.
- On scroll, transition to a warm ivory background with readable foreground text.
- Mobile navigation should be a simple, accessible menu with clear open/close states.
- Keep the header elegant and unobtrusive.
Footer
- Studio wordmark.
- Short studio statement.
- Navigation links.
- Email, phone and social links only when real details are supplied.
- Copyright line.
- A clear project-enquiry call to action.
7. Homepage specification
Build the homepage as a deliberate editorial sequence. Use generous section spacing and vary image proportions. Do not wrap every section in a card.
Section 01 — Cinematic hero
- Full viewport or near-full viewport architectural image/video.
- Strong image composition with sufficient text contrast.
- Large serif headline: “Spaces that feel like home.”
- Supporting line: “Thoughtfully composed residences, shaped around the art of living.”
- Small scroll cue: SCROLL TO EXPLORE.
- Optional subtle image movement; do not make the hero distracting.
- Ensure the hero remains compelling on narrow screens.
Section 02 — Studio philosophy
- Editorial split composition: statement and supporting copy on one side, atmospheric image on the other.
- Headline: “We believe a space should tell a story without saying a word.”
- Short introduction to the studio.
- Text link: DISCOVER OUR APPROACH.
- Use a responsive layout that stacks naturally on mobile.
Section 03 — Selected projects
- Heading: “Spaces, thoughtfully imagined.”
- Short introductory sentence.
- Display 3–4 projects in an asymmetric editorial grid.
- Mix wide landscape and portrait image ratios.
- Project metadata: title, location and year.
- Hover/focus affordance: subtle image zoom and VIEW PROJECT label.
- Entire project item should be keyboard-accessible and link to its detail route.
- Add a restrained VIEW ALL PROJECTS link.
Use sample project names only as placeholders, for example:
- The Residence in Stone
- The Art of Stillness
- A Study in Warmth
Clearly mark sample project information in the content layer so it can be replaced.
Section 04 — Services
- Heading: “From first sketch to final detail.”
- Present services as a refined typographic list, not a grid of generic cards.
- Services:
  - Residential Interior Design
  - Full-Service Design & Execution
  - Bespoke Furniture & Styling
  - Renovation & Spatial Planning
  - Design Consultation
- Each item may reveal a short description on hover, focus or click.
- Interactions must work on touch devices and with a keyboard.
Section 05 — Process
- Heading: “Considered at every step.”
- Four stages:
  1. Discover — Understand the client, lifestyle and brief.
  2. Conceptualise — Develop the design direction and spatial narrative.
  3. Design — Resolve materials, layouts, lighting and details.
  4. Realise — Coordinate execution and bring the vision to life.
- Use restrained numbering and typography.
- Avoid generic progress bars or overly decorative diagrams.
Section 06 — Studio statement
- Full-width architectural image.
- Statement: “Luxury isn't what you add. It's what you choose to leave out.”
- Treat this as a quiet visual pause before the enquiry section.
- Keep the text legible and the image composition uncluttered.
Section 07 — Contact invitation
- Atmospheric architectural image or warm neutral background.
- Heading: “Let's create something meaningful.”
- Clear START A PROJECT CTA linking to /contact.
- Optionally include WhatsApp only when a real number is configured.
8. Project listing page
- Editorial heading and short introduction.
- Asymmetric, image-first project grid.
- Optional simple category filters only if there is enough real project content to justify them.
- Do not add fake filtering or non-functional controls.
- Each item displays project title, location, year and category.
- Hover and keyboard focus states should reveal a subtle VIEW PROJECT affordance.
- Maintain generous whitespace and varied image ratios.
9. Project detail page
Each project should feel like a standalone editorial feature.

Recommended sequence:
1. Full-width or full-screen hero image.
2. Project title, location and year.
3. Project facts: property type, area and scope, only when supplied.
4. Short project overview and design concept.
5. Large alternating image compositions.
6. Material, furniture and craftsmanship details.
7. Final gallery.
8. Previous/next project navigation.
9. Enquiry CTA.
Use a reusable project template driven by structured content. Do not hardcode every project page separately.

Allow each project to have a distinct image sequence and layout rhythm while retaining a consistent design language.
10. Studio and services pages
Studio
- Studio philosophy and design approach.
- Short introduction and values.
- Portrait or studio imagery only if supplied.
- Explain how the studio approaches space, materiality, light and the client's lifestyle.
- Avoid invented biographies, credentials or awards.
Services
- Explain each service clearly.
- Describe what the client can expect and the likely stages of engagement.
- Include the four-stage process.
- Close with a project enquiry CTA.
- Do not invent pricing or guarantees.
11. Contact and enquiry
Create a premium, straightforward enquiry experience.

Suggested fields:
- Name
- Email
- Phone
- Project location
- Property type
- Approximate area
- Service required
- Approximate budget
- Expected timeline
- Project description
Requirements:
- Use appropriate labels, validation and helpful error messages.
- Make fields comfortable to use on mobile.
- Include clear consent/privacy wording if required by the configured form handling.
- Do not pretend to submit an enquiry if no backend or form provider is connected.
- If submission infrastructure is absent, build the UI and clearly document the integration point.
- Provide contact links only from real configuration values.
12. Motion and interaction system
Motion should be slow, deliberate and nearly invisible. It must support storytelling, not compete with photography.
Required motion
1. Typography reveal: Headlines animate line by line with a subtle upward movement and opacity transition.
2. Image reveal: Images emerge through a clipped container or restrained mask reveal.
3. Project hover: Slight image scale, subtle title movement and a directional affordance.
4. Scroll-linked gallery: Optional horizontal project gallery on desktop, with a natural vertical fallback on mobile.
5. Header transition: Header background and text adapt smoothly as the page scrolls.
6. Page transitions: Optional restrained transitions between project listing and detail pages.
Motion constraints
- Use GSAP ScrollTrigger for complex scroll sequences.
- Use Framer Motion or CSS for simple UI transitions; avoid overlapping animation systems for the same element.
- Do not hijack scrolling.
- Avoid excessive parallax, bouncing, elastic easing, cursor trails and long intro loaders.
- Keep animations performant; prefer transform and opacity.
- Use prefers-reduced-motion and provide meaningful reduced-motion behaviour.
- Ensure content is visible and usable if JavaScript or animation fails.
- Avoid delaying access to navigation or primary content.
Custom cursor
A custom cursor is optional and desktop-only:
- Only show on devices with a fine pointer.
- Use a small, understated VIEW state over project imagery.
- Never replace the native cursor for essential controls.
- Disable on touch devices and when reduced motion is preferred.
13. Responsive behaviour
Design mobile intentionally; do not merely shrink desktop.
Desktop
- Wide editorial compositions.
- Asymmetric project grids.
- Optional horizontal gallery.
- Subtle pointer interactions.
Tablet
- Reduce grid complexity.
- Preserve image scale and generous spacing.
- Keep navigation clear.
- Avoid overlapping text and images.
Mobile
- Stack editorial split sections.
- Use a simple menu.
- Keep headlines readable and avoid awkward line breaks.
- Use vertical project galleries rather than forced horizontal scrolling.
- Disable custom cursor and heavy parallax.
- Ensure touch targets are comfortably sized.
- Keep enquiry forms easy to complete.
- Avoid horizontal overflow.
14. Accessibility
- Use semantic landmarks, headings and links.
- Maintain logical heading order.
- Provide descriptive alt text for meaningful images; use empty alt text for decorative images.
- Ensure keyboard navigation and visible focus styles.
- Maintain adequate text contrast.
- Label every form field.
- Do not communicate information through colour alone.
- Respect reduced-motion preferences.
- Ensure menus and expandable service items expose their state to assistive technology.
- Avoid trapping keyboard focus except in a correctly implemented modal menu.
15. Performance
- Use responsive image sizes and modern formats where supported.
- Lazy-load below-the-fold imagery.
- Prioritise the hero image and avoid lazy-loading the primary above-the-fold visual.
- Reserve image dimensions to prevent layout shift.
- Avoid loading multiple large videos.
- Use video only when it materially improves the hero; provide a poster image and fallback.
- Keep JavaScript bundles lean.
- Dynamically load heavy animation code only where appropriate.
- Avoid unnecessary client components.
- Test on a mid-range mobile device or throttled network where possible.
16. SEO and metadata
- Give every route a unique title and description.
- Use canonical URLs when the deployment domain is known.
- Add Open Graph metadata and social preview imagery.
- Use meaningful page headings and descriptive project copy.
- Add sitemap and robots configuration.
- Add appropriate structured data only when the studio's real business details are available.
- Do not invent addresses, ratings, opening hours or credentials.
17. Suggested component architecture
Adapt to the existing repository, but aim for reusable components similar to:
src/
  app/
    page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
    studio/
      page.tsx
    services/
      page.tsx
    contact/
      page.tsx
  components/
    layout/
      SiteHeader.tsx
      MobileMenu.tsx
      SiteFooter.tsx
      PageTransition.tsx
    home/
      HeroSection.tsx
      PhilosophySection.tsx
      FeaturedProjects.tsx
      ServicesSection.tsx
      ProcessSection.tsx
      StudioStatement.tsx
      ContactSection.tsx
    projects/
      ProjectGrid.tsx
      ProjectCard.tsx
      ProjectHero.tsx
      ProjectGallery.tsx
      ProjectNavigation.tsx
    motion/
      RevealText.tsx
      ImageReveal.tsx
      ScrollProgress.tsx
  content/
    projects.ts
    site.ts
  styles/
    globals.css
This is a suggested structure, not a requirement to restructure a healthy existing codebase. Keep content separate from presentation.
18. Content model
Create typed, centralised content structures.

A project should support fields such as:
- slug
- title
- location
- year
- category
- heroImage
- thumbnail
- intro
- concept
- facts
- gallery
- featured
The studio configuration should hold:
- Studio name
- Short description
- Navigation
- Contact email
- Phone/WhatsApp
- Social links
- SEO defaults
Use placeholder data only where needed, and make it obvious where real content must be inserted.
19. Implementation workflow
Work in this order:
1. Inspect the existing repository, package manager, scripts, routing, styling conventions and available assets.
2. Preserve existing working code and dependencies wherever possible.
3. Establish design tokens, typography, global layout and responsive spacing.
4. Build the global header, navigation and footer.
5. Build the homepage section by section.
6. Build reusable project cards, listing and detail templates.
7. Build studio, services and contact pages.
8. Add motion progressively after the static layouts are correct.
9. Test desktop, tablet and mobile layouts.
10. Run lint, type checks and production build; fix errors.
11. Review visual consistency, accessibility, performance and navigation.
12. Summarise what was implemented and identify any missing assets, copy or integrations.
Do not stop after scaffolding or producing a plan. Implement the working site.
20. Acceptance criteria
The work is complete only when:
- [ ] The site has a cohesive luxury editorial visual identity.
- [ ] The homepage includes all specified sections.
- [ ] Project listing and project detail pages work.
- [ ] Navigation and all visible links have real destinations.
- [ ] The contact form has functional validation and an honest integration state.
- [ ] Layouts work at mobile, tablet and desktop widths.
- [ ] No horizontal overflow or broken image layouts exist.
- [ ] Animations are restrained, performant and reduced-motion aware.
- [ ] Keyboard navigation and visible focus states work.
- [ ] Images have appropriate alt text and loading behaviour.
- [ ] Metadata is present for all routes.
- [ ] No invented testimonials, awards, client claims or contact information appear.
- [ ] Lint, type checks and production build pass, where configured.
- [ ] There are no obvious console errors or dead controls.
21. Final quality bar
The result should feel:
- Art-directed, not template-generated.
- Architectural, not decorative.
- Premium, not flashy.
- Immersive, not difficult to navigate.
- Minimal, not empty.
- Animated, not gimmicky.
When a design decision is uncertain, choose the quieter, more intentional option. Let the spaces do the talking.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
