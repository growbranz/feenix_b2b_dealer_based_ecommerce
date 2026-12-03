# Feenix Repair - Complete Application Flow Documentation

## Overview
Feenix Repair is a B2B Dealer-to-Dealer Marketplace built with Next.js 16, Supabase, and TypeScript. The application consists of three main interfaces:
1. **Public Website** (`/`) - Product discovery and browsing
2. **Admin Dashboard** (`/admin`) - Platform management
3. **Dealer Dashboard** (`/dealer`) - Dealer operations

---

## Architecture

### Tech Stack
- **Frontend**: Next.js 16 (App Router), React, TypeScript
- **Styling**: Tailwind CSS 4, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Payment**: Razorpay
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **PDF**: PDFMake
- **Icons**: Lucide React

### Database Schema
- PostgreSQL with 15+ tables
- Key tables: `profiles`, `products`, `categories`, `brands`, `models`, `orders`, `payments`, `enquiries`, `messages`, `notifications`, `inventory`
- Row Level Security (RLS) policies
- UUID primary keys
- ENUM types for status fields

---

## 1. Authentication & Authorization Flow

### 1.1 User Registration
```
User visits /auth/register
↓
Fills registration form (name, business name, email, phone, password)
↓
Client validates with Zod schema
↓
Supabase Auth creates user in auth.users
↓
Database trigger creates profile in profiles table
↓
Profile created with:
  - role: 'DEALER'
  - dealer_status: 'PENDING'
  - is_active: false
↓
Shows success message
↓
Redirects to /auth/login
```

**Files**: `app/auth/register/page.tsx`, `supabase/migrations/20240828000003_update_dealer_registration_trigger.sql`

### 1.2 User Login
```
User visits /auth/login
↓
Enters email and password
↓
Client validates with Zod schema
↓
Supabase Auth authenticates user
↓
AuthProvider updates state (user, session, profile)
↓
Middleware checks session and role
↓
Redirect based on role and dealer_status:
  - ADMIN → /admin
  - DEALER + VERIFIED → /dealer
  - DEALER + PENDING/REJECTED/SUSPENDED → /auth/approval-status
```

**Files**: `app/auth/login/page.tsx`, `contexts/AuthProvider.tsx`, `middleware.ts`

### 1.3 Middleware Protection
```
Every request passes through middleware.ts
↓
Checks if route is protected (/admin, /dealer) or auth route
↓
Public routes (/, /categories, /products, /about, /contact) - no auth check
↓
For protected routes:
  - Checks if session exists
  - If no session → redirect to /auth/login
↓
For auth routes with session:
  - Fetches user profile (role, dealer_status)
  - ADMIN → redirect to /admin
  - DEALER + VERIFIED → redirect to /dealer
  - DEALER + PENDING/REJECTED/SUSPENDED → redirect to /auth/approval-status
↓
For protected routes with session:
  - ADMIN routes → only ADMIN role allowed
  - DEALER routes → only VERIFIED DEALER role allowed
  - If unauthorized → redirect to /unauthorized
```

**Files**: `middleware.ts`

### 1.4 Session Management
```
Application loads
↓
AuthProvider initializes
↓
Supabase Auth gets current session
↓
If session exists:
  - Fetch user profile from database
  - Update AuthProvider state
↓
Listen for auth state changes
↓
On auth change:
  - Update state
  - Fetch profile
  - Handle redirects
```

**Files**: `contexts/AuthProvider.tsx`

---

## 2. Dealer Registration & Approval Workflow

### 2.1 Registration Flow
```
Dealer registers via /auth/register
↓
Supabase Auth creates user
↓
Database trigger creates profile with:
  - role: 'DEALER'
  - dealer_status: 'PENDING'
  - is_active: false
↓
Dealer tries to login
↓
Middleware checks dealer_status
↓
If PENDING → redirect to /auth/approval-status
```

### 2.2 Approval Status Page
```
Dealer with PENDING/REJECTED/SUSPENDED status visits /auth/approval-status
↓
Shows appropriate message based on status:
  - PENDING: "Account Awaiting Approval" with admin contact info
  - REJECTED: Shows rejection reason with admin contact info
  - SUSPENDED: "Account Suspended" with admin contact info
↓
Admin contact info displayed:
  - Email: feenixrepair@gmail.com
  - Phone: 8608991445
↓
"Browse Products" button → redirects to public website
↓
"Logout" button → logs out and redirects to login
```

**Files**: `app/auth/approval-status/page.tsx`

### 2.3 Admin Approval Flow
```
Admin logs in → /admin/dealers
↓
Views list of all dealers with status
↓
Clicks "Approve" on PENDING dealer
↓
Server action approveDealer() called:
  - Checks admin authorization
  - Updates dealer_status to 'VERIFIED'
  - Sets is_active to true
  - Sets verified_at timestamp
  - Clears rejection_reason
  - Logs activity
  - Sends notification (non-critical)
↓
Page refreshes to show updated status
↓
Dealer can now login and access /dealer dashboard
```

