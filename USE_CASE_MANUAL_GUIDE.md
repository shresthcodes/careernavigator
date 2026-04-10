# Use Case Diagram - Manual Creation Guide (Rectangle Shape)

## Best Method: PowerPoint/Google Slides

### Step 1: Setup
1. Open PowerPoint or Google Slides
2. Insert → Shapes
3. Use: Ovals (for use cases), Stick figures (for actors), Rectangle (for system boundary)

### Step 2: Layout Structure (Rectangle - 4 columns x 3 rows)

```
┌─────────────────────────────────────────────────────────────────┐
│                    CareerNavigator System                        │
│                                                                  │
│  [Student]                                        [Mentor]       │
│     │                                                │           │
│     │    ┌──────────────┬──────────────┬──────────────┐        │
│     │    │ Auth (5)     │ Profile (5)  │ Career (4)   │        │
│     └───▶│ - Register   │ - Create     │ - DNA Test   │◀───────┤
│          │ - Login      │ - Update     │ - View Rec   │        │
│          │ - Verify     │ - Add Skills │ - Select     │        │
│          │ - Reset      │ - Projects   │ - Retake     │        │
│          │ - OAuth      │ - Resume     │              │        │
│          └──────────────┴──────────────┴──────────────┘        │
│                                                                  │
│          ┌──────────────┬──────────────┬──────────────┐        │
│          │ Skills (4)   │ Jobs (5)     │ Apps (5)     │        │
│          │ - Gaps       │ - Search     │ - Apply      │        │
│          │ - Roadmap    │ - Filter     │ - Track      │        │
│          │ - Progress   │ - Details    │ - Status     │        │
│          │ - Verify     │ - Bookmark   │ - Notes      │        │
│          │              │ - Alerts     │ - Analytics  │        │
│          └──────────────┴──────────────┴──────────────┘        │
│                                                                  │
│          ┌──────────────┬──────────────┬──────────────┐        │
│          │Interview (4) │ Optimize (4) │ Mentor (4)   │        │
│          │ - Mock       │ - LinkedIn   │ - Find       │        │
│          │ - Record     │ - Resume     │ - Book       │        │
│          │ - Feedback   │ - Messages   │ - Video      │        │
│          │ - History    │ - ATS        │ - Rate       │        │
│          └──────────────┴──────────────┴──────────────┘        │
│                                                                  │
│  [College Admin]  ┌──────────────┬──────────────┬──────────┐  │
│     │             │Community (4) │Referral (3)  │Premium(3)│  │
│     │             │ - Forums     │ - Post       │-Subscribe│  │
│     └────────────▶│ - Questions  │ - Request    │- Payment │  │
│                   │ - Answers    │ - Track      │- Manage  │  │
│                   │ - Groups     │              │          │  │
│                   └──────────────┴──────────────┴──────────┘  │
│                                                                  │
│                   ┌──────────────────────────────────┐          │
│                   │ College Portal (3)               │          │
│                   │ - Bulk Register                  │          │
│                   │ - View Reports                   │          │
│                   │ - Track Students                 │          │
│                   └──────────────────────────────────┘          │
│                                                                  │
│                              [AI System]                         │
└─────────────────────────────────────────────────────────────────┘
```

### Step 3: Create in PowerPoint

**Actors (Left & Right):**
- Insert → Icons → Search "person"
- Place Student (top left), Mentor (top right), College Admin (bottom left), AI System (bottom center)

**System Boundary:**
- Insert → Shapes → Rectangle
- Make it large, covering most of slide
- Add text "CareerNavigator System" at top

**Use Cases (Inside Rectangle):**
- Insert → Shapes → Oval
- Create 42 ovals arranged in 4 columns x 3-4 rows
- Add text inside each oval

**Connections:**
- Insert → Shapes → Line with arrow
- Connect actors to their use cases

**Packages (Optional):**
- Insert → Shapes → Rectangle (with dashed border)
- Group related use cases

### Step 4: Color Coding (Optional)
- Authentication: Light Blue
- Profile: Light Green
- Career/Skills: Light Yellow
- Jobs/Apps: Light Orange
- Interview/Optimize: Light Purple
- Community/Social: Light Pink
- Business: Light Gray

### Step 5: Export
- File → Save As → PNG (high resolution)
- Or File → Export → PDF

## Time Required: 30-45 minutes
## Result: Perfect rectangle shape, fully customizable!

---

## Alternative: Use Canva (FREE)
1. Go to: https://www.canva.com/
2. Create Design → Custom Size (1920x1080)
3. Use shapes and text to create diagram
4. Download as PNG

---

## Quick Template Structure:

**Row 1:** Auth (5) | Profile (5) | Career (4) | Skills (4)
**Row 2:** Jobs (5) | Apps (5) | Interview (4) | Optimize (4)
**Row 3:** Mentor (4) | Community (4) | Referral (3) | Premium (3)
**Row 4:** College Portal (3) - centered

**Total: 42 use cases in perfect rectangle!**

