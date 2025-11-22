# SchoolPilot Athena-Beta

**Nigerian Grading System - Firebase Implementation**

A lightweight, multi-tenant implementation of the Nigerian primary school grading system (Basic 1-6) built with Firebase Firestore. This project provides complete school management with multi-tenancy support, featuring automated grading, promotion analysis, and class rankings for Nigerian primary schools.

## 🎯 Overview

Athena-Beta implements the Nigerian education system's flexible term structure (10-13 weeks) with weighted assessment calculations, providing multi-tenant school management, automated grading, promotion analysis, and class rankings for Nigerian primary schools.

### Key Features

- **Multi-Tenant School Management**: Each school operates independently with isolated data
- **Automated Nigerian Curriculum Seeding**: Complete subject setup (Basic 1-3: 8 subjects, Basic 4-6: 10 subjects)
- **Flexible Nigerian Term Structure**: 10-13 weeks per term (Week 1: revision, Week 7: summative tests, Last week: final revision)
- **Weighted Assessment Calculation**: Weekly (60%) + Summative (20%) + Exam (20%) = 100%
- **Batch Assessment Recording**: Efficient multi-subject score entry in single requests
- **40% Pass Mark System**: Nigerian standard pass mark with core subject requirements
- **Automatic Promotion Calculation**: Promotions calculated automatically when assessments recorded in final weeks
- **Real-time Grade Calculations**: Instant subject totals and term results
- **Class Rankings**: Automatic position updates based on overall averages
- **Batch Student Creation**: Create multiple students efficiently
- **Term Date Validation**: Prevent duplicate term start dates per school

## 🏗️ Architecture

### Technology Stack
- **Runtime**: Cloudflare Workers (Edge computing)
- **Framework**: Hono (Lightweight web framework)
- **Database**: Firebase Firestore (NoSQL document database)
- **Authentication**: Firebase REST API
- **Language**: TypeScript
- **Deployment**: Wrangler CLI

### Core Components
- **DatabaseService**: Firebase Firestore operations and queries with multi-tenancy
- **GradingService**: Nigerian grading calculations and validations
- **PromotionService**: Promotion analysis and recommendations
- **SchoolController**: Multi-tenant school management
- **StudentController**: Student CRUD with batch operations
- **TermController**: Academic term management with validation
- **GradingController**: Assessment recording and calculations
- **PromotionController**: Promotion analysis and bulk processing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PNPM package manager
- Cloudflare account with Workers enabled
- Firebase project with Firestore enabled
- Firebase service account credentials

### Installation

1. **Clone and Setup**
```bash
cd athena-beta
pnpm install
```

2. **Firebase Setup**
```bash
# Create Firebase project at https://console.firebase.google.com
# Enable Firestore Database
# Create service account and download credentials JSON
# Extract: project_id, client_email, private_key
```

3. **Environment Configuration**
```bash
# Set environment variables in wrangler.toml
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="your-service-account-email"
FIREBASE_PRIVATE_KEY="your-private-key"
ENVIRONMENT="development"
```

4. **Development**
```bash
# Start local development server
pnpm dev
```

5. **Deployment**
```bash
# Deploy to Cloudflare
pnpm deploy
```

## 📊 Nigerian Grading System Implementation

### Flexible Term Structure (10-13 Weeks)
- **Week 1**: Revision and preparation (no assessments)
- **Weeks 2-6, 8-N**: Weekly assessments (maximum 60 points each)
- **Week 7**: Summative tests (maximum 20 points)
- **Last Week**: Final revision (no assessments)
- **Exams**: Flexible timing (maximum 20 points)

### Assessment Weighting Formula
```
Subject Total = (Weekly Average × 0.6) + (Summative × 0.2) + (Exam × 0.2)
```

### Grading Scale
- **A (70-100%)**: Distinction
- **B (60-69%)**: Credit  
- **C (50-59%)**: Pass
- **D (40-49%)**: Pass
- **F (0-39%)**: Fail

