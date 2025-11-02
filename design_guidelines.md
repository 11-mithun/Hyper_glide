# IAF S.T.A.R. Command (Project Hyperion 2.0) - Design Guidelines

## Design Philosophy

**Theme**: Next-Generation Holographic Military Command Interface  
**Aesthetic**: Dark futuristic tactical operations center with advanced glassmorphism, holographic effects, and real-time data visualization  
**Core Principle**: Create an immersive, high-stakes command center experience that conveys authority, precision, and cutting-edge military technology

---

## Typography System

### Primary Fonts
- **Headings/UI Elements**: Orbitron or Share Tech Mono (via Google Fonts CDN)
  - Module titles: 24px-32px, weight 700
  - Section headers: 18px-22px, weight 600
  - Button labels: 14px-16px, weight 500, uppercase, letter-spacing: 0.1em

- **Body/Data Text**: Inter or Roboto
  - Data readouts: 14px-16px, weight 400
  - Descriptions: 13px-15px, weight 400
  - Small labels: 11px-13px, weight 500

### Text Colors
- Primary data: #E0E0E0 (high contrast on dark)
- Secondary text: #A0A0A0
- Critical alerts: #FF4444
- Success states: #00FF88
- Warning states: #FFB800

---

## Color Palette & Visual Treatment

### Base Colors (Backgrounds)
- Primary background: #0A0E1A (deep space blue-black)
- Secondary background: #131826 (slightly lighter panels)
- Tertiary background: #1A2332 (elevated surfaces)

### Accent Colors (Functional)
- Operational/Active: #00D9FF (cyan)
- Warning/Attention: #FFB800 (amber)
- Critical/Alert: #FF4444 (red)
- Success/Confirmed: #00FF88 (green)
- Intelligence/Intel: #9D4EDD (purple)
- Neutral/Standby: #6C757D (gray)

### Map-Specific Colors
- Friendly assets: #00D9FF (cyan glow)
- Hostile threats: #FF4444 (red pulse)
- Unknown/Unidentified: #FFB800 (amber)
- Supply routes (healthy): #00FF88
- Supply routes (strained): #FFB800
- Supply routes (critical): #FF4444
- Jamming zones: Semi-transparent #FF4444 with pulsing border
- Virtual decoys: #00D9FF with glitch effect

---

## Layout System

### Spacing Units (Tailwind)
Use consistent spacing: **4, 6, 8, 12, 16, 20, 24 units**
- Component padding: p-6 or p-8
- Section spacing: gap-8 or gap-12
- Tight groupings: gap-4
- Panel margins: m-4 or m-6

### Grid Structure
- Main view: Edge-to-edge map (100vw, 100vh)
- Overlay panels: Positioned absolutely over map
- Top bar: h-16, full width, fixed
- Left sidebar: w-20 (collapsed icons) or w-80 (expanded)
- Right sidebar: w-96 (when active)

---

## Component Design System

### Glassmorphism Panels
All floating UI elements use glassmorphism:
```
Background: rgba(26, 35, 50, 0.7)
Backdrop-filter: blur(12px)
Border: 1px solid rgba(255, 255, 255, 0.1)
Box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4)
```

### Holographic Effects
- **Scanline Overlay**: Subtle repeating horizontal lines (2px spacing, 1px height, opacity 0.03)
- **Gradient Borders**: Animated gradient borders on focus/hover (cyan to purple)
- **Glow Effects**: Box-shadow with colored glow matching accent colors
- **Particle Effects**: Subtle floating particles in backgrounds (use CSS animations or canvas)

