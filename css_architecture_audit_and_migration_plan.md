# Complete CSS Architecture Audit & Modularization Strategy

This document delivers an exhaustive inspection of the styling architecture across the **Tetrahedron Manufacturing Services (TMS)** Next.js codebase, identifying all dependencies, conflicts, overrides, and dead code, followed by a non-destructive, zero-regression modular restructuring plan.

---

## 1. High-Level CSS Architecture & Dependency Flow

The application currently operates with **two distinct layout paradigms** that collide at runtime because global stylesheets and template assets bleed across boundaries:

```mermaid
flowchart TD
    subgraph Root ["1. Root App Entry (app/layout.js)"]
        RootCss["app/global.css (Tailwind v4 Base + Theme + Global Overrides)"]
        SwiperCss["swiper/css (+ pagination, free-mode)"]
        VideoModalCss["react-modal-video/css/modal-video.css"]
    end

    subgraph DualLayouts ["2. Dual Layout Systems"]
        subgraph LegacySys ["Legacy Layout System (components/layout/Layout.js)"]
            LinkElite["<link rel='stylesheet' href='/assets/css/elitecons.css'>"]
            LinkResp["<link rel='stylesheet' href='/assets/css/elitecons-responsive.css'>"]
            LegacyVendor["Vendors: Bootstrap 5 (154KB) + FontAwesome (59KB) + Animate (118KB) + Icons (4.3KB)"]
            NavbarLegacy["Navbar.jsx (<style jsx global> 85 lines)"]
            FooterLegacy["Footer.js (site-footer-two classes)"]
        end

        subgraph ModernSys ["Modern Layout System (components/layout/ModernLayout.jsx)"]
            NavbarModern["Navbar.jsx"]
            FooterModern["ModernFooter.jsx (Pure Tailwind v4)"]
        end
    end

    subgraph Pages ["3. Page Consumers"]
        HomeRoute["app/page.js (Home: Banner, About, Business, Services, Awards, Testimonial)"]
        DynamicSlug["app/[slug]/page.js (Dynamic Consulting: 400 lines inline JS styles)"]
        BlogRoute["app/blog/ & [slug] (Tailwind + richTextRenderer.tsx)"]
        DojoRoute["app/dojo-2-0/ & dojo-training-center/ (Pure Tailwind v4)"]
        AdminRoute["app/dashboard/admin/ (Tailwind + scoped <style jsx>)"]
        AGVRoute["app/automated-guided-vehicle-manufacturers/ (15 CSS Modules)"]
        CorpTrainRoute["app/corporate-training-companies/ (style.module.css)"]
        OpExRoute["app/manufacturing-operational-excellence-consulting/ (Consulting.module.css)"]
    end

    RootCss --> DualLayouts
    RootCss --> AdminRoute
    LinkElite --> LegacyVendor
    LinkElite --> HomeRoute
    LinkElite --> DynamicSlug
    LinkElite --> BlogRoute
    LinkElite --> AGVRoute
    LinkElite --> CorpTrainRoute
    LinkElite --> OpExRoute
    ModernSys --> DojoRoute
```

---

## 2. Complete Inventory of All Stylesheet Files