**Files**: `lib/admin/dealers-service.ts`, `components/admin/dealers/dealer-management.tsx`

### 2.4 Dealer Status States
- **PENDING**: Awaiting admin approval (default for new dealers)
- **VERIFIED**: Approved dealer with full access
- **REJECTED**: Registration rejected (with reason)
- **SUSPENDED**: Temporarily suspended by admin

---

## 3. Public Website Flow

### 3.1 Homepage
```
User visits /
↓
Server-side rendering (SSR)
↓
Fetches data:
  - Marketplace stats
  - Testimonials
  - Categories
  - Featured products
↓
Renders components:
  - Hero section
  - Banner carousel
  - Brand marquee
  - Feature showcase
  - Product showcase
  - Testimonials carousel
  - Categories grid
  - Featured products
↓
No authentication required
```

**Files**: `app/(website)/page.tsx`, `app/(website)/layout.tsx`

### 3.2 Product Browsing
```
User visits /categories
↓
Fetches all active categories with product counts
↓
Displays category cards with product counts
↓
User clicks category → /categories/[slug]
↓
Fetches products in that category
↓
Displays product listing with filters
```

**Files**: `app/(website)/categories/page.tsx`, `lib/categories/public.ts`

### 3.3 Product Details
```
User visits /products/[slug]
↓
Fetches product details:
  - Product info
  - Brand, model, category
  - Product images
  - Dealer info
  - Related products
↓
Displays product page with:
  - Image gallery
  - Product specifications
  - Price and availability
  - Dealer information
  - Enquiry button
↓
User clicks "Enquire" → redirects to login or opens enquiry form
```

**Files**: `app/(website)/products/[slug]/page.tsx`

---

## 4. Admin Dashboard Flow

### 4.1 Admin Login
```
Admin visits /auth/login
↓
Enters credentials (feenixrepair@gmail.com / Admin@123)
↓
Supabase Auth authenticates
↓
Middleware checks role = 'ADMIN'
↓
Redirects to /admin
```

### 4.2 Admin Dashboard
```
Admin visits /admin
↓
Server-side rendering
↓
Fetches dashboard data:
  - Total dealers
  - Total products
  - Total orders
  - Total revenue
  - Recent activities
  - Charts data
↓
Renders dashboard components:
  - Welcome card
  - Stat grid
  - Quick actions
  - Admin widgets
  - Charts
  - Recent activities
```

**Files**: `app/admin/page.tsx`, `components/admin/dashboard/`

### 4.3 Dealer Management
```
Admin visits /admin/dealers
↓
Fetches all dealers with:
  - Profile info
  - Dealer status
  - Product count
  - Order count
  - Registration date
↓
Displays dealer management table
↓
Admin can:
  - Approve dealer (PENDING → VERIFIED)
  - Reject dealer (PENDING → REJECTED with reason)
  - Suspend dealer (VERIFIED → SUSPENDED)
  - Reactivate dealer (SUSPENDED → VERIFIED)
  - Delete dealer
↓
All actions update dealer_status in database
↓
Activity logged
↓
Notification sent (non-critical)
```

**Files**: `app/admin/dealers/page.tsx`, `lib/admin/dealers-service.ts`

### 4.4 Product Management
```
Admin visits /admin/products
↓
Fetches all products with dealer info
↓
Displays product management table
↓
Admin can:
  - View product details
  - Moderate products
  - Approve/reject listings
  - Manage inventory
```

**Files**: `app/admin/products/page.tsx`

### 4.5 Order Management
```
Admin visits /admin/orders
↓
Fetches all orders with buyer/seller info
↓
Displays order management table
↓
Admin can:
  - View order details
  - Update order status
  - Handle disputes
  - View payment status
```

**Files**: `app/admin/orders/page.tsx`

---

## 5. Dealer Dashboard Flow

### 5.1 Dealer Login (VERIFIED)
```
Dealer visits /auth/login
↓
Enters credentials
↓
Supabase Auth authenticates
↓
Middleware checks role = 'DEALER' and dealer_status = 'VERIFIED'
↓
Redirects to /dealer
```

### 5.2 Dealer Dashboard
```
Dealer visits /dealer
↓
Server-side rendering with auth check
↓
Fetches dashboard data:
  - Total products
  - Total orders
  - Total revenue
  - Pending enquiries
  - Recent products
  - Product status data
  - Monthly uploads
  - Inventory by category
↓
Renders dealer dashboard with:
  - Stats cards
  - Charts
  - Recent products
  - Quick actions
```

**Files**: `app/dealer/page.tsx`, `components/dealer/dashboard-page.tsx`

### 5.3 Product Management
```
Dealer visits /dealer/products
↓
Fetches dealer's products
↓
Displays products table with:
  - Product image
  - Title
  - Brand, model, category
  - Price
  - Stock
  - Status
↓
Dealer can:
  - Add new product → /dealer/products/add
  - Edit product → /dealer/products/[id]
  - Duplicate product
  - Delete product
  - View product details
↓
Product actions check dealer_status = 'VERIFIED'
```

