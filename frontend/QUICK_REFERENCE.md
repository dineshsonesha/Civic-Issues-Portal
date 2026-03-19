# Quick Reference: Government Portal Styling

## 🎨 COLOR PALETTE

### Primary
- **Dark Blue**: `#0B3D91` or `bg-blue-900` 
- **Light Blue**: `#2E5EBD` or `bg-blue-700`
- **Background**: `#F9F9F9` or `bg-neutral-50`

### Status Badges
```
Pending:      badge-pending      (orange)
In Progress:  badge-in-progress  (blue)
Resolved:     badge-resolved     (green)
Rejected:     badge-rejected     (red)
```

## 🔘 BUTTONS

```jsx
{/* Primary Action */}
<button className="btn-primary">Submit</button>

{/* Secondary */}
<button className="btn-secondary">Cancel</button>

{/* Success/Confirm */}
<button className="btn-success">Confirm</button>

{/* Danger/Delete */}
<button className="btn-danger">Delete</button>

{/* Accent/Alternative */}
<button className="btn-accent">Learn More</button>
```

## 📊 CARDS & DATA

```jsx
{/* Simple Card */}
<div className="card-base p-6">
  <h3>Card Title</h3>
  <p>Content</p>
</div>

{/* Hoverable Card */}
<div className="card-hover p-6">
  <h3>Click Card</h3>
</div>

{/* Stat Card */}
<DataCard
  title="Total Issues"
  value={1234}
  color="blue"
  icon={AlertCircle}
/>
```

## 📑 PAGE STRUCTURE

```jsx
<div className="space-y-12">
  {/* Hero */}
  <section className="gov-gradient rounded-xl text-white px-8 py-12">
    <h1 className="text-5xl font-bold">Title</h1>
    <p className="text-blue-100 mt-4">Subtitle</p>
  </section>

  {/* Section */}
  <section>
    <SectionHeader title="Section" subtitle="Details" />
    <div className="grid-responsive">
      {/* 4 col desktop, 2 tablet, 1 mobile */}
    </div>
  </section>

  {/* Alternate Background */}
  <section className="bg-neutral-100 rounded-xl py-12 px-4">
    <SectionHeader title="..." />
    {/* Content */}
  </section>
</div>
```

## 🏷️ BADGES

```jsx
{/* Status  */}
<Badge variant="pending">Pending</Badge>
<Badge variant="in_progress">In Progress</Badge>
<Badge variant="resolved">Resolved</Badge>
<Badge variant="rejected">Rejected</Badge>

{/* Custom Info */}
<Badge variant="info">Information</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
```

## 📝 FORMS

```jsx
{/* Label + Input */}
<label className="block text-sm font-medium text-neutral-900 mb-2">
  Field Label
</label>
<input
  type="text"
  className="input-base"
  placeholder="Enter value..."
/>

{/* Checkbox */}
<label className="flex items-center gap-2 cursor-pointer">
  <input type="checkbox" className="w-4 h-4" />
  <span className="text-sm text-neutral-900">Agreement</span>
</label>

{/* Select */}  
<select className="input-base">
  <option>Choose...</option>
  <option>Option 1</option>
</select>
```

## 📱 RESPONSIVE LAYOUTS

```jsx
{/* 4 columns desktop, 2 tablet, 1 mobile */}
<div className="grid-responsive">
  <div>Item</div>
</div>

{/* Custom grids */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* 1 col mobile, 2 tablet, 3 desktop */}
</div>

{/* Full width on mobile, contained on desktop */}
<section className="section-container">
  {/* Content */}
</section>
```

## 🔔 ALERTS

```jsx
<Alert type="info" title="Note" message="Information text" />
<Alert type="success" title="Done" message="Operation successful" />
<Alert type="warning" title="Caution" message="Warning message" />
<Alert type="error" title="Error" message="Error message" />
```

## ⚙️ EMPTY STATES

```jsx
<EmptyState
  icon={AlertCircle}
  title="No Data"
  description="No items found"
  action={<button className="btn-primary">Create New</button>}
/>
```

## 🎭 ANIMATIONS

```jsx
{/* Slide down (notifications) */}
<div className="animate-slide-down">
  Content fades in from top
</div>

{/* Slide up (modals) */}
<div className="animate-slide-up">
  Content fades in from bottom
</div>

{/* Loading pulse */}
<div className="pulse-loading h-20 w-full rounded" />
```

## 📊 TABLES

```jsx
<Table
  headers={["Title", "Status", "Date"]}
  rows={[
    ["Issue #1", <Badge variant="pending">Pending</Badge>, "Mar 20"],
    ["Issue #2", <Badge variant="resolved">Resolved</Badge>, "Mar 19"],
  ]}
/>
```

## 🏗️ COMMON PATTERNS

### Filter + Content
```jsx
<div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
  {/* Sidebar with filters */}
  <aside className="sticky top-20 h-fit">
    {/* Filter controls */}
  </aside>
  
  {/* Main content */}
  <section>
    {/* Results */}
  </section>
</div>
```

### Hero + Grid
```jsx
<section className="gov-gradient rounded-xl text-white p-12 mb-12">
  <h1>Title</h1>
</section>

<div className="grid-responsive">
  {/* Content cards */}
</div>
```

### Section with Divider
```jsx
<div className="divider-gov mb-8"></div>
<SectionHeader title="Section" />
<div className="grid-responsive">
  {/* Items */}
</div>
```

## 🔑 ICON USAGE

Import icons from `lucide-react`:
```jsx
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  Filter,
  MapPin,
  Search,
  TrendingUp,
  User,
  LogOut
} from "lucide-react";

// Use as React components
<Bell size={18} /> // 18px size
```

## 💡 BEST PRACTICES

✅ **DO:**
- Use `section-container` for page width
- Use `SectionHeader` for headings
- Use `card-hover` for clickable cards
- Use `grid-responsive` for multi-column layouts
- Use consistent spacing (gap-6)
- Use Tailwind's color system (not hex)

❌ **DON'T:**
- Mix light and dark themes
- Use custom colors (stick to gov theme)
- Forget responsive prefixes (md:, lg:, etc)
- Nest too many containers
- Use margin when gap works
- Add unnecessary animations

## 📦 IMPORTS TEMPLATE

Add to every page:
```jsx
import { [IconNames] } from "lucide-react";
import { SectionHeader, EmptyState, DataCard } from "../components/ui/DataCard";
import { Badge } from "../components/ui/Badge";
import { Link } from "react-router-dom";
```

---

**Keep this reference handy when building pages! 🎨**