| File Path | Type | Size / Lines | Status & Usage |
| :--- | :--- | :--- | :--- |
| **`app/global.css`** | Global CSS | 301 lines | **ACTIVE / CRITICAL**: Tailwind v4 root (`@import "tailwindcss"`), global font rules, aggressive `!important` typography overrides, modern landing page shields. |
| **`public/assets/css/elitecons.css`** | Monolithic CSS | 16,298 lines (338 KB) | **ACTIVE (LEGACY)**: External HTML5 template stylesheet. Imports Bootstrap 5, FontAwesome, Animate.css, and contains 90%+ unused demo styles. |
| **`public/assets/css/elitecons-responsive.css`** | Monolithic CSS | 57 KB | **ACTIVE (LEGACY)**: Responsive media queries for `elitecons.css`. |
| **`public/assets/css/modal.css`** | Standalone CSS | 111 lines (2.2 KB) | **DEAD / UNUSED**: Zero imports or references across the entire codebase. |
| **`public/assets/vendors/bootstrap/css/bootstrap.min.css`** | Vendor CSS | 154 KB | **ACTIVE (VIA ELITECONS)**: Bootstrap 5 reboot & grid. Source of button radius resets and container conflicts. |
| **`public/assets/vendors/fontawesome/css/all.min.css`** | Vendor CSS | 59 KB | **ACTIVE (VIA ELITECONS)**: FontAwesome icon font. |
| **`public/assets/vendors/animate/animate.min.css`** | Vendor CSS | 87 KB | **ACTIVE (VIA ELITECONS)**: Keyframe animations for WOW.js. |
| **`public/assets/vendors/animate/custom-animate.css`** | Vendor CSS | 30 KB | **ACTIVE (VIA ELITECONS)**: Custom template animations. |
| **`public/assets/vendors/elitecons-icons/style.css`** | Vendor CSS | 4.3 KB | **ACTIVE (VIA ELITECONS)**: Custom icon font (`icon-*`). |
| **`public/assets/vendors/bootstrap-select/...`** | Vendor CSS | 11.8 KB | **DEAD / UNUSED**: Never initialized or referenced in React. |
| **`app/manufacturing-operational-excellence-consulting/Consulting.module.css`** | CSS Module | 725 lines | **ACTIVE**: Scoped to the OpEx consulting landing page. |
| **`app/corporate-training-companies/style.module.css`** | CSS Module | 104 lines | **ACTIVE**: Scoped to corporate training page. |
| **`app/automated-guided-vehicle-manufacturers/style.module.css`** | CSS Module | 979 lines | **MOSTLY DEAD**: Leftover from `old-page.js`. Only `.pageContainer` is actively used by `page.js`. |
| **`app/automated-guided-vehicle-manufacturers/components/*.module.css`** (15 files) | CSS Modules | ~150 lines each | **ACTIVE**: Clean, component-scoped CSS Modules for AGV/AMR sections. |
| **Node Packages (`swiper`, `modal-video`, `animate.css`, `react-placeholder`)** | Vendor CSS | External | **ACTIVE**: Loaded in `app/layout.js` and individual components. |

---

## 3. Deep-Dive Inspection: `app/global.css` & `elitecons.css`

### 3.1. What is Inside `app/global.css`?

1. **Tailwind v4 Initialization (Line 1)**:
   - `@import "tailwindcss";` — loads the modern utility compiler.
2. **Brute-Force Universal Font Injection (Lines 15–19)**:
   ```css
   html, body, h1, h2, h3, h4, h5, h6, p, li, ul, ol, label, input, textarea,
   button, th, td, div, blockquote, pre, code, strong, em, b, small, ... {
     font-family: var(--font-poppins, 'Poppins', sans-serif) !important;
   }
   ```
   *Impact*: Forces Poppins on every single element, breaking inline font settings or monospace code styling unless specifically countered.
3. **Component-Specific Styles Placed Globally (Lines 21–27, 66–101, 162–173)**:
   - Rules for `.about-two .section-title__*`
   - Rules for `.services-four__title` and `.services-four__text` + responsive queries
   - Rules for `.success-img` (a single image on `components/home/Success.js`)
   *Impact*: Component styles are polluting the global namespace rather than living with their components.
4. **The "Negation Chain" on `<p>` Tags (Lines 104–110)**:
   ```css
   p:not(.section-title__tagline):not([class*="tagline"]):not(.blog-modern-layout p):not(.blog-modern-layout *):not(.modern-page p):not(.modern-page *):not(.modern-footer p):not(.modern-footer *):not(.dojo-page-root p):not(.dojo-page-root *):not(.dojo-2-page-root p):not(.dojo-2-page-root *):not(.dojo-modal-root p):not(.dojo-modal-root *) {
     font-family: var(--font-poppins), Poppins, sans-serif !important;
     font-size: var(--body-text-size);
     line-height: 1.6;
   }
   ```
   *Impact*: Fragile CSS specificity debt. Every time a new modern page is introduced, developers had to append more `:not(...)` exceptions to keep `global.css` from breaking typography.
5. **The Modern Landing Page Shield (Lines 226–301)**:
   - 75 lines of `.modern-page button.rounded-* { border-radius: ... !important; }`.
   *Why this exists*: Because Bootstrap Reboot (loaded by `elitecons.css`) resets `button { border-radius: 0; }`. Since Next.js client-side navigation retains stylesheets in the `<head>`, `elitecons.css` was bleeding into `ModernLayout.jsx` pages!

### 3.2. What is Inside `elitecons.css`?

- **Size**: 16,298 lines (338 KB).
- **Origin**: An all-in-one HTML5 construction/consulting template ("Elitecons").
- **Core Problem**:
  - Contains full CSS for 6 variations of headers, 4 variations of sliders, 7 variations of about sections, 6 variations of service grids, 5 project galleries, error pages, and shop pages.
  - On the live Tetrahedron website, **over 80% of these classes are completely unused**.
  - Imports `bootstrap.min.css` (154 KB), introducing global resets on native tags (`a`, `button`, `h1-h6`, `input`, `table`, `label`).
