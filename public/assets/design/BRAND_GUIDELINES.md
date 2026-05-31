# Fairway Elite — Brand Guidelines

## Version 1.0 | May 2025

---

## 1. Brand Essence

Fairway Elite is a premium purveyor of golf equipment and at-home simulator setups. We serve affluent golfers who demand performance, aesthetics, and convenience. Our brand sits at the intersection of traditional golf elegance and modern luxury.

**Brand Pillars:**
- **Precision** — Every product curated for peak performance
- **Luxury** — Premium quality without the pro-shop markup
- **Accessibility** — Bringing the pro experience home

**Brand Voice:**
Confident, knowledgeable, refined but not stuffy. Speaks to the golfer who appreciates craftsmanship.

**Tagline Options:**
- "Your Home. Your Fairway."
- "Elevate Your Game."
- "The Pro Shop Experience, Delivered."

---

## 2. Logo

### Primary Logo (Horizontal)
- **File:** `svg/logo.svg`
- **Description:** Golf ball with dimple pattern and flag icon on the left, "FAIRWAY" in serif (52pt) above "ELITE" in sans-serif (24pt), separated by a gold accent line.
- **Usage:** Primary brand mark for website header, print materials, social media headers.

### Icon Mark (Circular)
- **File:** `svg/logo-icon.svg`
- **Description:** Circular emblem with concentric rings (dark green outer, gold inner), centered golf ball with flag icon, "FE" monogram at bottom.
- **Usage:** Favicon, app icon, social profile avatar, small-space applications.

### Favicon
- **File:** `svg/favicon.svg`
- **Description:** 32×32 dark green rounded square with white golf ball and gold "FE" text.

### Clear Space
- Minimum clear space equal to the height of the "FAIRWAY" text on all sides.
- Do not place text or graphic elements within the clear space.

### Minimum Size
- Primary logo: 180px wide (digital) / 1.5" (print)
- Icon mark: 32px (digital) / 0.5" (print)

### Incorrect Usage
- Do not stretch or distort the logo
- Do not change logo colors
- Do not add drop shadows or effects
- Do not place on low-contrast backgrounds
- Do not rearrange elements

---

## 3. Color Palette

### Primary Colors

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Fairway Green (Dark)** | `#1B3D2B` | R:27 G:61 B:43 | Primary brand color, headers, navigation, buttons |
| **Fairway Green (Mid)** | `#2A5A3B` | R:42 G:90 B:59 | Secondary elements, hover states, backgrounds |
| **Pure White** | `#FFFFFF` | R:255 G:255 B:255 | Backgrounds, text on dark, cards |

### Accent Colors

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Elite Gold** | `#C8A457` | R:200 G:164 B:87 | CTAs, accents, premium badges, highlights |
| **Gold Light** | `#D4B96A` | R:212 G:185 B:106 | Hover states, secondary accents |
| **Charcoal** | `#1A1A1A` | R:26 G:26 B:26 | Body text |
| **Warm Gray** | `#5A5A5A` | R:90 G:90 B:90 | Secondary text, meta information |
| **Light Gray** | `#F5F5F0` | R:245 G:245 B:240 | Section backgrounds, subtle dividers |
| **Off-White** | `#FAFAF7` | R:250 G:250 B:247 | Card backgrounds, alternate sections |

### Color Usage Guidelines
- Fairway Green (Dark) should cover ~60% of branded surfaces
- White/Off-White for ~30% (content areas)
- Elite Gold for ~10% (accents and calls to action)
- Never use gold as primary text color for body copy

---

## 4. Typography

### Primary: Playfair Display
- **Usage:** Headlines, logo wordmark, display text
- **Weights:** 700 (Bold) for headlines
- **Fallback:** Georgia, 'Times New Roman', serif

```css
font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
```

### Secondary: Montserrat
- **Usage:** Body text, navigation, buttons, captions, meta
- **Weights:** 300 (Light) for large display, 400 (Regular) for body, 600 (Semi-Bold) for buttons/nav, 700 (Bold) for emphasis
- **Fallback:** 'Helvetica Neue', Arial, sans-serif

```css
font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
```

### Type Scale

