# Design Guidelines: Car Window Tint Recommendation App

## Design Approach

**Selected Approach**: Design System (Material Design) with custom automotive-focused components

**Justification**: This utility-focused application prioritizes clarity, usability, and data visualization. Material Design provides strong visual feedback systems ideal for interactive tools while allowing customization for the automotive domain.

**Key Design Principles**:
- Clarity over decoration - every element serves the user's decision-making process
- Progressive disclosure - reveal complexity as users need it
- Visual accuracy - tint previews must feel realistic and trustworthy
- Responsive hierarchy - adapt seamlessly from mobile to desktop experiences

---

## Typography

**Font System**: 
- Primary: Inter (via Google Fonts CDN)
- Headings: 600-700 weight, tight letter-spacing (-0.02em)
- Body: 400-500 weight, comfortable line-height (1.6)
- Data/Numbers: 500-600 weight, tabular-nums for alignment

**Scale**:
- Hero headings: text-4xl to text-6xl
- Section headings: text-2xl to text-3xl
- Subsection headings: text-lg to text-xl
- Body text: text-base
- Labels/captions: text-sm
- Legal disclaimers: text-xs

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, and 24
- Tight spacing: p-2, gap-2 (within components)
- Standard spacing: p-4, gap-4, m-6 (between related elements)
- Section padding: p-8, py-12, py-16 (major sections)
- Generous spacing: p-16, py-24 (page-level separation)

**Container Strategy**:
- App shell: max-w-7xl mx-auto px-4
- Questionnaire/forms: max-w-2xl mx-auto
- Comparison views: max-w-6xl to accommodate side-by-side layouts
- Educational content: max-w-prose for readability

**Grid Patterns**:
- Mobile: Single column (grid-cols-1)
- Tablet: 2-column for comparisons (md:grid-cols-2)
- Desktop: Up to 3-column for feature cards (lg:grid-cols-3)

---

## Component Library

### Navigation
- Sticky header with app logo, navigation links (How It Works, Legal Info, About)
- Mobile: Hamburger menu with slide-out drawer
- Desktop: Horizontal nav with clear hierarchy
- Include progress indicator for multi-step questionnaire

### Interactive Questionnaire
- Card-based question containers with generous padding (p-6 to p-8)
- Single-select and multi-select options using custom radio/checkbox styling
- Slider components for preference intensity (e.g., privacy needs 1-10)
- Location input with autocomplete dropdown
- Clear "Next" and "Back" navigation buttons
- Progress bar showing completion percentage

### Tint Visualization Components
**Primary Preview**: 
- Car silhouette with adjustable window sections
- Real-time tint overlay responding to slider adjustments
- Percentage indicator prominently displayed
- VLT (Visible Light Transmission) value shown alongside

**Comparison Tool**:
- Split-screen layout (2-3 tint options side-by-side)
- Synchronized car mockups
- Labels clearly showing percentage for each option
- Toggle between front/side/rear window views

**Slider Control**:
- Large, easy-to-grab handle (min-w-6 h-6)
- Percentage markers at legal thresholds
- Visual indicator for recommended range
- Haptic-feeling interaction (smooth but purposeful)

### Legal Information Display
- Accordion-style state selector
- Card layout showing legal limits per window position
- Warning badges for illegal percentages
- "Your Selection" vs "Legal Limit" comparison view
- Disclaimer text in smaller type (text-xs) with link to official sources

### Educational Content
- Expandable cards explaining tint benefits (UV protection, heat reduction, privacy, glare reduction)
- Icon + title + description pattern (icons from Heroicons via CDN)
- Infographic-style VLT explanation with visual examples
- "Did You Know" callout boxes with interesting facts

### Results & Recommendation Card
- Hero-style recommendation with large percentage display
- Breakdown showing why this recommendation (privacy: 70%, heat: 80%, etc.)
- Visual preview of recommended tint
- CTA buttons: "Get Quote from Installer" and "Adjust Preferences"
- Print/share functionality

### Forms & Inputs
- Floating labels for text inputs
- Clear error states with helper text
- Location autocomplete with map preview
- Dropdown selects with search capability for long lists
- Consistent border-radius (rounded-lg) across all inputs

---

## Animations

**Minimal, Purposeful Motion**:
- Questionnaire transitions: Subtle slide-in for new questions (transition-transform duration-300)
- Tint slider: Smooth opacity change on window mockup (transition-opacity duration-200)
- Accordion expand/collapse: Height transition with ease-in-out
- Button hovers: Simple scale (hover:scale-105) or subtle shadow increase
- NO parallax, NO scroll-triggered animations, NO auto-playing carousels

---

## Images

**Hero Section**: 
Large hero image showing luxury car with professionally tinted windows, shot from 3/4 angle highlighting side windows. Image should convey quality and professionalism. Overlay with semi-transparent gradient for text readability. Buttons on image should have backdrop-blur-md with semi-transparent backgrounds.

**Car Mockup Illustrations**:
Use simple, clean SVG car silhouettes (side view) for tint visualization. These should be vector graphics, not photos, for crisp rendering at any size and easy tint overlay manipulation.

**Educational Section Images**:
- UV protection: Diagram showing sun rays being blocked
- Heat reduction: Thermal imagery concept
- Privacy: Abstract representation of privacy levels
These can be icons or simple illustrations, not photographs.

**Installer/Quote Section**:
Photo of professional installer working on car window, conveying trust and expertise.

---

## Accessibility

- ARIA labels for all interactive tint controls
- Keyboard navigation through entire questionnaire flow
- Focus states clearly visible (ring-2 ring-offset-2)
- Color contrast ratios minimum 4.5:1 for all text
- Screen reader announcements for tint percentage changes
- Alternative text descriptions for all car mockup states

---

## Page Structure

1. **Hero Section**: App name, value proposition, "Get Started" CTA with hero image backdrop
2. **How It Works**: 3-card explanation of the process (Answer Questions → See Recommendations → Find Installer)
3. **Interactive Tool Section**: Primary questionnaire and visualization area
4. **Legal Information**: State-by-state regulations (initially collapsed, searchable)
5. **Educational Content**: Tint benefits, VLT explanation, FAQ
6. **Footer**: Links to privacy policy, terms, contact, and installer partner information

This comprehensive design balances automotive professionalism with approachable usability, creating a trustworthy tool that guides users confidently through their tint selection decision.