- **Loading Mechanism Flaw**:
  In [components/layout/Layout.js](file:///c:/Users/HP/Desktop/tetrahedron-website/components/layout/Layout.js#L40-L41):
  ```jsx
  <link rel="stylesheet" href="/assets/css/elitecons.css" />
  <link rel="stylesheet" href="/assets/css/elitecons-responsive.css" />
  ```
  In Next.js, `<link>` tags placed inside a component body are hoisted to `<head>` and remain active across client-side page transitions, contaminating pages that never imported `Layout.js`.

---

## 4. Conflict Analysis & CSS Specificity "Arms Race"

The audit revealed severe side-effects from global style collisions:

1. **Bootstrap Button Radius vs. Tailwind Rounded**:
   - Bootstrap: `button { border-radius: 0; }`
   - Result: Tailwind's `rounded-full` or `rounded-xl` was ignored on buttons unless overridden with `!important` in `global.css`.
2. **Runtime DOM Style Injections**:
   - In `app/career/page.js` (lines 382–401), developers had to resort to **imperative DOM mutation via React `ref` callbacks**:
     ```javascript
     ref={el => {
       if (el) {
         el.style.setProperty("display", "flex", "important");
         el.style.setProperty("width", "70%", "important");
         el.style.setProperty("border-radius", "10px", "important");
       }
     }}
     ```
     This is definitive proof that CSS specificity was unmanageable.
3. **Widespread `<style jsx global>` and Raw `<style>` Pollution**:
   - `app/about-us/page.js` injects global `.section-padding` and `.feature-box`.
   - `app/our-clients/page.js` injects duplicate global `.section-padding` and `.section-bg-light`.
   - `components/layout/navbar/Navbar.jsx` injects 85 lines of `<style jsx global>` with dozens of `!important` tags for `.main-navbar`, `.top-bar`, and scrollbars.
   - `components/home/Services.js` contains a raw `<style>` tag that sets `::placeholder { color: #a0aec0; }` globally.
4. **Hundreds of Lines of Inline Styles in Forms**:
   - `components/ContactForm.js` and `JobApplicationForm.js` have 300+ lines of inline `style={{ ... }}` objects because developers could not trust CSS classes to render consistently.

---

## 5. Component & Page Dependency Matrix

| Category | File / Module | Current Styling Source | Proposed Separation Destination |
| :--- | :--- | :--- | :--- |
| **Global Shell** | `app/global.css` | Tailwind v4 + hardcoded component styles | Clean Tailwind v4 root + CSS Custom Properties only. |
| **Legacy Global**| `public/assets/css/elitecons.css` | 16,000-line monolithic bundle | Extract only active legacy rules into scoped legacy modules. Eliminate unused sections. |
| **Navbar** | `components/layout/navbar/Navbar.jsx` | 85 lines `<style jsx global>` | Convert to Tailwind v4 utilities + `Navbar.module.css` (for complex pseudo-elements). |
| **Floating Action**| `components/layout/floating-button.js` | `<style jsx>` block | Convert to Tailwind v4 utilities (already pure Tailwind-compatible). |
| **Breadcrumbs** | `components/layout/Breadcrumb.js` | `elitecons.css` (`.page-header`) | `Breadcrumb.module.css` or Tailwind classes. |
| **Legacy Footer**| `components/layout/footer/Footer.js` | `elitecons.css` (`.site-footer-two`) | `Footer.module.css` scoped to legacy pages. |
| **Home Hero** | `components/home/Banner.js` | Swiper + `<style jsx global>` | `Banner.module.css` for keyframes (`heroFadeIn`, `tabProgress`). |
| **Home Verticals**| `components/home/Business.js` | Tailwind + `<style dangerouslySetInnerHTML>` | Convert CTA hover effects to Tailwind group-hover utilities. |
| **Home Sectors** | `components/home/Services.js` | `<style jsx>` + raw `<style>` | `ServicesIndustries.module.css`. |
| **Home Awards** | `components/home/Awards.js` | Swiper + `<style jsx global>` | `Awards.module.css`. |
| **Home Testimonials**| `components/home/Testimonial.js`| Swiper + `<style dangerouslySetInnerHTML>` | `Testimonials.module.css`. |
| **Dynamic Slug** | `app/[slug]/page.js` | 400 lines `const styles = { ... }` JS | `DynamicConsulting.module.css` (clean separation, identical styling). |
| **About Page** | `app/about-us/page.js` | `<style jsx global>` | `AboutUs.module.css`. |
| **Clients Page** | `app/our-clients/page.js` | `<style jsx global>` | `OurClients.module.css`. |
| **Team Page** | `app/our-team/page.js` | `<style jsx global>` | `OurTeam.module.css`. |
| **Career Page** | `app/career/page.js` | `<style jsx>` + imperative `ref` styles | `Career.module.css` (eliminating the runtime `ref` hacks). |
| **AGV Landing** | `app/automated-guided-vehicle...` | 15 `.module.css` + dead `style.module.css` | Retain 15 clean modules; safely prune dead `style.module.css`. |
| **Dojo Pages** | `app/dojo-2-0/`, `dojo-training-center/` | Pure Tailwind v4 (`ModernLayout.jsx`) | **Already modular and clean.** Remove `:not(...)` shields from `global.css`. |
| **Blog System** | `app/blog/`, `components/blog/` | Pure Tailwind v4 + `richTextRenderer.tsx` | **Already modular and clean.** |
| **Admin Portal** | `app/dashboard/admin/` | Tailwind v4 + scoped `<style jsx>` | **Already modular and isolated.** |

---

## 6. Retention, Modification, Division & Removal Strategy

```mermaid
graph TD
    subgraph Retain ["RETAIN (Keep As-Is)"]
        R1["Tailwind v4 Core (@import 'tailwindcss')"]
        R2["15 CSS Modules in AGV components"]
        R3["Tailwind implementations: ModernLayout, ModernFooter, Blog, Dojo, Admin"]
        R4["Node vendor packages: swiper/css, modal-video.css"]
    end

    subgraph Divide ["DIVIDE (Extract to Component/Page Modules)"]
        D1["Navbar <style jsx global> -> Navbar.module.css"]
        D2["Home components <style> -> Component-level CSS Modules"]
        D3["Page <style jsx global> (About, Team, Clients, Career) -> Page CSS Modules"]
        D4["app/[slug]/page.js 400-line inline style object -> DynamicConsulting.module.css"]
        D5["Breadcrumb & Legacy Footer -> Scoped Modules"]
    end

    subgraph Modify ["MODIFY (Clean & De-escalate)"]
        M1["app/global.css: Strip component overrides, remove 75-line button shield, remove :not() chain"]
        M2["elitecons.css: Tree-shake 12,000+ lines of unused demo CSS down to only active classes"]
        M3["components/layout/Layout.js: Scope legacy styles so they don't leak globally"]
    end

    subgraph Remove ["REMOVE (Safe Deletions)"]
        X1["public/assets/css/modal.css (100% unused)"]
        X2["public/assets/vendors/bootstrap-select/ (unused)"]
        X3["app/automated-guided-vehicle-manufacturers/style.module.css (dead code)"]
        X4["app/career/page.js runtime ref imperative style injection"]
    end
```

---

## 7. Proposed Modular Folder Structure

To keep styles maintainable, predictable, and aligned with Next.js App Router best practices, the following modular organization is proposed:

```
tetrahedron-website/
├── app/
│   ├── global.css                          # Pure Tailwind v4 base, design tokens, font variables ONLY
│   ├── [slug]/
│   │   ├── page.js                         # Dynamic consulting & blog reader
│   │   └── DynamicConsulting.module.css    # Clean extraction of the 400-line JS style object
│   ├── about-us/
│   │   ├── page.js
│   │   └── AboutUs.module.css              # Scoped replacement for <style jsx global>
│   ├── career/
│   │   ├── page.js
│   │   └── Career.module.css               # Scoped styles replacing <style jsx> & ref hacks
│   ├── our-clients/
│   │   ├── page.js
│   │   └── OurClients.module.css           # Scoped client card styles
│   ├── our-team/
│   │   ├── page.js
│   │   └── OurTeam.module.css              # Scoped leadership grid styles
│   └── (other routes keep their scoped CSS modules)
│
├── components/
│   ├── home/
│   │   ├── Banner.js
│   │   ├── Banner.module.css               # Keyframes & progress line styles
│   │   ├── Business.js                     # Pure Tailwind v4 (hover transitions inline)
│   │   ├── Services.js
│   │   ├── ServicesIndustries.module.css   # Responsive 7x3 grid & modal animations
│   │   ├── Awards.js
│   │   ├── Awards.module.css               # Swiper opacity breakpoints
│   │   ├── Testimonial.js
│   │   └── Testimonial.module.css          # Swiper custom pagination bullets
│   ├── layout/
│   │   ├── Breadcrumb.js
│   │   ├── Breadcrumb.module.css           # Scoped page header background & crumbs
│   │   ├── navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css           # Scoped sticky navbar, mega-menu, & scrollbars
│   │   └── footer/
│   │       ├── Footer.js
│   │       └── Footer.module.css           # Scoped legacy footer classes
│   └── (other components maintain their existing styles)
│
└── public/assets/css/
    └── legacy-shared.css                   # Trimmed, tree-shaken version of elitecons.css
                                            # (Contains ONLY active legacy layout/utility classes)
```

---

## 8. Safe, Non-Destructive Migration Plan (Zero Visual Regressions)

To ensure that **no visual appearance, animation, responsive layout, or functionality changes**, the migration should follow a 4-phase plan:

### Phase 1: Clean Component Isolation (No shared files touched)
1. Convert home components (`Banner.js`, `Services.js`, `Awards.js`, `Testimonial.js`, `Business.js`) from `<style jsx global>` / `dangerouslySetInnerHTML` to their own localized `.module.css` files.
2. Verify visual rendering and Swiper animations on `http://localhost:3000`.

### Phase 2: Page-Level Scoping
1. Convert `about-us/page.js`, `our-clients/page.js`, `our-team/page.js`, and `career/page.js` to use local `.module.css` files instead of `<style jsx global>`.
2. Extract the 400-line `const styles = { ... }` in `app/[slug]/page.js` to `DynamicConsulting.module.css`.
3. Verify that `/about-us`, `/our-clients`, `/our-team`, `/career`, and dynamic slugs (`/tpm-consultants`) render identically.

### Phase 3: Layout & Navigation Scoping
1. Migrate `components/layout/navbar/Navbar.jsx` styles from `<style jsx global>` to `Navbar.module.css` or Tailwind utilities.
2. Migrate `components/layout/Breadcrumb.js` and `components/layout/footer/Footer.js` to dedicated CSS Modules.
3. Remove unused files (`public/assets/css/modal.css` and dead `style.module.css` in AGV).

### Phase 4: Prune `global.css` & Tree-Shake `elitecons.css`
1. Remove component-specific overrides (`.about-two`, `.services-four__*`, `.success-img`) from `app/global.css`.
2. Remove the 75-line `.modern-page` button reset shield from `app/global.css` (it is no longer needed once layout bleed is stopped).
3. Simplify the `<p>` selector in `app/global.css`, eliminating the 10-level `:not(...)` chain.
4. Tree-shake `elitecons.css` to remove the 12,000+ lines of unused demo template sections.

---

## 9. Potential Risks & Verification Protocol

| Potential Risk | Root Cause | Prevention & Verification Strategy |
| :--- | :--- | :--- |
| **Font Mismatch** | Removing `!important` from Poppins in `global.css` could cause some text to fall back to browser default. | Ensure `font-sans` or `font-[family-name:var(--font-poppins)]` is explicitly defined on the root body and layout containers. |
| **Swiper Pagination Breakage** | Moving Swiper bullet styles from `Testimonial.js` / `Awards.js` into CSS Modules could lose styling if Swiper renders outside module scope. | Use `:global(.swiper-pagination-bullet)` inside the module or target via custom container wrapper classes. |
| **Sticky Navbar Stacking** | Changing `.main-navbar` styling could disrupt sticky positioning or mega-menu z-index. | Test scroll behavior across desktop, tablet (1024px), and mobile (768px, 480px). |
| **Dynamic Slug Regression** | Extracting `app/[slug]/page.js` inline styles to a CSS module might miss dynamic properties. | Audit each property in `styles` object; 100% of static properties move to CSS Module while genuine dynamic calculations remain inline. |
| **Sitemap Generation Breakage** | Moving or removing `components/layout/Menu.js` will break `app/sitemap.xml/route.js`. | **Retain `Menu.js`** or update `sitemap.xml` regex parser before touching `Menu.js`. |

---

## 10. Verification Checklist

Before approving any code implementation:
- [ ] Visual regression test on Desktop (1920px, 1440px, 1280px).
- [ ] Visual regression test on Tablet (1024px, 768px).
- [ ] Visual regression test on Mobile (480px, 375px).
- [ ] Check Swiper sliders on Home (Banner, Awards, Testimonial).
- [ ] Check all modals (Contact modal, Lead popup, Brochure download, Cal.com scheduling).
- [ ] Verify both `ModernLayout` pages (`/dojo-2-0`, `/dojo-training-center`) and `Layout` pages (`/`, `/about-us`, `/tpm-consultants`).
- [ ] Check console for CSS parsing warnings or hydration mismatches.
