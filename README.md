# GebeyaNet

Privacy-Protected Marketplace where buyers and sellers connect without exposing seller phone numbers publicly.

## Business Vision

GebeyaNet is a marketplace platform similar to eBay or Facebook Marketplace, but with a controlled contact model:

- Sellers can post products and include their phone number privately.
- Buyers can browse products and show interest.
- Public users never see seller phone numbers directly.
- Communication starts through platform actions like **Contact Seller** or **Request Call**.

This protects seller privacy, reduces spam calls, and lets the platform manage trust and communication flow.

## Core Business Model

GebeyaNet follows a **Privacy-Protected Marketplace** approach.

### 1) Free Basic Listing
- Sellers can create standard listings at no cost.
- Helps quickly grow product supply and user activity.

### 2) Featured Paid Listing
- Sellers can pay to boost listing visibility.
- Featured listings appear in premium placements (home/feed/category top areas).

### 3) Premium Seller Subscription
- Monthly plan for sellers who want extra tools and exposure.
- Example premium benefits:
	- higher listing limits
	- featured credits
	- priority placement
	- better analytics (future)

### 4) Future Paid Contact Leads
- Later monetization option where qualified contact requests can be paid.
- Could be pay-per-lead or credit-based.

## Roles and Responsibilities

### Buyer
- Browse listings by category
- View product details
- Send contact/call requests
- Cannot view seller phone numbers directly

### Seller
- Create and edit listings
- Manage profile
- Receive buyer contact requests in dashboard
- Phone number stays private in backend/system records

### Admin
- View all users and listings
- Monitor or approve listings
- Manage contact requests
- View hidden seller phone numbers when needed for system/admin operations

## Product Workflow

1. Seller posts product (title, description, price, category, image, phone).
2. Seller phone is stored privately.
3. Buyer discovers product and clicks **Contact Seller** / **Request Call**.
4. Platform creates a contact request.
5. Seller reviews request in dashboard.
6. Admin can monitor requests and content quality.

## Why Hidden Phone Numbers Matter

- Reduces unwanted spam calls and harassment risk
- Improves seller trust and willingness to list
- Creates a measurable lead funnel for future monetization
- Makes moderation and safety controls easier

## Current Implementation (Frontend MVP)

Tech stack:

- React (Vite)
- Tailwind CSS
- React Router

Implemented pages include:

- Home
- Browse Listings
- Product Details
- Categories
- Contact Seller form
- Login / Signup
- Seller Dashboard
- Post Item / Create Listing / Edit Listing
- Seller Contact Requests
- Seller Profile
- Admin Dashboard
- Admin Users / Listings / Hidden Phones
- Admin Contact Requests / Moderation

Design/UX delivered:

- Responsive layout for mobile, tablet, desktop
- Page transition animations
- Hover and card motion effects
- Global footer

## Roadmap

### Phase 1 (Done)
- Frontend-only interactive demo with mock data

### Phase 2 (Next)
- Backend API (Node.js + Express)
- MongoDB database models for users, listings, contact requests
- Auth + role-based access
- Secure private phone storage and admin-only visibility

### Phase 3
- Payments for featured listings and premium plans
- Lead monetization
- Notifications and analytics

## Local Development

From `frontend` folder:

- `npm install`
- `npm run dev`
- `npm run build`

## Deployment

Recommended hosting: **Vercel** (frontend).

If using Vercel, set:

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`

## Project Name Options

- Privacy-Protected Marketplace (recommended)
- Controlled Contact Marketplace Model
- Lead-Based Marketplace Model