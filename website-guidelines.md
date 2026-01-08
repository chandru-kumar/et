# Website Guidelines

Website to sell a trading indicator built in TradingView application

## Website Features

One Indicator for all markets - Crypto, Stocks, Future, Commodities

## Website Design

- Modern and clean design
- Easy to navigate
- Easy to use
- Easy to understand
- Easy to buy
- Light and Dark mode
- Unified Header (Navbar merges seamlessly with Hero)
- Dribbble Aesthetic (3D Perspective, Floating Elements)

## Design System

### Typography
- **Font Family**: `Inter` (Professional, clean, energetic)

### Color Palette used in Hero
- **Background**: `#0B0F19` (Deep Blue/Black)
- **Primary**: `#3B82F6` (Vibrant Blue)
- **Secondary**: `#8B5CF6` (Purple)
- **Accent**: `#F472B6` (Pink)

### Gradients
- **Hero Background**: `linear-gradient(to bottom, #0B0F19, #111827)`
- **Glow Effects**: `conic-gradient(from 180deg at 50% 50%, #2a8af6 0deg, #a853ba 180deg, #e92a67 360deg)`
- **Text Gradient**: `bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400`

## Technical Implementation Details
This project uses a "Utility-First" approach with Tailwind CSS to create a premium, high-performance UI.

### 1. 3D & Perspective
To achieve the "Dribbble-style" tilted interface without heavy WebGL libraries:
-   **Container**: `perspective-1000` (Creates the 3D space depth).
-   **Element**: `rotate-x-12` (Tilts the card back).
-   **Interaction**: `transform transition-transform duration-700 hover:scale-[1.02]` (Smooth lift on hover).

### 2. Glassmorphism System
Premium glass effect using native CSS backdrop filters:
-   **Light Mode**: `bg-white/40 backdrop-blur-xl border-white/20`
-   **Dark Mode**: `dark:bg-gray-900/40 dark:backdrop-blur-xl dark:border-white/10`
-   *Tip*: Always use a slight white border opacity to define edges against complex backgrounds.

### 3. Animation Utilities
Custom keyframes are defined in `tailwind.config` or `style.css`:
-   **`animate-blob`**: Moves background gradients in a slow, infinite triangular path.
-   **`animate-float`**: Bobbing motion (`translateY`) for floating cards.
-   **`animate-fade-in-up`**: Entry animation for text elements (`opacity: 0 -> 1`, `translateY: 20px -> 0`).



