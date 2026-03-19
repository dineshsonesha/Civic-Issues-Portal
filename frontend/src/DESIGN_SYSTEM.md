# 🏛️ Government Civic Portal - Complete Design System & Implementation Guide

## Overview
This document provides a complete design system for implementing a professional, government-grade civic complaint portal. The design uses:
- **Primary Color**: Deep Blue (#0B3D91)
- **Accent Colors**: Saffron (#FF9933), Green (#138808)
- **Theme**: Clean, minimal, authoritative government style
- **Framework**: React + Tailwind CSS + shadcn/ui components

---

## 1. COLOR PALETTE & TOKENS

### Core Colors
```css
--color-primary-dark: #0B3D91;        /* Government Blue */
--color-primary-main: #1047A7;
--color-primary-light: #2E5EBD;
--color-accent-saffron: #FF9933;      /* Tricolor */
--color-accent-green: #138808;        /* Tricolor */
--color-accent-red: #D63031;
```

### Status Colors
```css
--color-status-pending: #FFA500;        /* Orange */
--color-status-in-progress: #0B5FDB;    /* Blue */
--color-status-resolved: #05B341;       /* Green */
--color-status-rejected: #D63031;       /* Red */
```

---

## 2. REUSABLE COMPONENTS

### Navigation Bar
- Sticky top with gradient background
- Left: Logo + portal name
- Center: Navigation items with icons
- Right: Notifications + User profile dropdown
- Mobile: Hamburger menu
- Support banner at top

**Use**: `UserNavbar` - used in all public pages via `UserLayout`

### Data Cards (Stats)
Display key metrics with color variants.

```jsx
<DataCard
  title="Total Issues"
  value={123}
  color="blue"
  icon={AlertCircle}
  subtitle="Since year start"
/>
```

Colors: `blue`, `green`, `orange`, `red`

### Status Badges
Show issue/complaint status.

```jsx
<Badge variant="pending">Pending</Badge>
<Badge variant="in_progress">In Progress</Badge>
<Badge variant="resolved">Resolved</Badge>
<Badge variant="rejected">Rejected</Badge>
```

### Buttons
```jsx
<button className="btn-primary">Primary Action</button>
<button className="btn-secondary">Secondary</button>
<button className="btn-accent">Accent</button>
<button className="btn-success">Success</button>
<button className="btn-danger">Danger</button>
```

### Cards
```jsx
<div className="card-base p-6">
  <h3 className="text-xl font-bold">Card Title</h3>
  <p>Card content...</p>
</div>

<div className="card-hover p-6">
  {/* Hover effect enabled */}
</div>
```

### Section Headers
```jsx
<SectionHeader
  title="Recent Issues"
  subtitle="Latest complaints"
  action={<Link>View All →</Link>}
/>
```

### Empty State
```jsx
<EmptyState
  icon={AlertCircle}
  title="No Results"
  description="Try adjusting your filters"
  action={<button>Create New</button>}
/>
```

### Tables
```jsx
<Table
  headers={["Title", "Status", "Date"]}
  rows={data.map(item => [
    item.title,
    <Badge variant={item.status}>{item.status}</Badge>,
    item.date,
  ])}
/>
```

---

## 3. LAYOUT PATTERNS

### Full-Width Section
```jsx
<section className="section-container">
  <SectionHeader title="..." />
  {/* Content */}
</section>
```

### Responsive Grid
```jsx
{/* 4 columns on desktop, 2 on tablet, 1 on mobile */}
<div className="grid-responsive">
  {items.map(item => (
    <DataCard key={item.id} {...item} />
  ))}
</div>

{/* 2 columns on desktop, 1 on mobile */}
<div className="grid-responsive-2">
  {/* Content */}
</div>
```

### Card Grid (for issues)
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {issues.map(issue => (
    <Link key={issue.id} to={`/issue/${issue.id}`} className="card-hover p-6">
      {issue.image_url && (
        <img src={issue.image_url} alt={issue.title} className="h-40 w-full object-cover rounded-lg mb-4" />
      )}
      <h3 className="text-lg font-semibold text-neutral-900">{issue.title}</h3>
      <p className="text-sm text-neutral-600 mt-2">{issue.description}</p>
      <div className="flex gap-2 mt-4">
        <Badge variant={issue.status}>{issue.status}</Badge>
      </div>
    </Link>
  ))}
</div>
```

---

## 4. FORM COMPONENTS

### Input Field
```jsx
<label className="block text-sm font-medium text-neutral-900 mb-2">
  Field Label
</label>
<input
  type="text"
  className="input-base"
  placeholder="Placeholder..."
  required
/>
```

### Textarea
```jsx
<textarea
  className="input-base"
  rows={4}
  placeholder="Describe in detail..."
/>
```

### Select/Dropdown
```jsx
<select className="input-base">
  <option value="">Select option...</option>
  <option value="1">Option 1</option>
</select>
```

### Checkbox
```jsx
<label className="flex items-center gap-2 cursor-pointer">
  <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" />
  <span className="text-sm text-neutral-900">Agreement text</span>
</label>
```

### Form Group
```jsx
<div className="space-y-4">
  <div>
    <label className="block text-sm font-medium mb-2">Field 1</label>
    <input className="input-base" />
  </div>
  <div>
    <label className="block text-sm font-medium mb-2">Field 2</label>
    <input className="input-base" />
  </div>
</div>
```

---

## 5. PAGE STRUCTURE TEMPLATE

### Hero Section
```jsx
<section className="gov-gradient rounded-xl overflow-hidden text-white">
  <div className="px-8 py-12">
    <h1 className="text-4xl md:text-5xl font-bold mb-4">Main Title</h1>
    <p className="text-lg text-blue-100 mb-6">Subtitle/description</p>
    <div className="flex gap-3">
      <Link to="..." className="btn-primary">Primary CTA</Link>
      <Link to="..." className="px-6 py-2.5 rounded-lg bg-white text-blue-900 font-medium hover:bg-blue-50">Secondary CTA</Link>
    </div>
  </div>
</section>
```

### Stats Dashboard
```jsx
<section>
  <SectionHeader title="Statistics" subtitle="Current metrics" />
  <div className="grid-responsive">
    <DataCard title="Total" value={123} color="blue" icon={AlertCircle} />
    <DataCard title="Resolved" value={89} color="green" icon={CheckCircle2} />
    <DataCard title="Pending" value={34} color="orange" icon={Clock} />
  </div>
</section>
```

### Content Section with Background
```jsx
<section className="bg-neutral-100 -mx-4 px-4 py-12 rounded-xl sm:mx-0 sm:px-0">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <SectionHeader title="Section Title" />
    {/* Content */}
  </div>
</section>
```

---

## 6. MODAL/DIALOG PATTERN

```jsx
{isOpen && (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
    <div className="card-base rounded-xl max-w-2xl w-full">
      <div className="flex items-center justify-between p-6 border-b border-neutral-200">
        <h2 className="text-2xl font-bold">Dialog Title</h2>
        <button onClick={onClose} className="text-2xl font-bold text-neutral-400">×</button>
      </div>
      <div className="p-6">
        {/* Content */}
      </div>
      <div className="flex gap-3 justify-end p-6 border-t border-neutral-200">
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn-primary" onClick={onConfirm}>Confirm</button>
      </div>
    </div>
  </div>
)}
```

---

## 7. IMPLEMENTED PAGES

### ✅ HomePage
- Hero section with CTA
- Stats dashboard
- Recent issues grid
- Category selection cards
- Call-to-action section
- Info banners

### ✅ UserNavbar
- Top blue banner with support number
- Sticky navigation
- Mobile-responsive
- Notification dropdown
- User menu

### ✅ UserLayout
- Navbar at top
- Content in max-width container
- Professional footer with links

### ✅ ExplorePageGov
- Search bar with filters
- Filter sidebar (desktop) / toggle (mobile)
- Issues list/grid
- Empty state handling

---

## 8. PAGES TO IMPLEMENT USING PATTERNS

### ReportIssuePage
Use **multi-step form pattern**:
1. Step 1: Issue Details (title, description, category, severity)
2. Step 2: Location (map picker)
3. Step 3: Contact Info (optional)
4. Step 4: Review & Submit

Step indicators at top showing progress.

### IssueDetailPage
```jsx
{/* Hero section with issue image and title */}
{/* Status badge and stats row */}
{/* Issue description section */}
{/* Comments/feedback section */}
{/* Timeline section showing updates */}
{/* Related issues at bottom */}
```

### MyIssuesPage
```jsx
{/* Section header */}
{/* Filter tabs: All, Pending, Resolved */}
{/* Table or card grid of user's issues */}
{/* Empty state if none */}
```

### AdminDashboard
```jsx
{/* Left: Sidebar with nav items */}
{/* Main content area */}
{/* Stats cards row */}
{/* Chart section */}
{/* Recent activity table */}
```

### AdminPages (Users, Issues, Reports)
Use **Table component** with:
- Sortable columns
- Search bar
- Bulk actions
- Pagination

---

## 9. STYLING CLASSES REFERENCE

```css
/* Buttons */
.btn-primary       /* Blue background, white text */
.btn-secondary     /* Light gray background */
.btn-accent        /* Orange background */
.btn-success       /* Green background */
.btn-danger        /* Red background */

/* Cards */
.card-base         /* White background, border, subtle shadow */
.card-hover        /* Card with hover effects */

/* Text */
.section-header-title      /* Large heading */
.section-header-subtitle   /* Gray subheading */

/* Status */
.badge-pending       /* Orange badge */
.badge-in-progress   /* Blue badge */
.badge-resolved      /* Green badge */
.badge-rejected      /* Red badge */

/* Layouts */
.section-container      /* Max-width container with padding */
.grid-responsive        /* 4-col desktop, 2-col tablet, 1-col mobile */
.grid-responsive-2      /* 2-col desktop, 1-col mobile */
.divider-gov           /* Gradient divider (blue-saffron-green) */

/* Forms */
.input-base      /* Styled input/select/textarea */

/* Utils */
.pulse-loading   /* Loading skeleton animation */
.animate-slide-down /* Slide down animation */
.gov-gradient    /* Blue gradient background */
```

---

## 10. RESPONSIVE BREAKPOINTS

Tailwind's responsive prefixes:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

Example:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column mobile, 2 tablet, 3 desktop */}
</div>
```

---

## 11. IMPLEMENTATION CHECKLIST

- [ ] Update LoginPage with government theme
- [ ] Update RegisterPage with government theme
- [ ] Update ReportIssuePage with multi-step form
- [ ] Update IssueDetailPage with timeline
- [ ] Update MyIssuesPage with table
- [ ] Update NotificationsPage
- [ ] Update AboutPage
- [ ] Update ContactPage
- [ ] Update MapViewPage
- [ ] Update AdminDashboard with stats
- [ ] Update AdminPages (Users, Issues, Reports)
- [ ] Test responsiveness on mobile/tablet
- [ ] Optimize images and performance
- [ ] Add loading states
- [ ] Add error boundaries

---

## 12. QUICK COPY-PASTE SNIPPETS

### Import statements to add at top of page file:
```jsx
import { [icon names] } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";
import { DataCard, SectionHeader, EmptyState, Alert } from "../components/ui/DataCard";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
```

### Loading state:
```jsx
{loading ? (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="h-24 pulse-loading rounded-lg" />
    ))}
  </div>
) : (
  /* Content */
)}
```

### Error handling:
```jsx
{error && (
  <Alert type="error" title="Error" message={error} />
)}
```

### Grid layout:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <div key={item.id} className="card-hover p-6">
      {/* Item content */}
    </div>
  ))}
</div>
```

---

This design system ensures consistency across all pages while maintaining professional government portal aesthetics. Every page should feel cohesive, trustworthy, and organized.