**Files**: `app/dealer/products/page.tsx`, `lib/dealer/product-actions.ts`

### 5.4 Adding Product
```
Dealer clicks "Add Product"
↓
Navigates to /dealer/products/add
↓
Fills product form:
  - Category, brand, model
  - Title, description
  - Price, stock
  - Images upload
  - Warranty info
↓
Client validates with Zod
↓
Server action creates product:
  - Checks dealer_status = 'VERIFIED'
  - Creates product in database
  - Uploads images to storage
  - Creates inventory records
↓
Redirects to /dealer/products
```

**Files**: `app/dealer/products/add/page.tsx`, `lib/dealer/product-actions.ts`

### 5.5 Order Management
```
Dealer visits /dealer/orders
↓
Fetches dealer's orders (as buyer and seller)
↓
Displays orders with status
↓
Dealer can:
  - View order details
  - Update order status (if seller)
  - Track shipments
  - View payment status
```

**Files**: `app/dealer/orders/page.tsx`

### 5.6 Enquiry Management
```
Dealer visits /dealer/enquiries
↓
Fetches dealer's enquiries (received and sent)
↓
Displays enquiries with status
↓
Dealer can:
  - View enquiry details
  - Accept/reject enquiry (if seller)
  - Send messages
  - Convert to order
```

**Files**: `app/dealer/enquiries/page.tsx`

### 5.7 Inventory Management
```
Dealer visits /dealer/inventory
↓
Fetches dealer's inventory
↓
Displays inventory with stock levels
↓
Dealer can:
  - View stock levels
  - Update stock
  - Add inventory
  - View low stock alerts
```

**Files**: `app/dealer/inventory/page.tsx`

---

## 6. Data Flow Diagrams

### 6.1 Registration Flow
```
User → Register Form → Supabase Auth → Database Trigger → Profile (PENDING)
                                                            ↓
                                                      Middleware Check
                                                            ↓
                                              PENDING → Approval Status Page
                                              VERIFIED → Dealer Dashboard
```

### 6.2 Product Listing Flow
```
Dealer → Add Product Form → Validation → Server Action
                                            ↓
                                    Check dealer_status
                                            ↓
                                    VERIFIED → Create Product
                                    PENDING → Error
                                            ↓
                                    Upload Images → Create Inventory
                                            ↓
                                    Redirect to Products List
```

### 6.3 Order Flow
```
Buyer → Browse Products → Enquire → Seller Responds
                                    ↓
                            Create Order → Payment Processing
                                    ↓
                            Order Status Updates → Shipping
                                    ↓
                            Delivery → Completion
```

---

## 7. Security Features

### 7.1 Authentication
- Supabase Auth for user authentication
- HTTP-only cookies for session management
- Automatic session refresh
- Password reset flow

### 7.2 Authorization
- Role-based access control (ADMIN/DEALER)
- Dealer status verification (PENDING/VERIFIED/REJECTED/SUSPENDED)
- Middleware route protection
- Server-side auth checks

### 7.3 Database Security
- Row Level Security (RLS) policies
- Foreign key constraints
- Cascade deletes
- UUID primary keys

---

## 8. Key Files Reference

### Authentication
- `middleware.ts` - Route protection and auth checks
- `contexts/AuthProvider.tsx` - Auth state management
- `lib/auth/auth.service.ts` - Auth operations
- `lib/auth/auth.helpers.ts` - Auth helpers
- `app/auth/login/page.tsx` - Login page
- `app/auth/register/page.tsx` - Registration page
- `app/auth/approval-status/page.tsx` - Approval status page

### Admin
- `app/admin/page.tsx` - Admin dashboard
- `app/admin/dealers/page.tsx` - Dealer management
- `lib/admin/dealers-service.ts` - Dealer operations

### Dealer
- `app/dealer/page.tsx` - Dealer dashboard
- `app/dealer/products/page.tsx` - Product management
- `lib/dealer/product-actions.ts` - Product operations
- `lib/dealer/dashboard-service.ts` - Dashboard data

### Public Website
- `app/(website)/page.tsx` - Homepage
- `app/(website)/categories/page.tsx` - Categories
- `app/(website)/products/[slug]/page.tsx` - Product details

### Database
- `supabase/migrations/` - All database migrations
- `DATABASE_SCHEMA.md` - Schema documentation

---

## 9. Environment Variables Required

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

---

## 10. Summary

The Feenix Repair application follows a clear separation of concerns:

1. **Public Website** - No authentication required, focuses on product discovery
2. **Admin Dashboard** - Full platform management, requires ADMIN role
3. **Dealer Dashboard** - Dealer operations, requires DEALER role with VERIFIED status

The authentication flow ensures:
- New dealers start with PENDING status
- Only VERIFIED dealers can access dealer dashboard
- Admin has full control over dealer approval
- Middleware enforces role and status checks at every protected route

The data flow ensures:
- Server-side rendering for performance
- Proper error handling and validation
- Activity logging for audit trails
- Notifications for important events