### Buttons
- **Primary Action**: Solid cyan (#00D9FF) background, uppercase text, px-6 py-3, rounded-md, glowing border on hover
- **Secondary Action**: Transparent with cyan border, same padding, fills with cyan on hover
- **Danger Action**: Red (#FF4444) background, same treatment
- **Glassmorphism buttons over images**: Backdrop-blur background, no hover color change, only glow intensity increase

### Cards/Data Panels
- Glassmorphism background (as defined above)
- Rounded corners: rounded-lg (8px)
- Internal padding: p-6
- Subtle top border accent (2px, accent color)
- Hover state: Slight scale (1.02) with Framer Motion

### Forms & Inputs
- Dark input backgrounds: #1A2332
- Cyan focus borders (#00D9FF, 2px)
- Floating labels (Framer Motion animate up on focus)
- Monospace font for technical inputs (coordinates, IDs)

---

## Map Interface (deck.gl Central Dashboard)

### Map Canvas
- Full viewport (100vw, 100vh)
- 3D perspective with slight tilt
- Dark base map (satellite imagery with dark filter)
- Elevation data for terrain contours

### Asset Icons & Markers
- **Scale**: Icons scale based on zoom level (8px-24px)
- **Animation**: Gentle pulse on all active assets (1.5s interval)
- **Hover**: Scale to 1.3x, show tooltip after 300ms
- **Selection**: Bright glow, connected line to detail panel
- **Clustering**: Auto-cluster at low zoom, decluster at high zoom

### Map Layers (Toggle System)
Each module changes active layers:
- **Assets Layer**: All 100,000+ units with type-specific icons
- **Logistics Layer**: Supply routes as animated bezier curves
- **Threat Layer**: Red prediction vectors with confidence opacity
- **Cyber Layer**: Network topology graph overlay
- **Air Defense Layer**: SAM coverage as translucent domes
- **Naval Layer**: Maritime zones and patrol patterns

### Map Overlays
- **Top Bar**: Glassmorphism, contains time, budget, alert level, active missions counter
- **Left Sidebar**: Vertical icon navigation (10 modules), collapses to 20px width
- **Right Sidebar**: Slides in from right with asset details, recharts, agent responses

---

## Module-Specific UI

### Command HQ (Default View)
- Clean map with minimal overlays
- Floating "global status" widget (top-right, small)
- Quick-access agent buttons (bottom-left, circular icons)

### Intelligence (S.T.A.R.)
- Chat interface slides from left (w-96)
- ORACLE responses appear as typed text effect
- Map darkens (opacity 0.6) when chat active
- Threat vectors draw with animated stroke

### Planning (O.P.S.)
- Mission planner panel (right side, w-1/3 viewport)
- Drawing tools activate on map (click to place waypoints)
- Asset selection highlights with cyan outline
- Cost estimate panel floats at bottom

### Logistics (L.O.G.I.)
- Supply routes animate as "flowing dots" along paths
- Depot cards float above depot icons (glassmorphism)
- Alert ticker scrolls critical shortages (top of screen)

### Cyber/EW (C.E.R.B.E.R.U.S.)
- Network graph overlay (nodes = bases, edges = connections)
- Cyber-attacks appear as red "lightning" tracers
- Jamming zones pulse outward from center
- Decoy icons have glitch/static effect

---

## Animation Strategy (Framer Motion)

### Page Transitions
- All module changes: Fade out old layer (200ms), fade in new (300ms)
- Sidebar entry: Slide from edge with spring physics
- Modal/panel: Scale from 0.9 to 1 with opacity

### Micro-Interactions
- Button hover: Scale 1.05, glow intensity +50%
- Card hover: Lift effect (translateY: -4px) with shadow increase
- Map icon hover: Pulse expansion with tooltip fade-in
- Data updates: Gentle flash of accent color (200ms)

### Loading States
- Skeleton screens with shimmer effect (gradient animation)
- Agent "thinking" indicator: Rotating holographic ring
- Map loading: Progressive tile reveal

---

## Data Visualization (recharts)

### Chart Styling
- Dark backgrounds matching panel color
- Cyan/green/red color scheme for data series
- Glowing stroke on lines/areas
- Animated entry (animationDuration: 800ms)
- Tooltip with glassmorphism background

### Chart Types Used
- **Line charts**: Budget burn rate, resource consumption over time
- **Bar charts**: Spending by category, agent activity levels
- **Donut/Pie**: Inventory distribution, fleet composition
- **Gauges**: MTBF readiness, fuel levels, budget remaining

---

## Accessibility & Responsiveness

### Responsive Breakpoints
- Desktop primary: 1920px+ (optimal)
- Laptop: 1366px-1919px (compact sidebars)
- Tablet: Not primary target, but maintain readability
- Mobile: Map-only view with bottom drawer for controls

### Contrast & Legibility
- WCAG AA compliance for all text on dark backgrounds
- Icon labels appear on hover for clarity
- Critical alerts use both color AND icons
- Focus states clearly visible (cyan outline, 2px)

---

## Images & Media

### No Hero Images
This is a command interface, not a marketing site. No traditional hero sections.

### Iconography
- Use **lucide-react** icon library (CDN)
- Custom military icons (planes, ships, tanks) as SVG sprites
- Size range: 16px-48px depending on context
- All icons should have subtle glow matching their category color

### Map Imagery
- Satellite base map (dark mode style via Mapbox or similar)
- Real-time weather overlay (optional, toggle)
- Day/night cycle shader (gradual lighting changes)

---

## Performance Considerations

### Rendering Optimization
- deck.gl GPU acceleration for 100,000+ points
- WebGL shaders for glow/holographic effects
- Debounced Socket.IO updates (max 60fps)
- Lazy load module components (React.lazy)

### Animation Budget
- Limit simultaneous animations to prevent jank
- Use CSS transforms (GPU-accelerated) over layout properties
- Disable non-critical animations if FPS drops below 30

---

This design system creates an authoritative, immersive military command experience while maintaining usability and performance at massive scale.