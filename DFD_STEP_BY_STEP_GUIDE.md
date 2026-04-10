# 📊 DFD (Data Flow Diagram) - Step by Step Guide

## 🎯 EASIEST METHOD: Draw.io

### Step 1: Open Draw.io
- Website: https://app.diagrams.net/
- Click "Create New Diagram"
- Name it: "CareerNavigator_DFD"
- Select "Blank Diagram"

---

## 📐 DFD SYMBOLS TO USE:

| Symbol | Shape | Meaning |
|--------|-------|---------|
| ⭕ Circle/Oval | External Entity | Student, Mentor, Admin |
| 📦 Rounded Rectangle | Process | 1.0 User Management |
| 🗄️ Open Rectangle | Data Store | User Database |
| ➡️ Arrow | Data Flow | Registration Data |

---

## 🔴 LEVEL 0 DFD (Context Diagram)

### What to Draw:

```
┌─────────┐
│ Student │ ──Registration Data──> ┌──────────────────┐
└─────────┘                         │                  │
                                    │  CareerNavigator │
┌─────────┐                         │     System       │
│ Mentor  │ ──Availability──────>   │                  │
└─────────┘                         └──────────────────┘
                                            │
┌──────────────┐                            │
│ Job Portals  │ ──Job Listings─────────────┘
└──────────────┘
```

### Draw.io Steps:

1. **Add External Entities (Circles):**
   - Left sidebar → Search "Circle"
   - Drag 4 circles
   - Label them:
     - Student
     - Mentor
     - College Admin
     - Job Portals
     - Payment Gateway

2. **Add Central Process (Rectangle):**
   - Search "Rectangle"
   - Drag 1 big rounded rectangle to center
   - Label: "CareerNavigator System"

3. **Add Arrows (Data Flows):**
   - Click arrow tool
   - Connect entities to system
   - Label each arrow:
     - Student → System: "Registration, Profile"
     - System → Student: "Recommendations, Jobs"
     - Job Portals → System: "Job Listings"
     - System → Payment: "Payment Request"

4. **Export:**
   - File → Export as → PNG
   - Select "Transparent Background"
   - Download

---

## 🟢 LEVEL 1 DFD (Detailed)

### What to Draw:

```
Student ──> [1.0 User Management] ──> (User DB)
            [2.0 Career Assessment] ──> (Assessment DB)
            [3.0 Job Matching] ──> (Job DB)
            [4.0 Application Tracking] ──> (Application DB)
```

### Draw.io Steps:

1. **Add External Entities (4 circles):**
   - Student
   - Mentor
   - Job Portals
   - Payment Gateway

2. **Add Processes (7 rounded rectangles):**
   - 1.0 User Management
   - 2.0 Career Assessment
   - 3.0 Job Matching
   - 4.0 Application Tracking
   - 5.0 Interview Preparation
   - 6.0 Mentorship
   - 7.0 Payment Processing

3. **Add Data Stores (4 open rectangles):**
   - D1: User Database
   - D2: Job Database
   - D3: Assessment Database
   - D4: Application Database

4. **Connect with Arrows:**
   - Student → 1.0: "Registration Data"
   - 1.0 → D1: "Store User"
   - D1 → 1.0: "User Info"
   - 1.0 → Student: "Login Credentials"
   
   - Student → 2.0: "Assessment Responses"
   - 2.0 → D3: "Store Results"
   - 2.0 → Student: "Career Recommendations"
   
   - Job Portals → 3.0: "Job Listings"
   - 3.0 → D2: "Store Jobs"
   - Student → 3.0: "Search Criteria"
   - 3.0 → Student: "Matched Jobs"
   
   - Student → 4.0: "Job Application"
   - 4.0 → D4: "Store Application"
   - 4.0 → Student: "Status Updates"

5. **Format:**
   - Use consistent colors
   - Align elements properly
   - Add numbering to processes (1.0, 2.0, etc.)

6. **Export:**
   - File → Export as → PNG (300 DPI)

---

## 🎨 DESIGN TIPS:

1. **Colors:**
   - External Entities: Light Blue
   - Processes: Light Green
   - Data Stores: Light Yellow
   - Arrows: Black

2. **Layout:**
   - Keep external entities on edges
   - Processes in middle
   - Data stores at bottom

3. **Labels:**
   - Use clear, short names
   - Number processes (1.0, 2.0)
   - Label all arrows

4. **Size:**
   - Make it fit on A4 page
   - Keep text readable (12pt minimum)

---

## 🚀 QUICK ALTERNATIVE: Use Template

### Draw.io has DFD templates:

1. Go to https://app.diagrams.net/
2. Click "Create New Diagram"
3. Search "Data Flow Diagram" in templates
4. Select a template
5. Edit with your content
6. Export

---

## 📱 MOBILE APP OPTION:

If you want to draw on phone:
- Download "Draw.io" app (Android/iOS)
- Same process as website
- Draw with finger/stylus

---

## ✅ CHECKLIST:

- [ ] Level 0 DFD created (Context Diagram)
- [ ] Level 1 DFD created (Detailed)
- [ ] All entities labeled
- [ ] All processes numbered
- [ ] All data flows labeled
- [ ] Data stores included
- [ ] Exported as PNG (high resolution)
- [ ] Added to project report

---

## 🎥 VIDEO TUTORIAL (Optional):

Search on YouTube:
- "How to create DFD in Draw.io"
- "Data Flow Diagram tutorial"

---

**Draw.io is the easiest! No coding needed! 🎨**