### Promotion Criteria
- **Pass Mark**: 40% minimum per subject
- **Core Subjects**: English Language, Mathematics, Basic Science
- **Minimum Requirement**: Pass at least 5 subjects total
- **Core Requirement**: Must pass ALL core subjects
- **Average Requirement**: 40%+ overall term average

### Grade Levels Supported
- Basic_1 through Basic_6 (Nigerian Primary Education)
- Automatic progression: Basic_1 → Basic_2 → ... → Basic_6 → JSS_1

## 🔌 API Endpoints

### Base URL
```
https://your-worker.your-subdomain.workers.dev
```

### Core Endpoints

#### Schools
```bash
GET    /api/v1/schools                     # List all schools
POST   /api/v1/schools                     # Create new school
GET    /api/v1/schools/:id                 # Get school details
PUT    /api/v1/schools/:id                 # Update school
GET    /api/v1/schools/:id/stats           # School statistics
POST   /api/v1/schools/validate-term-date  # Validate term start date
```

#### Students
```bash
GET    /api/v1/students                    # List all students
POST   /api/v1/students                    # Create student (requires ?schoolId=)
POST   /api/v1/students/batch              # Create multiple students
GET    /api/v1/students/:id                # Get student details
GET    /api/v1/students/grade/:level       # Students by grade
GET    /api/v1/students/:id/summary/:term  # Academic summary
```

#### Grading
```bash
POST   /api/v1/grading/assessments/record          # Record single assessment
POST   /api/v1/grading/assessments/batch           # Record multiple subject assessments
GET    /api/v1/grading/students/:id/assessments/:term  # Student assessments
POST   /api/v1/grading/subject-totals/calculate    # Calculate subject total
GET    /api/v1/grading/subject-totals/:student/:term   # Subject totals
POST   /api/v1/grading/term-results/calculate      # Calculate term result
GET    /api/v1/grading/term-results/:student/:term # Get term result
GET    /api/v1/grading/class-results/:term         # Class results with rankings
```

#### Promotions
```bash
# AUTOMATIC - Promotion calculations triggered when assessments recorded in final weeks
```bash
curl -X POST https://your-worker.workers.dev/api/v1/schools \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Greenfield Primary School",
    "schoolHead": "Mrs. Sarah Johnson",
    "type": ["PRIMARY"],
    "contact": {
      "email": "admin@greenfield.edu.ng",
      "phone": "+234-801-234-5678",
      "address": {
        "street": "123 Education Avenue",
        "city": "Lagos",
        "state": "Lagos",
        "country": "Nigeria",
        "postalCode": "100001"
      }
    }
  }'
```

### 2. Create Students in Batch
```bash
curl -X POST https://your-worker.workers.dev/api/v1/students/batch \\
  -H "Content-Type: application/json" \\
  -d '{
    "schoolId": "school-123",
    "students": [
      {
        "firstName": "John",
        "lastName": "Doe",
        "gradeLevel": "Basic_3",
        "dateOfBirth": "2015-03-15T00:00:00.000Z",
        "gender": "Male",
        "guardianName": "Jane Doe",
        "guardianPhone": "+234-801-987-6543"
      },
      {
        "firstName": "Mary",
        "lastName": "Smith",
        "gradeLevel": "Basic_3",
        "dateOfBirth": "2015-07-22T00:00:00.000Z",
        "gender": "Female",
        "guardianName": "Peter Smith",
        "guardianPhone": "+234-802-123-4567"
      }
    ]
  }'
```

### 3. Record Assessments (Batch - Recommended)
```bash
curl -X POST https://your-worker.workers.dev/api/v1/grading/assessments/batch \\
  -H "Content-Type: application/json" \\
  -d '{
    "studentId": "student-123",
    "termId": "term-2024-1",
    "assessmentType": "weekly",
    "week": 3,
    "subjects": [
      {"subjectId": "math_basic3", "score": 45},
      {"subjectId": "english_basic3", "score": 52},
      {"subjectId": "science_basic3", "score": 38}
    ]
  }'
