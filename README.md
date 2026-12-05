# Medicine Club

A mobile-first React + TypeScript + Tailwind CSS web application for **Medicine Club**, built from the **Clinical Precision** design system (`DESIGN.md`).

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS (with Clinical Precision design tokens)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Typecheck and build for production
npm run build
```

## Project Structure

- `src/pages/` — Core screens (Home Dashboard, Blood Inventory, Add Blood, Request Blood, Pending Approvals, Donors, Profile, Sign In, Legal Agreement)
- `src/components/` — Reusable UI components (`BottomNavBar`, `BloodInventoryCard`, `BloodStockAccordion`, `BloodApprovalCard`, `DonorCard`, `EmergencyBanner`, etc.)
- `src/hooks/` — Custom state & form hooks (`useAuth`, `useBloodInventory`, `useAddBloodForm`, `useRequestBloodForm`, `useBloodApprovals`, `useDonors`, `useProfile`, `useLegalAgreement`)
- `src/data/` — Centralized mock data (`mockData.ts`)
- `DESIGN.md` — Clinical Precision design system specification
