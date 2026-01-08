# Website Sections

## Sections needed
1. Navigation Bar 
2. Hero Section
3. Features
4. How It Works
5. Pricing
6. Footer


## Navigation Bar
1. Navigation Bar at top of the page should have links to all sections.
3. **Mobile Responsiveness**: Includes a hamburger menu (`#mobile-menu-btn`) that toggles a dropdown menu (`#mobile-menu`) on smaller screens.

## Hero Section
**Status**: Implemented (Dribbble Style 3D Overhaul)

- **Layout**: Center-aligned content with a large 3D visual anchor.
- **Background**: Deep gradient (Black/Dark Blue) with animated blobs (`animate-blob`) and a noise overlay (`bg-noise`).
- **Typography**:
    -   Badge: "New Version 2.0 Live" (Glass capsule with pulsing dot).
    -   Headline: "Master the Markets / With Absolute Precision" (Gradient text).
    -   Subhead: "One indicator for all markets..." (Max-width 2xl).
- **Visuals (The "Wow" Factor)**:
    -   **3D Dashboard**: A central trading card tilted in 3D space (`perspective-1000`, `rotate-x-12`). **Hidden on Mobile** (< md breakpoints) to reduce clutter.
    -   **Floating Signals**: "Strong Buy" (Bottom Left) and "Take Profit" (Top Right) glass cards floating with CSS keyframes (`animate-float`). **Hidden on Mobile**.
    -   **Static Data**: Bitcoin price fixed at $100,000.00 for visual consistency.
- **CTAs**: "Get Instant Access" (Primary, Glow effect) and "See How It Works" (Secondary, Glass).

- **CTAs**: "Get Instant Access" (Primary, Glow effect) and "See How It Works" (Secondary, Glass).

### Implementation Reference
-   **Structure**: `index.html` > `<header>`
-   **Logic**: `js/script.js` (Currently empty as data is static).
-   **Style**: Tailwind CSS + Custom CSS in `css/style.css` (for delays).


## How It Works Section
**Status**: Implemented

- **Layout**: Split 2-column grid (Left: Steps, Right: Chart Visual).
- **Steps**: 3-step card design with icons and numeric badges (1. Add to Chart, 2. Get Signals, 3. Profit).
- **Visuals**:
    -   **Card Animation**: Elegant **rotating border glow** effect on hover using conic gradients and masking for a "running light" feel.
    -   **Custom SVG Chart**: A hand-coded vector chart mimicking a "Cloud Ribbon" indicator.
    -   **Trend Ribbons**: Dynamic area fills that transition from **Orange (Bullish)** to **Purple (Bearish)**.
        -   *Note*: The first Orange ribbon is extended to connect seamlessly with the Purple ribbon.
    -   **Signals**: "BUY" (Orange) and "SELL" (Purple) pulsing markers.
    -   **Interactive**: Hover effects on steps and scanning scanline effect on the chart.
    -   **Background**: Subtle background gradients to separate it from the Hero.

## Pricing Section
**Status**: Implemented

- **Layout**: 3-Column Grid (responsive: 1 column on mobile).
- **Design Aesthetic**: "Purple Lift" Inspired Dark Glassmorphism.
    -   **Card Style**: Deep dark backgrounds (`bg-[#0f1423]` or `bg-gray-900`) with ambient glow blobs positioned at the top-left of each card.
    -   **Borders**: Subtle `white/5` or colored borders depending on the plan.
- **Plans**:
    1.  **Monthly ($29/mo)**: "Starter" entry point. White/Dark card.
    2.  **Yearly Pro ($299/yr)**: **Most Popular** (Badge). Features a distinct dark blue/purple gradient style, "2 Months Free" tag, and glowing border.
    3.  **Lifetime ($2,000)**: One-time payment. Premium purple theme styling.
- **Visuals**: Simple SVG icons for each plan, large price typography, and full-width gradient buttons.

## Crypto Payment Section
**Status**: Implemented

- **Goal**: Facilitate seamless crypto payments via ETH on Base Network.
- **Visuals**:
    -   **Base Green/Blue Theme**: Highlights the preferred network to distinguish from other chains.
    -   **Glassmorphism Wallet Card**: A central interface resembling a DeFi wallet.
        -   **QR Code**: Real generated image (`assets/images/eth-base-qr.jpg`) for the specific wallet address.
        -   **Network Badge**: Prominent "Base Chain (L2)" indicator.
- **Interactions**:
    -   **Copy-to-Clipboard**: Clicking the address box instantly copies the address and provides visual feedback (Green border + Check icon).
    -   **Visual Warning**: Red text alerting users to only use the Base network.

## FAQ Section
**Status**: Pending

- **Content**: Addressing common questions (Win rate, Beginners, Payments).
- **Design**: Vertical Accordion list.
    -   **Items**: Glassmorphism cards that expand on click.
    -   **Typography**: Clear questions with readable, slightly muted answers.
    -   **Animation**: Smooth height transition on toggle.

## Footer
**Status**: Completed

- **Layout**: 4-Column Grid (Brand, Product, Resources, Legal).
- **Brand Column**: Logo, Tagline, Social Media Icons.
- **Links**: Navigation to page sections and placeholders for external resources.
- **Bottom Bar**: Copyright text and a "Back to Top" floating button.
- **Style**: Consistent dark theme (`bg-[#0B0F19]`) with gray text and hover effects.