```

### 3b. Record Single Assessment (Individual)
```bash
curl -X POST https://your-worker.workers.dev/api/v1/grading/assessments/record \\
  -H "Content-Type: application/json" \\
  -d '{
    "studentId": "student-123",
    "subjectId": "math_basic3", 
    "termId": "term-2024-1",
    "assessmentType": "weekly",
    "score": 45,
    "week": 3
  }'
```

### 3c. Record Exam Assessment (No Week Required)
```bash
curl -X POST https://your-worker.workers.dev/api/v1/grading/assessments/record \\
  -H "Content-Type: application/json" \\
  -d '{
    "studentId": "student-123",
    "subjectId": "math_basic3", 
    "termId": "term-2024-1",
    "assessmentType": "exam",
    "score": 16
  }'
```

### 4. Create a Term
```bash
curl -X POST https://your-worker.workers.dev/api/v1/terms \\
  -H "Content-Type: application/json" \\
  -d '{
    "schoolId": "school-123",
    "name": "First Term 2024",
    "startDate": "2024-09-01T00:00:00.000Z",
    "endDate": "2024-12-15T00:00:00.000Z",
    "totalWeeks": 12,
    "academicYear": "2024/2025"
  }'
```

### 5. Calculate Term Result
```bash
curl -X POST https://your-worker.workers.dev/api/v1/grading/term-results/calculate \\
  -H "Content-Type: application/json" \\
  -d '{
    "studentId": "student-123",
    "termId": "term-2024-1"
  }'
```

### 6. Check Promotion Status (Automatic After Final Assessments)
```bash
# Promotions are calculated automatically when assessments are recorded in final weeks
# View promotion results using:
curl https://your-worker.workers.dev/api/v1/promotions/preview/student-123/term-2024-1
```

## 🗄️ Database Schema

The system uses Firebase Firestore collections with multi-tenancy support:

- **schools**: School registration and configuration (multi-tenant root)
- **students**: Student registration with schoolId foreign keys
- **subjects**: Subject definitions with core subject flags
- **terms**: Academic terms with flexible week structure and schoolId
- **grade_records**: Individual assessment scores
- **subject_totals**: Calculated Nigerian weighted totals
- **term_results**: Complete term performance with rankings
- **promotion_results**: Promotion analysis and recommendations

All student-related data is isolated by schoolId for proper multi-tenancy.

## 🎮 Features Demo

### Nigerian Grading Workflow
1. **Setup**: Create term and register students
2. **Assessments**: Record weekly assessments (weeks 2-11)
3. **Summative**: Record summative tests (week 12 or 13, depending on the number provided when 'term' is created)  
4. **Exams**: Record examination scores (any time)
5. **Calculations**: Automatic subject totals using Nigerian weights
6. **Results**: Generate complete term results with rankings
7. **Automatic Promotions**: Promotions calculated automatically when final assessments are recorded

### Real-world Scenarios
- **Primary School Teacher**: Grade entire Basic_3 class across all subjects
- **Academic Analysis**: Track class performance and identify struggling students
- **Promotion Decisions**: Automated compliance with Nigerian education standards
- **Progress Monitoring**: Week-by-week assessment tracking

## 📈 Nigerian Education Standards Compliance

### Validated Against:
- Nigerian Universal Basic Education (UBE) guidelines
- Federal Ministry of Education assessment standards
- 12-week academic term calendar structure (or more)
- Primary education core subject requirements
- 40% minimum pass mark policy
- Promotion criteria for Basic 1-6 progression

### Key Validations:
- ✅ Assessment limits (10 weekly max, 1 summative, 1 exam)
- ✅ Week restrictions (weekly: 2-11, summative: 12)
- ✅ Core subject identification and requirements
- ✅ Weighted calculation accuracy (60% + 20% + 20%)
- ✅ Promotion criteria compliance
- ✅ Grade boundary enforcement

## 🔧 Configuration

### Environment Variables
```bash
FIREBASE_PROJECT_ID="your-firebase-project-id"
FIREBASE_CLIENT_EMAIL="your-service-account@project.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
ENVIRONMENT="production"
```

### Wrangler Configuration
```toml
name = "athena-beta"
main = "src/index.ts"
compatibility_date = "2024-09-23"

