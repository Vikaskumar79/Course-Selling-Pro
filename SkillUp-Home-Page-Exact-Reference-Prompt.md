# SKILL UP HOME PAGE — REFERENCE-MATCHING FIX (HOME ONLY)

Act as a senior frontend developer and visual UI reconstruction specialist. Work in my **existing Skill Up project**. This is a focused correction task, not a new website or a general redesign.

## Reference file

The Home page reference image is in the **project root**:

- `home.jpeg` — the exact visual reference for the Home page.
- `about.jpeg` and `Trening.jpeg` are other page references. Do not work on those pages yet.

Use `home.jpeg` as the single source of truth for this task.

## 1. Scope — Home page only

Modify only what is necessary for the Home page.

- Do not redesign About, Training, Courses, Contact, Login, Register, dashboards, or any other route.
- Do not change routing, APIs, authentication, course data, or existing business logic.
- Do not globally restyle shared components.
- Keep the existing Navbar unchanged.
- Follow the strict Footer rules in section 7.

Before editing, inspect the existing Home page, its styles, shared components, course data, and available assets. Reuse existing functionality and assets wherever possible.

## 2. Match `home.jpeg` closely

Do not make a generic navy landing page. Reconstruct the actual visual language and composition in `home.jpeg`.

Match:
- Deep midnight/navy blue and layered blue gradient backgrounds.
- Flowing curved/wave-like section separators.
- Coral pink, warm orange, and soft blue glowing accents.
- White and pale lavender cards.
- Rounded card corners, subtle luminous borders, layered shadows, and polished depth.
- Bold white typography with coral/orange highlighted words.
- Consistent spacing, alignment, section widths, and visual proportions.

Do not use `home.jpeg` as a full-page background image. It is a design reference. Recreate the design using actual page components and CSS.

## 3. Required Home page section order

The Home page must contain all sections in this exact order:

1. Hero
2. About Skill Up / video preview
3. What You’ll Learn
4. How It Works
5. **Our Courses**
6. Testimonials
7. Frequently Asked Questions
8. Existing Footer

### Critical: Our Courses must actually be added

The previous implementation did not visibly include the Our Courses section. Fix this.

- Add a real, visible **Our Courses** section immediately after **How It Works**.
- Do not merely add a heading, hidden markup, or an empty placeholder.
- Display four course cards:
  1. Digital Sales Certification Course
  2. Customer Handling Mastery Course
  3. Telecalling Expert Course
  4. Telesales Pro Course
- Each card should have an appropriate existing course image, title, concise description, and a clear **Enroll Now** action.
- Use existing course records and real course links where available. Do not invent ratings, learner counts, prices, or course details.
- Ensure the section is visible in the rendered browser page, not just present in source code.
- If the project has course data or a Courses page, reuse it rather than fabricating course information.

## 4. Home hero and other sections

### Hero
Recreate the reference composition:
- Navy/blue layered background with curved glowing edges.
- Skill Up branding.
- Large left-aligned headline with coral/orange emphasis.
- Supporting copy and CTA buttons.
- Trainer image on the right, correctly cropped and positioned.
- Decorative growth arrow/graphic that does not cover the person’s face or text.

### About / video preview
- Video preview on the left and About content on the right, as in the reference.
- Heading treatment, coral highlights, feature points, and CTA.
- Use an existing valid video/image asset. Do not show a broken or fake video player.

### What You’ll Learn
Show four well-designed cards:
- Digital Sales
- Customer Handling
- Telecalling
- Telesales

### How It Works
Show four connected steps:
1. Learn
2. Practice
3. Grow
4. Get Opportunity

Use appropriate icons, circular treatments, connecting arrows, and the reference palette.

### Testimonials and FAQs
- Use polished testimonial cards consistent with the reference.
- Preserve actual existing testimonial content; do not invent names or reviews.
- Keep FAQ accordion behavior functional and preserve existing FAQ content.

## 5. Assets

Inspect the project’s existing `public` and asset folders before selecting images.

- Reuse appropriate trainer, course, video, logo, and icon assets already supplied.
- Preserve image proportions and use `object-fit` / `object-position` carefully.
- Do not stretch faces or use unrelated stock imagery when a suitable project asset exists.
- If a reference asset is unavailable, use the closest relevant existing asset and report the missing asset. Do not pretend it is an exact match.

## 6. Responsive behavior

Match the desktop reference first. Then adapt the Home page for tablet and mobile.

Check for horizontal overflow, overlapping text/buttons, cropped faces, distorted cards, broken links, and unwanted clipping from decorative backgrounds.

## 7. Footer — preserve everything; only color and logo may be updated

The Footer must retain **all existing content and functionality**.

You may update only:
1. The Footer background/color palette so it coordinates with the reference (deep navy with coral/orange and blue accents).
2. The Skill Up logo/brand mark so it matches the reference branding, using an existing correct project logo asset if available.

Absolutely do not:
- Remove or omit any footer item, link, social icon, legal link, contact detail, or text.
- Add/remove footer columns or sections.
- Change the order or wording of footer content.
- Change the footer layout, structure, spacing, sizing, typography, alignment, borders, icon placement, or responsive behavior.
- Change hover behavior or link destinations.
- Replace the Footer with a newly designed component.

In short: keep the existing Footer content, structure, layout, and styling intact; only adjust its colors and logo/brand asset. If the logo change requires altering the layout, do not alter the layout—fit the logo within its existing space.

Compare footer content before and after to confirm that no item has been lost or changed.

## 8. Visual verification is mandatory

Do not declare success just because the code compiles.

1. Run the project locally.
2. Open the Home page in a real browser.
3. Capture a full-page desktop screenshot at approximately the reference width.
4. Compare it side-by-side with `home.jpeg`.
5. Verify **Our Courses appears immediately after How It Works** and all four cards are visible.
6. Correct differences in background waves, colors, card design, spacing, typography, image crop, and section proportions.
7. Test course links, hero CTAs, video behavior, and FAQ accordion.
8. Capture a mobile screenshot and check for horizontal overflow.
9. Check browser console errors.
10. Run production build and lint checks if supported.

Do not claim a check passed unless it was actually run. If a check cannot be completed, state that clearly.

## 9. Final response

Report:
- Which Home page files were changed.
- Confirmation that Our Courses is visibly placed directly after How It Works.
- Which assets were reused and which reference assets were unavailable.
- Confirmation that all Footer content and layout were preserved, with only color and logo updated.
- Build, lint, browser, desktop, mobile, and interaction test results.
- Remaining visual differences or limitations.

## FINAL PRIORITY

1. Make the Home page closely match `home.jpeg`.
2. Ensure **Our Courses** is genuinely present immediately after **How It Works**.
3. Preserve every existing Footer item and its layout; update only its color palette and logo.
4. Do not modify any other page or shared styling in a way that affects other routes.

Implement, run, compare, correct, and verify. Do not stop after writing code.
