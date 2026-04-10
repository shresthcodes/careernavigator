# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## CareerNavigator: AI-Powered Career Guidance Platform

---

**Document Version:** 1.0  
**Date:** 7th February 2026  
**Prepared By:** [Your Name]  
**Project Guide:** [Mentor Name]  
**Academic Year:** 2025-26  
**Institution:** [Your College Name]

---

## DOCUMENT APPROVAL

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Student | [Your Name] | | |
| Project Guide | [Mentor Name] | | |
| HOD | [HOD Name] | | |

---

## REVISION HISTORY

| Version | Date | Author | Description |
|---------|------|--------|-------------|
| 1.0 | 07-Feb-2026 | [Your Name] | Initial SRS Document |

---

## TABLE OF CONTENTS

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Features and Requirements](#3-system-features-and-requirements)
4. [External Interface Requirements](#4-external-interface-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [System Models](#6-system-models)
7. [Appendices](#7-appendices)

---

## 1. INTRODUCTION

### 1.1 Purpose

This Software Requirements Specification (SRS) document provides a complete description of the CareerNavigator platform - an AI-powered career guidance system designed for students across all academic fields (Engineering, Medical, Commerce, Arts, Science, etc.). This document is intended for:

- Development team members
- Project stakeholders and mentors
- Quality assurance team
- System administrators
- Future maintainers

### 1.2 Document Conventions


**Priority Levels:**
- **High:** Critical for system operation, must be implemented
- **Medium:** Important for user experience, should be implemented
- **Low:** Nice-to-have features, can be deferred

**Requirement Identifiers:**
- **FR:** Functional Requirement
- **NFR:** Non-Functional Requirement
- **UR:** User Requirement
- **SR:** System Requirement

**Typography:**
- `Code/Technical Terms` - Monospace font
- **Bold** - Important terms and emphasis
- *Italic* - Notes and references

### 1.3 Intended Audience and Reading Suggestions

**For Developers:**
- Focus on Sections 3 (System Features), 4 (External Interfaces), and 6 (System Models)
- Review technical specifications and API requirements

**For Project Managers:**
- Focus on Sections 1 (Introduction), 2 (Overall Description), and 5 (Non-Functional Requirements)
- Review project scope, constraints, and assumptions

**For Testers:**
- Focus on Section 3 (System Features) for test case development
- Review Section 5 (Non-Functional Requirements) for performance testing

**For Stakeholders:**
- Focus on Sections 1 and 2 for project overview
- Review Section 3 for feature understanding

### 1.4 Project Scope

**CareerNavigator** is a comprehensive web and mobile platform that leverages artificial intelligence to provide personalized career guidance to students from diverse academic backgrounds. The system aims to:

**Primary Goals:**
- Provide AI-powered career path recommendations with 80%+ accuracy
- Bridge skill gaps through personalized learning roadmaps
- Optimize job search strategy with smart matching algorithms
- Prepare students for interviews using AI-powered mock interviews
- Connect students with industry mentors and referral opportunities

**Key Benefits:**
- **For Students:** Personalized career guidance, skill development tracking, job matching, interview preparation
- **For Colleges:** Placement analytics, bulk student management, custom branding
- **For Mentors:** Platform to share expertise, flexible scheduling, payment integration
- **For Companies:** Access to qualified candidates, referral marketplace, targeted recruitment

**Out of Scope:**
- Direct job placement services
- Paid certification courses (only recommendations)
- Physical career counseling sessions
- International job opportunities (Phase 1)
- Salary negotiation services

### 1.5 References


1. IEEE Std 830-1998 - IEEE Recommended Practice for Software Requirements Specifications
2. React Documentation - https://react.dev/
3. Node.js Documentation - https://nodejs.org/docs/
4. PostgreSQL Documentation - https://www.postgresql.org/docs/
5. OpenAI API Documentation - https://platform.openai.com/docs/
6. JWT Authentication Best Practices - https://jwt.io/introduction
7. WCAG 2.1 Accessibility Guidelines - https://www.w3.org/WAI/WCAG21/quickref/
8. GDPR Compliance Guidelines - https://gdpr.eu/

---

## 2. OVERALL DESCRIPTION

### 2.1 Product Perspective

CareerNavigator is a new, self-contained product designed to address the career guidance gap in Indian higher education. The system operates as:

**System Context:**
```
┌─────────────────────────────────────────────────────────┐
│                    EXTERNAL SYSTEMS                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐│
│  │LinkedIn  │  │ Job APIs │  │ Payment  │  │  Email  ││
│  │   API    │  │(Naukri)  │  │ Gateway  │  │ Service ││
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬────┘│
└───────┼─────────────┼─────────────┼──────────────┼─────┘
        │             │             │              │
        └─────────────┴─────────────┴──────────────┘
                            │
        ┌───────────────────▼───────────────────┐
        │      CAREERNAVIGATOR PLATFORM         │
        │  ┌─────────────────────────────────┐  │
        │  │     Web Application (React)     │  │
        │  └─────────────────────────────────┘  │
        │  ┌─────────────────────────────────┐  │
        │  │  Mobile App (React Native)      │  │
        │  └─────────────────────────────────┘  │
        │  ┌─────────────────────────────────┐  │
        │  │   Backend API (Node.js)         │  │
        │  └─────────────────────────────────┘  │
        │  ┌─────────────────────────────────┐  │
        │  │   AI/ML Services (Python)       │  │
        │  └─────────────────────────────────┘  │
        │  ┌─────────────────────────────────┐  │
        │  │   Database (PostgreSQL/MongoDB) │  │
        │  └─────────────────────────────────┘  │
        └───────────────────────────────────────┘
                            │
        ┌───────────────────┴───────────────────┐
        │                                       │
    ┌───▼────┐  ┌──────┐  ┌────────┐  ┌──────────┐
    │Students│  │Mentors│  │Colleges│  │Companies │
    └────────┘  └───────┘  └────────┘  └──────────┘
```

**System Interfaces:**
- Web browsers (Chrome, Firefox, Safari, Edge)
- Mobile devices (iOS 13+, Android 8+)
- External APIs (LinkedIn, Job portals, Payment gateways)
- Email services (SendGrid, Mailchimp)
- Video conferencing (Zoom, Google Meet)
- Cloud storage (AWS S3)

### 2.2 Product Functions

**Major Functions:**

1. **User Management**
   - Multi-role authentication (Student, Mentor, College Admin, Company)
   - Profile creation and management for all academic fields
   - Email verification and password recovery
   - OAuth integration (Google, LinkedIn, GitHub)

2. **Career Assessment**
   - AI-powered Career DNA analyzer
   - Multi-dimensional assessment (technical, aptitude, personality)
   - Career path recommendations with match scores
   - Success probability prediction

3. **Skill Development**
   - Skill gap analysis comparing current vs. target skills
   - Personalized learning roadmaps with milestones
   - Resource recommendations (free and paid)
   - Progress tracking and skill verification

4. **Job Matching**
   - Multi-source job aggregation (LinkedIn, Naukri, Indeed)
   - AI-powered job matching algorithm
   - Smart filters (location, salary, experience, skills)
   - One-click application tracking

5. **Interview Preparation**
   - AI-powered mock interviews (1000+ questions)
   - Video/audio recording and analysis
   - Real-time feedback and scoring
   - Communication skills assessment

6. **Profile Optimization**
   - LinkedIn profile analyzer and optimizer
   - Resume builder with ATS optimization
   - Cold outreach message generator
   - Portfolio creation for creative fields

7. **Mentorship**
   - AI-based mentor-student matching
   - Session booking and scheduling
   - Video call integration
   - Feedback and rating system

8. **Community**
   - Discussion forums by topic
   - Q&A section (Stack Overflow style)
   - Study groups and peer learning
   - Success stories sharing

9. **Referral Marketplace**
   - Post and browse referral opportunities
   - Credit-based transaction system
   - Referral verification and tracking
   - Leaderboard and rewards

10. **Business Features**
    - Premium subscription plans
    - College partnership portal
    - Payment processing
    - Analytics and reporting

### 2.3 User Classes and Characteristics


**1. Students (Primary Users)**
- **Engineering Students:** B.Tech/M.Tech across all branches (CSE, Mechanical, Civil, Electrical, etc.)
- **Medical Students:** MBBS, BDS, Nursing, Pharmacy, Allied Health Sciences
- **Commerce Students:** B.Com, BBA, CA, CS, CMA aspirants
- **Arts Students:** BA (Psychology, Sociology, English, History, Political Science, etc.)
- **Science Students:** B.Sc (Physics, Chemistry, Biology, Mathematics, Statistics)
- **Management Students:** MBA, PGDM aspirants
- **Recent Graduates:** <2 years experience across all fields
- **Career Switchers:** Professionals seeking career transitions

**Technical Expertise:** Basic to intermediate computer literacy  
**Frequency of Use:** Daily to weekly  
**Key Needs:** Career guidance, skill development, job search, interview preparation

**2. Mentors (Secondary Users)**
- Industry professionals with 5+ years experience
- Alumni from various colleges
- Subject matter experts across domains
- Career counselors and coaches

**Technical Expertise:** Intermediate to advanced  
**Frequency of Use:** Weekly (based on availability)  
**Key Needs:** Platform to share expertise, flexible scheduling, payment integration

**3. College Administrators (Secondary Users)**
- Placement officers
- Training and placement coordinators
- HODs and department heads
- College management

**Technical Expertise:** Basic to intermediate  
**Frequency of Use:** Weekly to monthly  
**Key Needs:** Student progress tracking, placement analytics, bulk management

**4. Company Recruiters (Tertiary Users)**
- HR professionals
- Talent acquisition teams
- Startup founders

**Technical Expertise:** Intermediate  
**Frequency of Use:** Weekly  
**Key Needs:** Access to qualified candidates, referral marketplace

**5. System Administrators (Support Users)**
- Technical support team
- Content moderators
- Database administrators

**Technical Expertise:** Advanced  
**Frequency of Use:** Daily  
**Key Needs:** User management, system monitoring, content moderation

### 2.4 Operating Environment

**Client-Side Requirements:**

**Web Application:**
- Modern web browsers: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Screen resolution: 320px (mobile) to 4K (desktop)
- Internet connection: Minimum 2 Mbps (4G or broadband)
- JavaScript enabled
- Cookies enabled for session management

**Mobile Application:**
- iOS: Version 13.0 or higher (iPhone 6s and newer)
- Android: Version 8.0 (Oreo) or higher
- Minimum 2GB RAM
- 100MB free storage space
- Camera and microphone access (for video interviews)
- Internet connection: 3G/4G/5G or Wi-Fi

**Server-Side Requirements:**

**Application Servers:**
- Node.js 18+ runtime environment
- Python 3.9+ for AI/ML services
- Load balancer (NGINX or AWS ALB)
- Process manager (PM2 or Kubernetes)

**Database Servers:**
- PostgreSQL 14+ (primary database)
- MongoDB 5+ (document storage)
- Redis 6+ (caching and sessions)

**Cloud Infrastructure:**
- Hosting: Vercel (frontend), Railway/Render (backend)
- Storage: AWS S3 or Cloudflare R2
- CDN: Cloudflare
- Email: SendGrid or AWS SES
- Video: Zoom SDK or Google Meet API

**Development Environment:**
- Version Control: Git with GitHub
- CI/CD: GitHub Actions
- Monitoring: Sentry for error tracking
- Analytics: Google Analytics, Mixpanel

### 2.5 Design and Implementation Constraints

**Technical Constraints:**

1. **Technology Stack:**
   - Frontend must use React 18+ with TypeScript
   - Backend must use Node.js with Express.js
   - Database must be PostgreSQL for relational data
   - AI/ML services must use Python with TensorFlow/PyTorch

2. **Performance:**
   - Page load time must be <2 seconds on 4G
   - API response time must be <500ms for 95% of requests
   - System must support 10,000+ concurrent users
   - Database queries must be optimized with proper indexing

3. **Security:**
   - All passwords must be hashed using bcrypt (salt rounds ≥10)
   - All API endpoints must be protected with JWT authentication
   - HTTPS must be enforced for all communications
   - Data must be encrypted at rest and in transit

4. **Scalability:**
   - Architecture must support horizontal scaling
   - Database must handle 100K+ users
   - Caching strategy must reduce database load by 60%

**Business Constraints:**

1. **Budget:**
   - Development must use free tier of cloud services initially
   - Premium features required for revenue generation
   - API rate limits for job scraping services

2. **Timeline:**
   - Complete platform development in 36 weeks
   - MVP (Minimum Viable Product) in 12 weeks
   - Phased rollout of advanced features

3. **Compliance:**
   - Must comply with GDPR and Indian IT Act 2000
   - Must follow data privacy regulations
   - Must implement proper data retention policies

4. **Accessibility:**
   - Must follow WCAG 2.1 Level AA guidelines
   - Must support screen readers
   - Must be usable by people with disabilities

**External Dependencies:**

1. **Third-Party APIs:**
   - LinkedIn API for profile import (rate limits apply)
   - Job portal APIs (Naukri, Indeed) for job aggregation
   - OpenAI API for NLP tasks (usage costs apply)
   - Payment gateway APIs (Razorpay, Stripe)

2. **External Services:**
   - Email delivery depends on SendGrid/Mailchimp
   - Video calls depend on Zoom/Google Meet availability
   - File storage depends on AWS S3 uptime
   - CDN depends on Cloudflare availability

### 2.6 User Documentation

**Documentation to be Provided:**

1. **User Manuals:**
   - Student User Guide (PDF, 20-30 pages)
   - Mentor User Guide (PDF, 15-20 pages)
   - College Admin Guide (PDF, 25-35 pages)
   - Company Recruiter Guide (PDF, 10-15 pages)

2. **Online Help:**
   - In-app contextual help and tooltips
   - Video tutorials (5-10 minutes each)
   - FAQ section with 50+ common questions
   - Knowledge base with searchable articles

3. **Technical Documentation:**
   - API Documentation (Swagger/OpenAPI)
   - Database Schema Documentation
   - Deployment Guide
   - System Architecture Document

4. **Training Materials:**
   - Onboarding walkthrough for new users
   - Feature demonstration videos
   - Best practices guide
   - Troubleshooting guide

### 2.7 Assumptions and Dependencies

**Assumptions:**

1. **User Assumptions:**
   - Students have basic internet connectivity (2G/3G/4G)
   - Students have access to a computer or smartphone
   - Students are willing to invest time in skill development
   - Students can understand English or Hindi interface
   - Users have valid email addresses for registration

2. **Technical Assumptions:**
   - Job market data APIs will remain accessible
   - Third-party services will maintain 99%+ uptime
   - Cloud infrastructure costs will remain within budget
   - AI/ML models can be trained with available data
   - Browser compatibility will be maintained

3. **Business Assumptions:**
   - Students will adopt the platform for career guidance
   - Colleges will partner for bulk student access
   - Mentors will join the platform to share expertise
   - Premium features will generate sufficient revenue
   - Market demand for career guidance will continue

**Dependencies:**

1. **External Services:**
   - LinkedIn API availability for profile import
   - Job portal APIs for job aggregation
   - Payment gateway services (Razorpay, Stripe)
   - Email delivery services (SendGrid)
   - Video conferencing services (Zoom, Google Meet)
   - Cloud storage services (AWS S3)
   - CDN services (Cloudflare)

2. **Third-Party Libraries:**
   - React and React Native frameworks
   - Node.js and Express.js
   - PostgreSQL and MongoDB databases
   - TensorFlow/PyTorch for ML models
   - OpenAI API for NLP tasks
   - JWT libraries for authentication
   - Bcrypt for password hashing

3. **Data Sources:**
   - Job listings from multiple portals
   - Salary data for career recommendations
   - Industry trends and market intelligence
   - Course recommendations from learning platforms
   - Company information and reviews

4. **Regulatory Compliance:**
   - GDPR compliance requirements
   - Indian IT Act 2000 compliance
   - PCI DSS for payment processing
   - Data privacy regulations

---

## 3. SYSTEM FEATURES AND REQUIREMENTS

### 3.1 User Authentication and Authorization

**Priority:** High  
**Description:** Secure user registration, login, and access control system supporting multiple user roles.

**Functional Requirements:**

**FR3.1.1: User Registration**
- System shall allow users to register with name, email, and password
- System shall validate email format and password strength (min 8 characters, 1 uppercase, 1 number, 1 special char)
- System shall check for duplicate email addresses
- System shall hash passwords using bcrypt with salt rounds ≥10
- System shall send verification email with unique token
- System shall create user account only after email verification
- **Priority:** High

**FR3.1.2: Email Verification**
- System shall generate unique verification token valid for 24 hours
- System shall send verification email with clickable link
- System shall activate account upon successful verification
- System shall allow resending verification email if expired
- System shall display appropriate error messages for invalid tokens
- **Priority:** High

**FR3.1.3: User Login**
- System shall authenticate users with email and password
- System shall generate JWT access token (expires in 15 minutes)
- System shall generate JWT refresh token (expires in 7 days)
- System shall store refresh token securely in httpOnly cookie
- System shall implement rate limiting (5 failed attempts = 15 min lockout)
- System shall log all login attempts with IP address and timestamp
- **Priority:** High

**FR3.1.4: Password Management**
- System shall provide "Forgot Password" functionality
- System shall send password reset link to registered email
- System shall allow password reset with valid token (valid for 1 hour)
- System shall enforce password strength requirements
- System shall prevent reuse of last 3 passwords
- System shall notify user via email when password is changed
- **Priority:** High

**FR3.1.5: OAuth Integration**
- System shall support Google OAuth 2.0 authentication
- System shall support LinkedIn OAuth authentication
- System shall support GitHub OAuth authentication
- System shall create user profile from OAuth provider data
- System shall link OAuth accounts to existing email accounts
- **Priority:** Medium

**FR3.1.6: Session Management**
- System shall maintain user sessions using JWT tokens
- System shall refresh access token using refresh token
- System shall invalidate tokens on logout
- System shall implement token blacklisting for security
- System shall support "Remember Me" functionality (30 days)
- **Priority:** High

**FR3.1.7: Role-Based Access Control (RBAC)**
- System shall support multiple user roles: Student, Mentor, College Admin, Company, System Admin
- System shall restrict access to features based on user role
- System shall implement middleware for route protection
- System shall validate user permissions for each API request
- System shall log unauthorized access attempts
- **Priority:** High

**FR3.1.8: Two-Factor Authentication (2FA)**
- System shall support TOTP-based 2FA (Google Authenticator, Authy)
- System shall allow users to enable/disable 2FA
- System shall generate QR code for 2FA setup
- System shall require 2FA code during login if enabled
- System shall provide backup codes for account recovery
- **Priority:** Medium

### 3.2 Student Profile Management

**Priority:** High  
**Description:** Comprehensive profile creation and management system for students from all academic fields.

**Functional Requirements:**

**FR3.2.1: Basic Profile Creation**
- System shall collect student name, email, phone number
- System shall collect academic field (Engineering, Medical, Commerce, Arts, Science, Management)
- System shall collect college/university name
- System shall collect degree and branch/specialization
- System shall collect current year of study and graduation year
- System shall collect CGPA/percentage
- System shall collect location (city, state)
- **Priority:** High

**FR3.2.2: Field-Specific Profile Fields**
- System shall show branch options based on selected field (e.g., CSE, Mechanical for Engineering)
- System shall collect relevant certifications (e.g., AWS for Engineering, USMLE for Medical)
- System shall collect competitive exam scores (GATE, CAT, NEET, etc.)
- System shall adapt profile fields dynamically based on academic field
- **Priority:** High

**FR3.2.3: Skills Management**
- System shall allow students to add technical and non-technical skills
- System shall provide skill suggestions based on academic field
- System shall allow proficiency level selection (Beginner, Intermediate, Advanced, Expert)
- System shall support skill verification through tests or certifications
- System shall allow editing and deletion of skills
- System shall display skills with visual proficiency indicators
- **Priority:** High

**FR3.2.4: Project Portfolio**
- System shall allow students to add project details (title, description, duration)
- System shall allow adding technology stack used in projects
- System shall support GitHub repository links
- System shall support live project demo links
- System shall allow uploading project screenshots/images
- System shall display projects in chronological order
- **Priority:** Medium

**FR3.2.5: Certifications and Achievements**
- System shall allow adding certification details (name, issuer, date, credential ID)
- System shall support uploading certification documents (PDF, images)
- System shall allow adding achievements and awards
- System shall verify certifications through credential URLs
- System shall display certifications with issuer logos
- **Priority:** Medium

**FR3.2.6: Resume Upload and Management**
- System shall allow uploading resume in PDF format (max 5MB)
- System shall parse resume and extract key information
- System shall store resume in cloud storage (AWS S3)
- System shall allow downloading resume
- System shall maintain resume version history
- System shall generate resume preview
- **Priority:** High

**FR3.2.7: Profile Completeness Score**
- System shall calculate profile completeness percentage (0-100%)
- System shall assign weights to different profile sections
- System shall display missing sections with suggestions
- System shall update score in real-time as profile is completed
- System shall show profile strength indicator (Weak, Average, Strong, Excellent)
- **Priority:** Medium

**FR3.2.8: Profile Picture**
- System shall allow uploading profile picture (JPG, PNG, max 2MB)
- System shall crop and resize image to standard dimensions (200x200px)
- System shall compress image for optimal loading
- System shall display default avatar if no picture uploaded
- System shall allow updating profile picture
- **Priority:** Low

**FR3.2.9: Privacy Settings**
- System shall allow students to control profile visibility (Public, Private, Connections Only)
- System shall allow hiding specific profile sections
- System shall allow controlling who can send messages
- System shall allow blocking specific users
- System shall respect privacy settings in search results
- **Priority:** Medium

**FR3.2.10: Profile Export**
- System shall allow exporting profile data in JSON format
- System shall allow exporting profile as PDF
- System shall include all profile sections in export
- System shall comply with GDPR data portability requirements
- **Priority:** Low

### 3.3 Career DNA Analyzer

**Priority:** High  
**Description:** AI-powered career assessment system that analyzes student skills, interests, and personality to recommend suitable career paths.

**Functional Requirements:**

**FR3.3.1: Assessment Questionnaire**
- System shall present multi-dimensional assessment with 50-100 questions
- System shall include technical skills assessment (field-specific)
- System shall include aptitude assessment (logical, analytical, verbal)
- System shall include personality assessment (Big 5 traits)
- System shall include interest assessment (career preferences)
- System shall allow saving progress and resuming later
- System shall display progress indicator during assessment
- **Priority:** High

**FR3.3.2: Field-Specific Questions**
- System shall adapt questions based on student's academic field
- System shall include domain-specific technical questions
- System shall include industry-relevant scenario-based questions
- System shall maintain question bank of 500+ questions per field
- System shall randomize question order to prevent cheating
- **Priority:** High

**FR3.3.3: AI-Powered Analysis**
- System shall analyze responses using machine learning algorithms
- System shall calculate match scores for different career paths
- System shall consider academic performance, skills, and interests
- System shall use trained ML models with 80%+ accuracy
- System shall provide confidence score for each recommendation
- **Priority:** High

**FR3.3.4: Career Path Recommendations**
- System shall recommend top 5 career paths with match percentages
- System shall display career path details (description, required skills, growth potential)
- System shall show salary ranges for each career path (entry, mid, senior level)
- System shall display success probability for each path
- System shall show alternative career paths
- System shall provide career transition guidance
- **Priority:** High

**FR3.3.5: Career DNA Report**
- System shall generate comprehensive Career DNA report
- System shall include personality analysis (strengths, weaknesses)
- System shall include skill assessment results
- System shall include career recommendations with justifications
- System shall include action plan for career development
- System shall allow downloading report as PDF
- **Priority:** Medium

**FR3.3.6: Career Path Selection**
- System shall allow students to select target career path
- System shall update profile with selected career preference
- System shall trigger skill gap analysis for selected path
- System shall personalize job recommendations based on selection
- System shall allow changing career path selection
- **Priority:** High

**FR3.3.7: Reassessment**
- System shall allow retaking assessment after 3 months
- System shall track assessment history and changes
- System shall compare current vs. previous results
- System shall show career path evolution over time
- System shall notify students when reassessment is recommended
- **Priority:** Low

### 3.4 Skill Gap Analysis

**Priority:** High  
**Description:** System to identify skill gaps between student's current skills and target job requirements, with personalized learning roadmaps.

**Functional Requirements:**

**FR3.4.1: Target Job Selection**
- System shall allow students to select target job role
- System shall provide job role suggestions based on career DNA
- System shall display job role details (description, responsibilities, requirements)
- System shall show average salary and growth potential
- System shall allow selecting multiple target roles
- **Priority:** High

**FR3.4.2: Skill Comparison**
- System shall fetch required skills for target job role
- System shall compare student's current skills with job requirements
- System shall identify missing skills (skill gaps)
- System shall categorize gaps as Critical, Important, Nice-to-Have
- System shall calculate overall skill match percentage
- **Priority:** High

**FR3.4.3: Skill Gap Visualization**
- System shall display skill gaps in visual format (charts, graphs)
- System shall use color coding (Red: Critical, Yellow: Important, Green: Nice-to-Have)
- System shall show proficiency levels for existing skills
- System shall highlight strengths and weaknesses
- System shall provide interactive skill gap dashboard
- **Priority:** Medium

**FR3.4.4: Learning Roadmap Generation**
- System shall generate personalized learning roadmap
- System shall organize skills in logical learning sequence
- System shall create milestones for skill acquisition
- System shall estimate time required for each skill (weeks/months)
- System shall prioritize critical skills first
- System shall adapt roadmap based on student's learning pace
- **Priority:** High

**FR3.4.5: Resource Recommendations**
- System shall recommend free learning resources (YouTube, documentation, blogs)
- System shall recommend paid courses (Udemy, Coursera, Pluralsight)
- System shall recommend practice platforms (LeetCode, HackerRank, Codeforces)
- System shall recommend books and articles
- System shall provide resource ratings and reviews
- System shall filter resources by difficulty level
- **Priority:** High

**FR3.4.6: Progress Tracking**
- System shall allow students to mark skills as "Learning", "Completed", "Verified"
- System shall track time spent on each skill
- System shall calculate learning progress percentage
- System shall update skill gap analysis as skills are acquired
- System shall send progress reminders and motivational messages
- System shall display learning streak and achievements
- **Priority:** Medium

**FR3.4.7: Skill Verification**
- System shall allow uploading certificates as skill proof
- System shall integrate with certification platforms for verification
- System shall allow taking skill assessment tests
- System shall award badges for verified skills
- System shall display verified skills prominently on profile
- **Priority:** Low

**FR3.4.8: Learning Analytics**
- System shall track learning patterns and habits
- System shall identify areas where student is struggling
- System shall provide personalized learning tips
- System shall compare progress with peers (anonymous)
- System shall generate weekly/monthly learning reports
- **Priority:** Low


### 3.5 Job Matching and Search

**Priority:** High  
**Description:** Intelligent job aggregation and matching system that connects students with relevant opportunities.

**Functional Requirements:**

**FR3.5.1: Job Aggregation**
- System shall aggregate jobs from LinkedIn, Naukri, Indeed, Internshala
- System shall scrape job listings daily
- System shall store job data in database with deduplication
- System shall update job status (active, expired, filled)
- System shall maintain job database of 10,000+ listings
- **Priority:** High

**FR3.5.2: Smart Job Matching**
- System shall calculate match score (0-100%) for each job
- System shall consider skills, experience, location, salary expectations
- System shall use ML algorithm for intelligent matching
- System shall rank jobs by match score
- System shall display top 20 recommended jobs on dashboard
- **Priority:** High

**FR3.5.3: Job Search and Filters**
- System shall provide search by job title, company, keywords
- System shall filter by location (city, state, remote)
- System shall filter by salary range
- System shall filter by experience level (fresher, 0-2 years, 2-5 years)
- System shall filter by job type (full-time, part-time, internship, contract)
- System shall filter by company size and industry
- System shall support multiple filter combinations
- **Priority:** High

**FR3.5.4: Job Details Display**
- System shall display complete job description
- System shall show required skills with match indicators
- System shall display company information and logo
- System shall show salary range (if available)
- System shall display application deadline
- System shall show number of applicants
- System shall provide "Apply" button with one-click application
- **Priority:** High

**FR3.5.5: Job Bookmarking**
- System shall allow saving/bookmarking jobs
- System shall organize bookmarks in folders
- System shall send reminders for bookmarked jobs
- System shall notify when bookmarked job is about to expire
- System shall allow bulk actions on bookmarked jobs
- **Priority:** Medium

**FR3.5.6: Job Alerts**
- System shall allow creating custom job alerts
- System shall send email notifications for matching jobs
- System shall send in-app notifications
- System shall allow configuring alert frequency (daily, weekly)
- System shall allow pausing/resuming alerts
- **Priority:** Medium

**FR3.5.7: Similar Jobs**
- System shall recommend similar jobs based on current job
- System shall use collaborative filtering
- System shall display "People also viewed" section
- System shall show jobs from same company
- **Priority:** Low

### 3.6 Application Tracking System

**Priority:** High  
**Description:** Comprehensive system to track job applications and analyze success patterns.

**Functional Requirements:**

**FR3.6.1: One-Click Application**
- System shall allow applying to jobs with one click
- System shall use profile data to auto-fill application
- System shall attach resume automatically
- System shall track application timestamp
- System shall send confirmation notification
- **Priority:** High

**FR3.6.2: Application Status Tracking**
- System shall track application status (Applied, Pending, Shortlisted, Interview, Rejected, Accepted)
- System shall allow manual status updates
- System shall display status with color indicators
- System shall show application timeline
- System shall send status change notifications
- **Priority:** High

**FR3.6.3: Application Notes**
- System shall allow adding notes for each application
- System shall support rich text formatting
- System shall allow attaching files (offer letter, interview feedback)
- System shall timestamp all notes
- System shall allow editing and deleting notes
- **Priority:** Medium

**FR3.6.4: Interview Scheduling**
- System shall allow adding interview date and time
- System shall send calendar invites
- System shall send reminders 24 hours and 1 hour before interview
- System shall allow adding interview type (phone, video, in-person)
- System shall allow adding interviewer details
- **Priority:** Medium

**FR3.6.5: Application Analytics**
- System shall display total applications count
- System shall show applications by status (pie chart)
- System shall calculate response rate percentage
- System shall show average time to response
- System shall identify success patterns
- System shall display application funnel
- System shall compare with peer averages
- **Priority:** Medium

**FR3.6.6: Application Reminders**
- System shall send follow-up reminders after 7 days
- System shall remind about pending applications
- System shall notify about application deadlines
- System shall allow snoozing reminders
- **Priority:** Low

**FR3.6.7: Application Export**
- System shall allow exporting applications to CSV/Excel
- System shall include all application details
- System shall allow filtering before export
- System shall generate application summary report
- **Priority:** Low

### 3.7 AI-Powered Mock Interviews

**Priority:** High  
**Description:** Intelligent interview preparation system with AI-powered feedback.

**Functional Requirements:**

**FR3.7.1: Interview Question Bank**
- System shall maintain 1000+ interview questions
- System shall categorize questions (Technical, HR, Behavioral, Domain-specific)
- System shall support field-specific questions
- System shall include company-specific questions
- System shall allow difficulty levels (Easy, Medium, Hard)
- **Priority:** High

**FR3.7.2: Interview Session Setup**
- System shall allow selecting interview type
- System shall allow selecting difficulty level
- System shall allow selecting number of questions
- System shall allow time limit configuration
- System shall provide practice mode and test mode
- **Priority:** High

**FR3.7.3: Video/Audio Recording**
- System shall record video interviews using webcam
- System shall record audio interviews using microphone
- System shall support text-based interviews
- System shall allow pausing and resuming recording
- System shall store recordings in cloud storage
- **Priority:** High

**FR3.7.4: Speech-to-Text Transcription**
- System shall transcribe audio to text using AI
- System shall support multiple languages
- System shall handle accents and speech variations
- System shall display transcription in real-time
- System shall allow editing transcription
- **Priority:** High

**FR3.7.5: AI-Powered Answer Analysis**
- System shall analyze answer content for relevance
- System shall check for keywords and concepts
- System shall evaluate answer structure and clarity
- System shall assess technical accuracy
- System shall provide detailed feedback
- **Priority:** High

**FR3.7.6: Communication Skills Assessment**
- System shall analyze speech pace and clarity
- System shall detect filler words (um, uh, like)
- System shall assess confidence level
- System shall evaluate body language (if video)
- System shall provide improvement suggestions
- **Priority:** Medium

**FR3.7.7: Interview Scoring**
- System shall calculate overall interview score (0-100)
- System shall score individual questions
- System shall provide category-wise scores
- System shall compare with average scores
- System shall track score improvement over time
- **Priority:** Medium

**FR3.7.8: Interview History**
- System shall maintain interview history
- System shall allow reviewing past interviews
- System shall display score trends
- System shall show improvement areas
- System shall allow retaking interviews
- **Priority:** Medium

### 3.8 Dashboard and Analytics

**Priority:** High  
**Description:** Comprehensive dashboard with personalized insights and analytics.

**Functional Requirements:**

**FR3.8.1: Profile Overview**
- System shall display profile completeness score
- System shall show profile strength indicator
- System shall highlight incomplete sections
- System shall display profile views count
- **Priority:** High

**FR3.8.2: Quick Stats**
- System shall display total job applications
- System shall show pending applications count
- System shall display interview scheduled count
- System shall show skills acquired count
- System shall display learning progress percentage
- **Priority:** High

**FR3.8.3: Recommended Actions**
- System shall suggest next steps based on profile
- System shall recommend jobs to apply
- System shall suggest skills to learn
- System shall remind about pending tasks
- System shall prioritize actions by importance
- **Priority:** Medium

**FR3.8.4: Activity Feed**
- System shall display recent activities
- System shall show application updates
- System shall display new job matches
- System shall show community activity
- System shall allow filtering by activity type
- **Priority:** Medium

**FR3.8.5: Progress Charts**
- System shall display skill development progress
- System shall show application success rate trends
- System shall display learning streak calendar
- System shall show career DNA evolution
- System shall use interactive charts (Chart.js)
- **Priority:** Medium

**FR3.8.6: Upcoming Deadlines**
- System shall display upcoming interview dates
- System shall show application deadlines
- System shall display learning milestones
- System shall show mentor session bookings
- System shall allow adding custom reminders
- **Priority:** Medium

**FR3.8.7: Notifications Center**
- System shall display all notifications
- System shall categorize notifications (Jobs, Applications, Community, System)
- System shall mark notifications as read/unread
- System shall allow bulk actions
- System shall support notification preferences
- **Priority:** Low

### 3.9 Premium Subscription Features

**Priority:** Medium  
**Description:** Monetization system with tiered subscription plans.

**Functional Requirements:**

**FR3.9.1: Subscription Plans**
- System shall offer Free, Premium (₹299/month), Enterprise plans
- System shall display plan comparison table
- System shall highlight premium features
- System shall offer annual discount (₹2999/year = 2 months free)
- System shall allow plan upgrades/downgrades
- **Priority:** Medium

**FR3.9.2: Payment Processing**
- System shall integrate Razorpay for Indian payments
- System shall integrate Stripe for international payments
- System shall support credit/debit cards, UPI, net banking
- System shall process payments securely (PCI DSS compliant)
- System shall handle payment failures gracefully
- **Priority:** High

**FR3.9.3: Premium Feature Access**
- System shall unlock unlimited AI mock interviews
- System shall provide advanced profile optimizer
- System shall enable priority mentor access
- System shall unlock premium resume templates
- System shall remove ads for premium users
- System shall provide priority support
- **Priority:** Medium

**FR3.9.4: Invoice Generation**
- System shall generate invoices automatically
- System shall send invoices via email
- System shall include GST details
- System shall allow downloading invoices as PDF
- System shall maintain invoice history
- **Priority:** Medium

**FR3.9.5: Subscription Management**
- System shall allow viewing current subscription
- System shall display renewal date
- System shall allow canceling subscription
- System shall handle refunds as per policy
- System shall send renewal reminders
- **Priority:** Medium

### 3.10 Community Features

**Priority:** Medium  
**Description:** Social learning platform with forums, Q&A, and peer connections.

**Functional Requirements:**

**FR3.10.1: Discussion Forums**
- System shall organize forums by topics/categories
- System shall allow creating new discussion threads
- System shall support rich text formatting
- System shall allow attaching images and files
- System shall display thread activity (views, replies)
- **Priority:** Medium

**FR3.10.2: Q&A Section**
- System shall allow posting questions
- System shall support tagging questions
- System shall allow answering questions
- System shall implement upvote/downvote system
- System shall allow marking best answer
- System shall award reputation points
- **Priority:** Medium

**FR3.10.3: Study Groups**
- System shall allow creating study groups
- System shall support public and private groups
- System shall allow inviting members
- System shall provide group chat functionality
- System shall allow sharing resources
- **Priority:** Low

**FR3.10.4: Content Moderation**
- System shall implement AI-based content filtering
- System shall flag inappropriate content
- System shall allow reporting posts/comments
- System shall support manual moderation
- System shall ban users for violations
- **Priority:** Medium

**FR3.10.5: User Connections**
- System shall allow sending connection requests
- System shall display mutual connections
- System shall suggest connections based on interests
- System shall allow direct messaging
- System shall support blocking users
- **Priority:** Low

---

## 4. EXTERNAL INTERFACE REQUIREMENTS

### 4.1 User Interfaces

**UI Design Principles:**
- Clean, modern, and intuitive design
- Consistent color scheme and typography
- Responsive design (mobile-first approach)
- Accessibility compliant (WCAG 2.1 Level AA)
- Fast loading with skeleton screens
- Clear error messages and validation

**Key UI Components:**

**4.1.1 Landing Page**
- Hero section with value proposition
- Feature highlights with icons
- Testimonials and success stories
- Call-to-action buttons (Sign Up, Login)
- Footer with links and social media

**4.1.2 Authentication Pages**
- Login form (email, password, remember me)
- Registration form (multi-step)
- Email verification page
- Password reset flow
- OAuth buttons (Google, LinkedIn, GitHub)

**4.1.3 Dashboard**
- Navigation sidebar/header
- Profile summary card
- Quick stats widgets
- Recommended actions section
- Activity feed
- Progress charts
- Upcoming deadlines

**4.1.4 Profile Page**
- Profile picture with upload
- Editable profile sections
- Skills with proficiency bars
- Project cards with images
- Certifications display
- Resume upload area
- Profile completeness indicator

**4.1.5 Jobs Page**
- Search bar with filters
- Job cards with match scores
- Job details modal/page
- Apply button
- Bookmark icon
- Similar jobs section

**4.1.6 Applications Page**
- Application cards with status
- Filter by status
- Timeline view
- Notes section
- Analytics dashboard

**4.1.7 Mock Interview Page**
- Interview setup form
- Video/audio recording interface
- Question display
- Timer
- Feedback and scoring page

**4.1.8 Community Page**
- Forum categories
- Thread list
- Post creation form
- Comment section
- Upvote/downvote buttons

### 4.2 Hardware Interfaces

**Client-Side Hardware:**
- Webcam (for video interviews)
- Microphone (for audio interviews)
- Speakers/headphones (for audio playback)
- Touch screen (for mobile devices)
- GPS (for location-based features on mobile)

**Server-Side Hardware:**
- Application servers (CPU: 4+ cores, RAM: 16GB+)
- Database servers (CPU: 8+ cores, RAM: 32GB+, SSD storage)
- Load balancers
- CDN edge servers

### 4.3 Software Interfaces

**4.3.1 Database Interfaces**
- PostgreSQL 14+ for relational data
- MongoDB 5+ for document storage
- Redis 6+ for caching and sessions

**4.3.2 External APIs**
- LinkedIn API v2 (profile import, job listings)
- OpenAI API (GPT-4 for NLP tasks)
- Razorpay API (payment processing)
- Stripe API (international payments)
- SendGrid API (email delivery)
- Twilio API (SMS notifications)
- Zoom SDK (video conferencing)
- Google Meet API (video calls)
- AWS S3 API (file storage)

**4.3.3 Third-Party Libraries**
- React 18+ (frontend framework)
- React Native (mobile app)
- Node.js 18+ (backend runtime)
- Express.js (web framework)
- TensorFlow/PyTorch (ML models)
- JWT (authentication)
- Bcrypt (password hashing)
- Socket.io (real-time communication)

### 4.4 Communication Interfaces

**4.4.1 HTTP/HTTPS**
- RESTful API communication
- HTTPS enforced for all requests
- JSON data format
- CORS enabled for cross-origin requests

**4.4.2 WebSocket**
- Real-time notifications
- Chat functionality
- Live updates

**4.4.3 Email**
- SMTP for email delivery
- HTML email templates
- Transactional emails (verification, password reset)
- Marketing emails (newsletters, updates)

**4.4.4 SMS**
- OTP for phone verification
- Critical notifications

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### 5.1 Performance Requirements

**NFR5.1.1: Response Time**
- Web page load time: <2 seconds on 4G connection
- API response time: <500ms for 95% of requests
- Database query time: <100ms for simple queries
- Search results: <1 second
- File upload: Support up to 5MB with progress indicator

**NFR5.1.2: Throughput**
- System shall support 10,000+ concurrent users
- System shall handle 1000+ API requests per second
- System shall process 100+ job applications per minute

**NFR5.1.3: Resource Utilization**
- CPU usage: <70% under normal load
- Memory usage: <80% under normal load
- Database connections: Pool of 20-50 connections
- CDN bandwidth: Optimize to reduce costs

### 5.2 Security Requirements

**NFR5.2.1: Authentication**
- Password hashing: bcrypt with salt rounds ≥10
- JWT tokens: Access token (15 min), Refresh token (7 days)
- Session management: Secure httpOnly cookies
- Rate limiting: 5 failed login attempts = 15 min lockout

**NFR5.2.2: Authorization**
- Role-based access control (RBAC)
- API endpoint protection with JWT middleware
- Permission validation for each request

**NFR5.2.3: Data Protection**
- HTTPS enforced for all communications
- Data encryption at rest (AES-256)
- Data encryption in transit (TLS 1.3)
- Secure file storage with signed URLs

**NFR5.2.4: Privacy**
- GDPR compliance
- Data minimization principle
- User consent for data collection
- Right to data portability
- Right to be forgotten (account deletion)

**NFR5.2.5: Security Testing**
- Regular security audits
- Penetration testing
- Vulnerability scanning
- Bug bounty program

### 5.3 Reliability Requirements

**NFR5.3.1: Availability**
- System uptime: ≥99.9% (max 8.76 hours downtime/year)
- Scheduled maintenance: <2 hours/month
- Graceful degradation during failures

**NFR5.3.2: Fault Tolerance**
- Automatic failover for critical services
- Database replication for data redundancy
- Error handling with user-friendly messages
- Retry mechanism for failed API calls

**NFR5.3.3: Backup and Recovery**
- Daily automated database backups
- Backup retention: 30 days
- Recovery Time Objective (RTO): <4 hours
- Recovery Point Objective (RPO): <1 hour

### 5.4 Maintainability Requirements

**NFR5.4.1: Code Quality**
- Follow industry best practices
- Code coverage: ≥70% for critical modules
- Linting and formatting standards
- Code reviews for all changes

**NFR5.4.2: Documentation**
- API documentation (Swagger/OpenAPI)
- Code comments for complex logic
- README files for each module
- Architecture diagrams

**NFR5.4.3: Monitoring**
- Error tracking (Sentry)
- Performance monitoring (New Relic/DataDog)
- Log aggregation (ELK stack)
- Health check endpoints

### 5.5 Scalability Requirements

**NFR5.5.1: Horizontal Scaling**
- Stateless application servers
- Load balancing across multiple servers
- Database sharding for large datasets

**NFR5.5.2: Caching**
- Redis caching for frequently accessed data
- CDN for static assets
- Browser caching with proper headers
- Cache invalidation strategy

### 5.6 Usability Requirements

**NFR5.6.1: User Experience**
- Intuitive navigation
- Consistent UI across pages
- Clear error messages
- Loading indicators for async operations
- Responsive design (320px to 4K)

**NFR5.6.2: Accessibility**
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios ≥4.5:1
- Alt text for images

**NFR5.6.3: Internationalization**
- Multi-language support (7+ languages)
- RTL support for Arabic/Urdu
- Localized date/time formats
- Currency conversion

### 5.7 Compatibility Requirements

**NFR5.7.1: Browser Compatibility**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**NFR5.7.2: Mobile Compatibility**
- iOS 13+ (iPhone 6s and newer)
- Android 8+ (Oreo)
- Progressive Web App (PWA) support

**NFR5.7.3: Screen Sizes**
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 4K

---

## 6. SYSTEM MODELS

### 6.1 Use Case Diagram

[Refer to PlantUML diagram created earlier - shows 4 actors (Student, Mentor, College Admin, AI System) with 42 use cases across 10 packages]

### 6.2 Entity Relationship Diagram

[Refer to dbdiagram.io ERD created earlier - shows 16 tables with relationships]

### 6.3 Sequence Diagrams

**6.3.1 User Registration Flow**
[Refer to sequence diagram in Section 6.4 of REVIEW1_DOCUMENTATION.md]

**6.3.2 Career DNA Analysis Flow**
[Refer to sequence diagram in Section 6.5 of REVIEW1_DOCUMENTATION.md]

### 6.4 Data Flow Diagram

```
Level 0 (Context Diagram):

External Entities → CareerNavigator System → External Entities
- Students
- Mentors
- Colleges
- Companies
- Job Portals
- Payment Gateways
- Email Services
```

---

## 7. APPENDICES

### 7.1 Glossary

- **API:** Application Programming Interface
- **ATS:** Applicant Tracking System
- **Career DNA:** Personalized career assessment profile
- **CDN:** Content Delivery Network
- **GDPR:** General Data Protection Regulation
- **JWT:** JSON Web Token
- **ML:** Machine Learning
- **NLP:** Natural Language Processing
- **OAuth:** Open Authorization
- **PCI DSS:** Payment Card Industry Data Security Standard
- **PWA:** Progressive Web App
- **RBAC:** Role-Based Access Control
- **REST:** Representational State Transfer
- **SRS:** Software Requirements Specification
- **SSL/TLS:** Secure Sockets Layer / Transport Layer Security
- **UI/UX:** User Interface / User Experience
- **WCAG:** Web Content Accessibility Guidelines

### 7.2 Acronyms

- **2FA:** Two-Factor Authentication
- **AI:** Artificial Intelligence
- **AWS:** Amazon Web Services
- **B.Tech:** Bachelor of Technology
- **CA:** Chartered Accountant
- **CGPA:** Cumulative Grade Point Average
- **CSV:** Comma-Separated Values
- **HOD:** Head of Department
- **HR:** Human Resources
- **HTTPS:** Hypertext Transfer Protocol Secure
- **JSON:** JavaScript Object Notation
- **MBA:** Master of Business Administration
- **MBBS:** Bachelor of Medicine, Bachelor of Surgery
- **PDF:** Portable Document Format
- **SQL:** Structured Query Language
- **UPI:** Unified Payments Interface
- **URL:** Uniform Resource Locator

### 7.3 Analysis Models

**Technology Stack Summary:**
- Frontend: React 18 + TypeScript + Tailwind CSS
- Backend: Node.js + Express.js + TypeScript
- Database: PostgreSQL + MongoDB + Redis
- AI/ML: Python + TensorFlow + OpenAI API
- Mobile: React Native
- Cloud: Vercel + Railway + AWS S3
- Payment: Razorpay + Stripe

### 7.4 Issues List

**Known Limitations:**
1. Initial focus on Indian job market only
2. Free tier API rate limits for job scraping
3. ML model accuracy depends on training data quality
4. Video interview analysis requires good internet connection
5. LinkedIn API has rate limits for profile import

**Future Enhancements:**
1. International job opportunities
2. AR/VR interview simulations
3. Blockchain-based skill verification
4. AI career coach chatbot
5. Integration with more job portals

---

## DOCUMENT END

**Prepared By:** [Your Name]  
**Date:** 7th February 2026  
**Version:** 1.0

---

**Signatures:**

Student: ________________  Date: ________

Project Guide: ________________  Date: ________

HOD: ________________  Date: ________

