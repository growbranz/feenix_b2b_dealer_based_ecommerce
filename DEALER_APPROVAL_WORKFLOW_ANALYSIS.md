# Dealer Approval Workflow Analysis

## Current State

### ✅ What's Working

1. **Database Schema** - `profiles` table has `dealer_status` column with:
   - `PENDING` - Awaiting admin approval
   - `VERIFIED` - Approved dealer
   - `REJECTED` - Registration rejected
   - `SUSPENDED` - Temporarily suspended

2. **Registration Flow** - When dealer registers:
   - Creates auth user in Supabase
   - Auto-creates profile with `dealer_status = 'PENDING'`
   - Dealer can login immediately

3. **Admin Dealer Management** - Admin can:
   - View all dealers with status
   - Approve dealers (PENDING → VERIFIED)
   - Reject dealers (PENDING → REJECTED with reason)
   - Suspend dealers (VERIFIED → SUSPENDED)
   - Reactivate dealers (SUSPENDED → VERIFIED)
   - Delete dealers

4. **Product Creation Check** - Product actions verify dealer is VERIFIED before allowing product creation

### ❌ What's Missing

1. **Login Does Not Check dealer_status**
   - PENDING dealers can login and access dealer dashboard
   - REJECTED dealers can login and access dealer dashboard
   - Only blocked from creating products

2. **No "Awaiting Approval" Screen**
   - PENDING dealers see full dashboard but can't do much
   - Should show dedicated screen with admin contact info

3. **No Rejection Message**
   - REJECTED dealers don't see why they were rejected
   - Should show rejection reason with contact info

4. **Middleware Doesn't Block Access**
   - Middleware only checks role (ADMIN/DEALER)
   - Does not check dealer_status
   - Should block PENDING/REJECTED from dashboard

## Required Workflow

### Desired Flow

```
1. Dealer Registers
   ↓
   Status: PENDING
   ↓
   Dealer tries to login
   ↓
   Check dealer_status:
   - If PENDING → Show "Awaiting Approval" screen with admin contact info
   - If VERIFIED → Allow access to dealer dashboard
   - If REJECTED → Show rejection screen with reason and contact info
   - If SUSPENDED → Show suspension screen with contact info
   ↓
   Admin approves dealer
   ↓
   Status: VERIFIED
   ↓
   Dealer can login and use full dashboard (list products, purchase, etc.)
```

## Implementation Requirements

### 1. Update Middleware (`middleware.ts`)
- Add dealer_status check for dealer routes
- Redirect PENDING/REJECTED/SUSPENDED dealers to approval status page
- Only allow VERIFIED dealers to access `/dealer/*`

### 2. Create Approval Status Page (`/auth/approval-status`)
- Show appropriate message based on dealer_status
- **PENDING**: "Your account is awaiting admin approval"
  - Show admin email
  - Show admin phone number
  - Estimated approval time
- **REJECTED**: "Your registration was rejected"
  - Show rejection reason
  - Show admin contact info
  - Option to re-register
- **SUSPENDED**: "Your account has been suspended"
  - Show suspension reason (if available)
  - Show admin contact info
  - Contact admin for reactivation

### 3. Update Login Flow
- After successful authentication, check dealer_status
- Redirect to appropriate page:
  - VERIFIED → `/dealer`
  - PENDING/REJECTED/SUSPENDED → `/auth/approval-status`

### 4. Add Admin Contact Info to Settings
- Store admin email and phone in `settings` table
- Display on approval status page
- Make it configurable via admin dashboard

## Files to Modify

1. **middleware.ts** - Add dealer_status check
2. **app/auth/approval-status/page.tsx** - Create new page (NEW)
3. **app/auth/login/page.tsx** - Update redirect logic
4. **lib/auth/auth.helpers.ts** - Add helper to check dealer_status
5. **types/index.ts** - Add DealerStatus type if not present

## Database Changes Needed

None - schema already supports this workflow.

## Summary

**The database schema and admin functionality are complete.** The missing piece is the **login flow and middleware enforcement** to block unapproved dealers and show appropriate status screens.

This is a **critical security and UX gap** that should be fixed before launch.