[vars]
FIREBASE_PROJECT_ID = "your-firebase-project-id"
ENVIRONMENT = "production"

# Add Firebase credentials as secrets
# wrangler secret put FIREBASE_CLIENT_EMAIL
# wrangler secret put FIREBASE_PRIVATE_KEY
```

## 🧪 Testing

### Manual Testing
```bash
# Health check
curl https://your-worker.workers.dev/health

# API documentation
curl https://your-worker.workers.dev/api

# System statistics
curl https://your-worker.workers.dev/api/v1/stats

# Nigerian system config
curl https://your-worker.workers.dev/api/v1/config/nigerian-system
```

### Data Validation
- Score limits enforced (0-60 for weekly, 0-20 for summative/exam)
- Week restrictions validated (weekly: 2-11, summative: 12)
- Grade level validation (Basic_1 through Basic_6)
- Assessment type validation (weekly, summative, exam)

## 📚 Documentation

- **Architecture**: `architecture.md` - Complete system design
- **API Reference**: `GET /api` endpoint for live documentation
- **Nigerian Standards**: `GET /api/v1/config/nigerian-system` for grading rules

## 🤝 Differences from Main Athena

| Feature | Main Athena | Athena-Beta |
|---------|-------------|-------------|
| Authentication | Janus integration | None (public API) |
| Teacher Model | Multi-teacher assignments | Single teacher only |
| Database | Firebase Firestore | Firebase Firestore |
| Multi-tenancy | Single school focus | Multi-school support |
| Student Management | Individual creation | Batch operations |
| Term Structure | Fixed weeks | Flexible 10-13 weeks |
| Deployment | Docker/Node.js | Cloudflare Workers |
| API Access | Role-based permissions | Open access |

## 🚀 Performance

### Cloudflare Workers Benefits
- **Global Edge**: Sub-50ms response times worldwide
- **Auto-scaling**: Handles traffic spikes automatically  
- **Zero Downtime**: Built-in redundancy and failover
- **Cost Efficient**: Pay-per-request pricing model

### Optimization Features
- **Cached Calculations**: Grade totals stored for quick retrieval
- **Efficient Queries**: Optimized Firebase Firestore queries with proper indexing
- **Batch Operations**: Bulk student creation and promotion processing
- **Multi-tenant Isolation**: School data completely separated for security
- **Minimal Dependencies**: Lightweight Hono framework with Firebase REST client

## 🎉 Success Metrics

✅ **Multi-Tenant School Management**: Complete school isolation and management
✅ **Automated Nigerian Curriculum**: Complete subject seeding for Basic 1-6 grades
✅ **Flexible Nigerian Grading System**: 10-13 week terms, weighted calculations
✅ **Batch Assessment Recording**: Efficient multi-subject score entry
✅ **40% Pass Mark Implementation**: Nigerian education standards compliance  
✅ **Real-time Calculations**: Instant subject totals and term results
✅ **Automatic Promotion Calculation**: Promotions calculated when final assessments recorded
✅ **Class Rankings**: Dynamic position calculations
✅ **Batch Operations**: Efficient bulk student creation and assessment management
✅ **Data Validation**: Term date uniqueness and comprehensive input validation
✅ **Firebase Integration**: Scalable NoSQL database with REST API
✅ **Production Ready**: Cloudflare Workers deployment with Firebase backend

---

**Built with Nigerian education standards in mind** 🇳🇬  
**Powered by Firebase & Cloudflare Workers** ⚡  
**Multi-Tenant School Management** 🏫  
**SchoolPilot - Transforming African Education** 🚀