| Level | Size | Weight | Line Height | Font |
|-------|------|--------|-------------|------|
| H1 | 48px | 700 | 1.1 | Playfair Display |
| H2 | 36px | 700 | 1.2 | Playfair Display |
| H3 | 28px | 700 | 1.3 | Playfair Display |
| H4 | 22px | 600 | 1.3 | Montserrat |
| Body | 16px | 400 | 1.6 | Montserrat |
| Small | 14px | 400 | 1.5 | Montserrat |
| Caption | 12px | 400 | 1.4 | Montserrat |
| Button | 14px | 600 | 1.0 | Montserrat |
| Nav | 13px | 600 | 1.0 | Montserrat |

### Letter Spacing
- Headlines (Playfair): `letter-spacing: 0.02em`
- Uppercase text: `letter-spacing: 0.05em`
- Body text: normal

---

## 5. Visual Style

### Photography Style
- **Lighting:** Bright, natural, golden hour tones
- **Subjects:** Golf equipment in lifestyle settings (home simulator bays, manicured greens, modern interiors)
- **Composition:** Clean, minimal, product-focused with breathing room
- **Color treatment:** Warm tones, slightly desaturated greens, elevated but realistic
- **No:** Flash photography, harsh shadows, cluttered backgrounds

### Iconography
- Line-art style, 2px stroke weight
- Rounded caps and corners
- Color: Fairway Green or Elite Gold
- Consistent visual weight across all icons

### Button Styles
- **Primary:** Fairway Green fill, white text, 8px border radius
- **Secondary:** White fill, Fairway Green border (2px), Fairway Green text
- **Accent/Gold:** Elite Gold fill, white text — used sparingly for premium CTAs
- Hover: Slight darkening or opacity shift (0.9)
- Padding: 14px horizontal, 12px vertical (minimum)

### Card/Container Styles
- Background: Pure White or Off-White
- Border radius: 12px
- Subtle box shadow: `0 2px 12px rgba(27,61,43,0.08)`
- Hover: Elevate shadow to `0 8px 24px rgba(27,61,43,0.12)`

---

## 6. Trust Badges

| Badge | File | Description |
|-------|------|-------------|
| Premium Quality | `svg/badge-premium.svg` | Gold shield with star, "PREMIUM QUALITY" |
| Free Shipping | `svg/badge-shipping.svg` | Green circular badge with truck icon, "FREE SHIPPING" |
| Satisfaction Guaranteed | `svg/badge-guarantee.svg` | Gold circle with checkmark, "SATISFACTION GUARANTEED" |

*Placement: Product pages (near add-to-cart), footer, checkout flow.*

---

## 7. Application Examples

### Website Header
- Background: Pure White
- Logo (horizontal) left-aligned
- Navigation links in Montserrat 13px (600), uppercase, 0.05em spacing
- Cart icon in Fairway Green
- Optional: Gold accent bar beneath header (2px height)

### Product Cards
- Image area (4:3 ratio) with subtle drop shadow
- Product name in H4 (Playfair Display, 22px)
- Price in Montserrat Semi-Bold, Fairway Green
- "Add to Cart" button in Fairway Green

### Hero Section
- Full-width background image (see hero images)
- Overlay: gradient from dark green (left) to transparent (right)
- Headline in white Playfair Display (48-64px)
- Subtitle in Montserrat Light (20-24px), white
- CTA button: Elite Gold fill, white text

---

## 8. File Inventory

| Asset | Location |
|-------|----------|
| Primary Logo (SVG) | `svg/logo.svg` |
| Icon Mark (SVG) | `svg/logo-icon.svg` |
| Favicon (SVG) | `svg/favicon.svg` |
| Premium Quality Badge | `svg/badge-premium.svg` |
| Free Shipping Badge | `svg/badge-shipping.svg` |
| Satisfaction Guarantee Badge | `svg/badge-guarantee.svg` |
| Hero Banner Image | `heroes/hero-banner.png` |
| Golf Simulator Hero | `heroes/simulator-hero.png` |
| Product Background | `heroes/product-bg.png` |
| Product Placeholder (Driver) | `placeholders/product-driver.png` |
| Product Placeholder (Putters) | `placeholders/product-putter.png` |
| Product Placeholder (Simulator) | `placeholders/product-simulator.png` |
| Product Placeholder (Launch Monitor) | `placeholders/product-launch-monitor.png` |
| Product Placeholder (Turf) | `placeholders/product-turf.png` |
| Product Placeholder (Impact Screen) | `placeholders/product-impact-screen.png` |

---

*These brand guidelines serve as the definitive reference for all Fairway Elite visual communications. For questions, contact the Brand Designer.*