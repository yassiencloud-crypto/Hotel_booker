# Hotel Booking Web Page Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Airbnb's visual warmth and Booking.com's functional clarity. Hospitality design prioritizes trust, visual appeal, and effortless booking flow.

## Typography System
- **Headings**: Modern sans-serif (Inter, Plus Jakarta Sans, or Poppins via Google Fonts)
  - H1: 3xl to 5xl (hotel name, hero headline)
  - H2: 2xl to 3xl (section headers)
  - H3: xl to 2xl (room cards, confirmation)
- **Body**: Same font family, regular weight
  - Base: text-base to text-lg
  - Small: text-sm (labels, secondary info)
- **Weights**: 400 (regular), 600 (semibold for emphasis), 700 (bold for CTAs)

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, and 24
- Consistent padding: p-4 to p-8 for cards, p-6 for form sections
- Vertical rhythm: space-y-6 for form fields, space-y-12 between major sections
- Container max-width: max-w-7xl with mx-auto centering
- Section padding: py-12 to py-24 for desktop, py-8 to py-16 for mobile

## Page Structure

### Header (Fixed/Sticky)
- Full-width with max-w-7xl inner container
- Hotel name/logo (left), navigation links (right)
- Navigation: Home, Rooms, Amenities, Contact
- Height: h-16 to h-20
- Use backdrop-blur effect for elegance

### Hero Section
- Full viewport height (min-h-screen or 80vh)
- Large background image showing hotel exterior/luxury room
- Centered headline + subheadline overlay with backdrop-blur card
- Primary CTA: "Check Availability" button with blurred background
- Image description: Luxurious hotel exterior at golden hour or upscale hotel room with natural lighting

### Booking Form Section
- Centered card layout (max-w-4xl)
- Grid layout for form fields:
  - Desktop: 2-column grid (check-in/check-out side by side)
  - Mobile: Single column stack
- Form field spacing: gap-6
- Generous padding: p-8 to p-12
- Elevated card with shadow-xl
- Labels above inputs with mb-2
- Input height: h-12 to h-14 for touch-friendly interaction
- "Book Now" button: Full-width on mobile, auto-width centered on desktop

### Available Rooms / Confirmation Section
- Card-based layout using CSS Grid
- Desktop: 3-column grid (grid-cols-3)
- Tablet: 2-column (grid-cols-2)
- Mobile: Single column
- Room cards include:
  - Room image (aspect-ratio-16/9)
  - Room type heading
  - Amenities list with icons (Wi-Fi, TV, AC, etc.)
  - Price per night (prominent typography)
  - "Select Room" button
- Confirmation message: Centered card with checkmark icon, booking summary details

### Footer
- Multi-column layout (3-4 columns on desktop)
- Hotel contact info, quick links, social media icons, newsletter signup
- Subtle divider above copyright text
- Padding: py-12 to py-16

## Component Library

### Form Inputs
- Rounded corners: rounded-lg
- Border: 2px solid, focus state with ring
- Padding: px-4 py-3
- Date pickers: Native HTML5 with custom styling
- Dropdown selects: Custom-styled with chevron icon

### Buttons
- Primary CTA: px-8 py-3, rounded-lg, font-semibold
- Secondary: outlined variant with transparent background
- Hover: Slight scale transform (scale-105), no color change needed

### Cards
- Rounded: rounded-xl
- Shadow: shadow-lg on default, shadow-xl on hover
- Padding: p-6 to p-8
- Smooth transitions on all interactive elements

### Icons
- Use Heroicons (via CDN) for UI elements
- Icon size: w-5 h-5 for inline, w-6 h-6 for standalone
- Amenity icons in room cards, form validation icons, navigation icons

## Responsive Breakpoints
- Mobile: Base (< 768px) - single column, stacked navigation
- Tablet: md (768px+) - 2-column grids, horizontal navigation
- Desktop: lg (1024px+) - 3-column grids, full layout
- Wide: xl (1280px+) - max-width constraints engage

## Images
1. **Hero Image**: Full-width luxury hotel exterior or elegant lobby, high-quality photography showing sophistication and comfort
2. **Room Cards**: Each room type needs representative image (Standard, Deluxe, Suite) showing well-lit interiors with visible amenities
3. **Background Accents**: Subtle texture or pattern for section backgrounds (optional decorative element)

All images should convey luxury, cleanliness, and comfort through professional photography with warm, inviting tones.

## Accessibility
- All form inputs have associated labels
- Sufficient contrast for text readability
- Focus states clearly visible on all interactive elements
- Error messages display inline with form fields
- ARIA labels for icon-only buttons

## Animations
Use sparingly and purposefully:
- Smooth page transitions on scroll (fade-in for room cards)
- Button hover scale (transform duration-200)
- Form validation feedback (shake animation for errors)
- Success confirmation (subtle checkmark animation)