# Design Guidelines: Online Course Platform

## Design Approach

**Reference-Based Strategy**: Draw inspiration from leading education platforms (Udemy, Coursera, Skillshare) combined with modern e-commerce principles. This approach prioritizes visual course presentation, mentor credibility, and seamless browsing experience.

**Key Principles**:
- Course-first visual hierarchy with prominent imagery
- Trust-building through mentor visibility and credentials
- Clear information architecture for easy course discovery
- Professional yet approachable aesthetic

## Typography System

**Font Stack**: 
- Primary: Inter or DM Sans (Google Fonts) - clean, modern readability
- Accent: Optional Merriweather for mentor bios (adds warmth)

**Hierarchy**:
- Hero Headlines: text-5xl to text-6xl, font-bold
- Section Titles: text-3xl to text-4xl, font-semibold
- Course Titles: text-xl to text-2xl, font-semibold
- Body Text: text-base to text-lg, font-normal
- Metadata (duration, level): text-sm, font-medium
- Mentor Names: text-lg, font-semibold

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card spacing: p-6
- Content gaps: gap-6 to gap-8
- Container max-width: max-w-7xl

**Grid Patterns**:
- Course cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Featured courses: grid-cols-1 lg:grid-cols-2 (larger cards)
- Mentor highlights: grid-cols-1 md:grid-cols-3 lg:grid-cols-4

## Component Library

### Navigation
**Header**: Sticky top navigation with platform logo, category dropdown, search bar, and account/cart icons. Height: h-20. Search should be prominent with icon prefix (Font Awesome or Heroicons).

### Hero Section
Full-width hero (h-[500px] to h-[600px]) with compelling course imagery. Overlay contains:
- Bold headline about learning opportunity
- Short value proposition (1-2 lines)
- Primary CTA button with blurred background (backdrop-blur-md bg-white/20)
- Trust indicators: "X+ Active Students" or "X+ Courses Available"

### Course Cards
Elevated cards (shadow-lg) with:
- Course thumbnail image (16:9 ratio, rounded-t-lg)
- Course title and short description
- Mentor name with small avatar (w-8 h-8)
- Metadata row: Duration icon + text, Level badge, Price
- Bottom CTA: "Ver Detalhes" or "Comprar Agora"
- Hover state: subtle lift (hover:scale-[1.02] transition)

### Mentor Profile Cards
Circular avatar (w-32 h-32) centered above:
- Mentor name
- Specialization/title
- Star rating with review count
- "X Cursos" count
- Brief bio snippet (2-3 lines)
- "Ver Perfil" link

### Course Detail Page Layout
Two-column split (lg:grid-cols-3):
- Left column (col-span-2): Course hero image, full description, curriculum outline (accordion-style sections), mentor bio section
- Right column (col-span-1): Sticky purchase card with price, CTA, course highlights (includes, duration, level, language), share buttons

### Category Filters
Horizontal pill-style filters (inline-flex gap-2) with:
- Active state indicator
- Icon prefix for each category
- Responsive: scrollable on mobile

### Search & Discovery
Prominent search bar in header (w-full max-w-md) with:
- Search icon prefix
- Placeholder: "Buscar cursos, mentores..."
- Autocomplete dropdown showing recent/popular courses

### Footer
Multi-column layout (grid-cols-2 md:grid-cols-4):
- Platform info and social links
- Course categories quick links
- About/Support links
- Newsletter signup form
- Trust badges (payment methods, certifications)

## Images

**Required Images**:
1. **Hero Section**: Large inspiring image showing diverse students learning or professional setting (1920x600px minimum). Should convey accessibility and achievement.

2. **Course Thumbnails**: High-quality representative images for each course (800x450px). Should show course topic visually (e.g., laptop for tech courses, books for academic).

3. **Mentor Avatars**: Professional headshots (400x400px minimum), circular crop. Authentic, approachable photos.

4. **Course Detail Hero**: Larger, more detailed image related to course content (1200x500px).

5. **Trust Section**: Optional images showing student success, certification examples, or learning environment.

## Interaction Patterns

**Card Interactions**: Gentle scale on hover (scale-[1.02]), smooth transitions (transition-all duration-300)

**CTAs**: Primary buttons use consistent padding (px-8 py-3), rounded-lg corners. Secondary actions use outline style.

**Loading States**: Skeleton screens for course cards during data fetch, shimmer effect for progressive loading

**Modals**: Course preview videos in centered modal (max-w-4xl), backdrop blur with close button

## Page Structures

**Homepage**:
1. Hero with main value proposition
2. Featured courses (2-4 highlighted courses)
3. Course categories grid
4. Top mentors showcase (4-6 profiles)
5. Student testimonials (carousel)
6. All courses catalog with filters
7. Newsletter/CTA section

**Course Detail Page**:
- Full-width course hero image
- Two-column layout with content + purchase sidebar
- Mentor profile section
- Related courses carousel

**Mentor Profile Page**:
- Header with large avatar, name, credentials
- Stats row (students taught, courses, rating)
- Bio section
- Grid of mentor's courses
- Student reviews section

## Accessibility

- Icon library: Heroicons (via CDN) for consistent iconography
- Form inputs: Consistent h-12 height, border-2, rounded-lg, focus:ring states
- Touch targets: Minimum 44x44px for all interactive elements
- Labels: Always visible, never placeholder-only
- Keyboard navigation: Full support for all interactive elements
- ARIA labels on icon-only buttons