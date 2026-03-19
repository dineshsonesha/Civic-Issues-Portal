# Production-Level Issue Reporting Upgrade Guide

## Overview
This upgrade adds production-level attributes to the civic issue reporting system including:
- **Severity with detailed descriptions** (Low, Medium, High, Critical)
- **Material UI-style Category Selector** with subcategories
- **Issue Frequency Tracking** (First time, Recurring, Chronic)
- **Contact Information** (Optional, with consent tracking)
- **Enhanced Location Picker** with map and reverse geocoding
- **Image Upload** with drag-and-drop and validation
- **Multi-step Form** with review/confirmation step

## Database Migration

### For Existing Databases

Run the migration script to add new columns:

```bash
cd backend
python migrate_db.py
```

### For Fresh Setup

Run the complete database initialization:

```bash
cd backend
mysql -u root -p civic_issue_portal < ../DB.sql
```

## New Database Fields

Added to `issues` table:

| Field | Type | Default | Purpose |
|-------|------|---------|---------|
| `subcategory` | VARCHAR(100) | NULL | Specific issue type within category |
| `frequency` | ENUM | 'first_time' | How often the issue occurs |
| `contact_name` | VARCHAR(100) | NULL | Reporter's name (optional) |
| `contact_phone` | VARCHAR(20) | NULL | Reporter's phone (optional) |
| `contact_email` | VARCHAR(150) | NULL | Reporter's email (optional) |
| `consent_followup` | BOOLEAN | TRUE | Whether to allow follow-up contact |

## Severity Levels

### Low Priority
- **Description**: Minor inconvenience, cosmetic issues, or non-urgent concerns
- **Examples**: Litter, minor graffiti, cosmetic damage
- **SLA**: 72 hours

### Medium Priority
- **Description**: Affects community, inconvenience to multiple users, moderate safety concern
- **Examples**: Non-functional streetlight, minor drainage issue, abandoned vehicle
- **SLA**: 48 hours

### High Priority
- **Description**: Safety hazard, affects critical services, significant impact on mobility
- **Examples**: Large pothole blocking traffic, water leak affecting homes, damaged drainage
- **SLA**: 24 hours

### Critical/Emergency
- **Description**: Immediate danger to public, severe safety hazard, requires urgent action
- **Examples**: Sinkhole, live wires down, severe flooding, structural collapse risk
- **SLA**: 4 hours

## Categories with Subcategories

### Road Issues
- Small pothole (<15cm)
- Large pothole (>15cm)
- Cracked pavement
- Uneven surface

### Road Damage & Construction
- Open pit/excavation
- Debris on road
- Missing barriers/markings
- Incomplete road work

### Waste & Sanitation
- Garbage dumping
- Litter/scattered waste
- Dirty/unhygienic area
- Overflowing bins

### Water & Drainage Issues
- Water pipe leak
- Waterlogging/flooding
- Clogged drain
- Sewage backup

### Street Lighting
- Broken/non-functional light
- Dim or flickering light
- Missing light fixture
- Light obstruction

### Drainage System
- Blocked drainage
- Damaged drain cover
- Poor drainage design

### Other Issues
- Noise pollution
- Air quality issue
- Miscellaneous

## Frontend Changes

### Components Created

1. **FormField.jsx** - Reusable form field wrapper
2. **SeveritySelector.jsx** - Visual severity level selector with descriptions
3. **CategorySelector.jsx** - Material UI-style category and subcategory picker
4. **LocationPicker.jsx** - Enhanced map location selection with reverse geocoding
5. **ImageUpload.jsx** - Drag-and-drop image upload with preview

### Updated Components

- **ReportIssuePage.jsx** - Multi-step form with issue details → location → contact → review flow
- **ExploreIssuesPage.jsx** - Now displays frequency and severity badges
- **IssueDetailPage.jsx** - Shows completed fields and frequency information

## Backend Improvements

### Enhanced Validation

```python
- Title length: 3-200 characters
- Description length: 10-2000 characters
- Severity validation: low|medium|high|critical
- Coordinate validation: -90 to 90 (lat), -180 to 180 (lon)
- Image validation: max 5MB, image/* types only
```

### Improved Error Handling

- Duplicate detection within 30m radius
- Better error messages with actionable feedback
- Proper HTTP status codes (400, 409, 500)

### Performance Optimizations

- Added database indexes on frequently queried fields
- Coordinate-based searches optimized with spatial index
- Limited duplicate checking to recent issues (LIMIT 50)

## API Changes

### POST /api/issues - Create Issue

**Request (FormData)**:
```json
{
  "title": "Large pothole on Main Street",
  "description": "...",
  "category": "pothole",
  "subcategory": "pothole_large",
  "severity": "high",
  "frequency": "recurring",
  "latitude": "40.7128",
  "longitude": "-74.0060",
  "address": "123 Main St",
  "contact_name": "John Doe",
  "contact_phone": "+1 555 123 4567",
  "contact_email": "john@example.com",
  "consent_followup": true,
  "image": <File>
}
```

**Response (201 Created)**:
```json
{
  "message": "Issue reported successfully",
  "id": 12345,
  "severity": "high",
  "priority": "high"
}
```

**Error Response (409 Duplicate)**:
```json
{
  "error": "duplicate",
  "message": "A similar issue already exists within 30m...",
  "existing_id": 12344
}
```

## Usage Instructions

### For Citizens

1. **Step 1 - Issue Details**
   - Enter Clear title (3-200 chars)
   - Describe issue in detail (10-2000 chars)
   - Select main category
   - Select specific subcategory
   - Choose severity level (with helpful descriptions)
   - Indicate frequency
   - (Optional) Upload evidence photo

2. **Step 2 - Location**
   - Click "Select Location on Map"
   - Click on map to set coordinates
   - Or use "Search for Address" to reverse geocode

3. **Step 3 - Contact Info**
   - (Optional) Provide name
   - (Optional) Provide phone
   - (Optional) Provide email
   - Check consent for follow-up box

4. **Step 4 - Review**
   - Review all information
   - Submit report
   - Receive confirmation with Issue ID

### For Admins

- View frequency indicator to understand problem persistence
- Use severity level to prioritize response
- Contact reporter if consent given and follow-up needed
- Track SLA based on severity × category

## Testing Checklist

- [ ] Database migration runs without errors
- [ ] New form displays all fields correctly
- [ ] Severity selector shows descriptions
- [ ] Category/subcategory selections work
- [ ] Map location picker works
- [ ] Image upload with drag-and-drop works
- [ ] Form validation catches empty required fields
- [ ] Coordinate validation rejects invalid lat/lon
- [ ] Duplicate detection works within 30m
- [ ] API accepts all new fields
- [ ] Database stores all new fields
- [ ] Issue detail page displays frequency
- [ ] Admin can see contact info and consent status

## Configuration

### Environment Variables (Backend)

```bash
# Optional Cloudinary for image storage
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

If Cloudinary not configured, images are stored locally in `backend/uploads/`

## Performance Notes

- SLA hours configurable per category in config.py
- Priority automatically determined from severity
- Duplicate detection uses geospatial haversine formula
- Database indexes added for common queries

## Security Considerations

- File upload validated by type and size
- Input sanitization for all text fields
- Contact info only shown to authorized viewers
- Consent tracking for GDPR/privacy compliance
- False report detection via timeline and admin review
