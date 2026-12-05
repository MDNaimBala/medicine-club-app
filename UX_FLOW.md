# Medicine Club App — UX & Interaction Flow (4 Core Screens)

This document breaks down the user experience (UX), click paths, and interactions across the 4 primary onboarding and dashboard screens of the **Medicine Club** application.

---

## 🗺️ High-Level User Journey

```mermaid
flowchart TD
    Splash["1. Splash Screen\n(Branding & Logo)"]
    SignIn["2. Sign In Screen\n(Credentials & Legal Check)"]
    Terms["3. Legal Agreement\n(Terms & Privacy Tabs)"]
    Home["4. Home Dashboard\n(Overview & Navigation)"]

    Splash -->|"Auto-timer (2s) or Tap"| SignIn
    SignIn -->|"Click 'Terms & Conditions' or 'Privacy Policy' link"| Terms
    Terms -->|"Click '← Back' (returns to login)"| SignIn
    Terms -->|"Check both boxes + Click 'Accept & Continue'"| SignIn
    SignIn -->|"Click 'Sign In' (with valid credentials)"| Home
    SignIn -->|"Click 'Continue as guest'"| Home
```

---

## 📱 Detailed Screen-by-Screen Breakdown

---

### Screen 1: Splash Screen (`Splash - Branding`)

#### 🎯 Purpose
The introduction screen that welcomes the user, establishes the healthcare brand identity ("Medicine Club — Clinical Excellence"), and loads background configurations.

#### 👁️ What the User Sees
* **Background**: Medical Deep Red (`#C62828`).
* **Center**: White circular logo badge with bold **"MC"** initials.
* **Branding Text**: 
  * Headline: **"Medicine Club"**
  * Subtitle: **"CLINICAL EXCELLENCE"** (letter-spaced uppercase).
* **Bottom Indicator**: 3 minimal dots (with the center dot active).
* **Atmospheric Accents**: Subtle floating medical icons (`monitor_heart`, `medical_services`).

#### 🖱️ Interactions ("Which Click Goes Where?")
| User Action | Trigger / Element | Destination / Result |
| :--- | :--- | :--- |
| **Wait (Default)** | 2.0-second auto-timer | Automatically navigates to **Sign In Screen** |
| **Tap Screen** | Tap anywhere on the viewport | Skips animation and immediately opens **Sign In Screen** |

---

### Screen 2: Sign In Screen (`Sign In - Simple`)

#### 🎯 Purpose
The gatekeeper screen where existing members authenticate, read legal policies, or choose to browse as a guest.

#### 👁️ What the User Sees
* **Header Icon**: Red rounded medical kit badge with `medical_services` icon.
* **Title**: **"Medicine Club"**
* **Form Inputs**:
  1. **Email Field**: With `mail` icon and placeholder `"Enter your email"`.
  2. **Password Field**: With `lock` icon, masked bullets (`••••••••`), and an eye icon (`visibility`) to toggle password visibility.
* **Consent Checkboxes**:
  * Checkbox 1: *"I agree to the Terms & Conditions"* (with a clickable link).
  * Checkbox 2: *"I agree to the Privacy Policy"* (with a clickable link).
* **Primary Button**: Large red **"Sign In"** button with login icon.
* **Secondary Link**: *"Continue as guest"*.

#### 🖱️ Interactions ("Which Click Goes Where?")
| User Action | Trigger / Element | Destination / Result |
| :--- | :--- | :--- |
| **Toggle Password Visibility** | Eye icon button (`visibility`) | Switches password field between masked text (`••••`) and plain visible text. |
| **Click "Terms & Conditions"** | Text link in checkbox #1 | Navigates to **Legal Agreement Screen** (opens directly on the *Terms & Conditions* tab). |
| **Click "Privacy Policy"** | Text link in checkbox #2 | Navigates to **Legal Agreement Screen** (opens directly on the *Privacy Policy* tab). |
| **Check / Uncheck boxes** | Checkbox inputs | Toggles user agreement state. Both must be checked to enable sign-in. |
| **Click "Sign In"** | Red CTA Button | Validates email & password + checks consent. If valid, redirects to **Home Dashboard**. |
| **Click "Continue as guest"** | Text link below button | Bypasses credentials and enters **Home Dashboard** in guest mode (read-only for sensitive blood actions). |

---

### Screen 3: Legal Agreement Screen (`Terms & Conditions - Tabbed Variant`)

#### 🎯 Purpose
Allows users to read the full legal clauses, switch languages, review the privacy policy, and explicitly accept legal terms before proceeding.

#### 👁️ What the User Sees
* **Top App Bar**:
  * Left: `←` Back arrow button.
  * Center: Gavel icon + **"Legal Agreement"** title.
  * Right: Language selector pill (**"🌐 EN"**).
* **Segmented Tab Switcher**:
  * Tab 1: **"Terms & Conditions"** (Acceptance, Use License, Medical Disclaimer).
  * Tab 2: **"Privacy Policy"** (Information Collection, How We Use Information, Data Security).
* **Scrollable Content**: Formatted legal terms with bold section headers.
* **Sticky Bottom Action Sheet**:
  * Checkbox 1: *"I agree to the Terms & Conditions"*
  * Checkbox 2: *"I agree to the Privacy Policy"*
  * Action Button: **"Accept & Continue"** (greyed out and disabled until **both** checkboxes are ticked).

#### 🖱️ Interactions ("Which Click Goes Where?")
| User Action | Trigger / Element | Destination / Result |
| :--- | :--- | :--- |
| **Click "←" (Back)** | Top-left arrow button | Returns back to **Sign In Screen** without saving changes. |
| **Click Language ("EN")** | Top-right language button | Toggles / opens language picker (e.g., English / Bengali). |
| **Click "Terms & Conditions" tab** | Left tab pill | Switches body content to display Terms text; highlights active tab. |
| **Click "Privacy Policy" tab** | Right tab pill | Switches body content to display Privacy Policy text; highlights active tab. |
| **Check Checkbox 1 or 2** | Checkbox inputs | Dynamic validation check. If **both** are checked, the **"Accept & Continue"** button lights up red and becomes clickable. |
| **Click "Accept & Continue"** | Bottom red button (when enabled) | Stores user acceptance and returns to **Sign In Screen** (with both checkboxes pre-checked) or directly to **Home Dashboard**. |

---

### Screen 4: Home Dashboard (`Home Dashboard`)

#### 🎯 Purpose
The main control center of the Medicine Club app. Displays real-time blood stock counts, urgent blood requirements, quick actions, and main navigation tabs.

#### 👁️ What the User Sees
* **Top Header**:
  * Text greeting: *"WELCOME BACK"* / **"Hello, Medicinian"**
  * Avatar: Red circular avatar button (`person` icon) on the right.
* **Quick Action Buttons** (4-column icon grid):
  1. `Add Blood` (plus in circle)
  2. `Request` (blood drop)
  3. `Find Donor` (person with magnifying glass)
  4. `Create Event` (calendar)
* **Emergency Banner**:
  * Bright red card with warning watermark.
  * Text: **"Urgent Blood Needed — O- Negative required at Central Hospital."**
  * White Button: **"Respond"**.
* **Inventory Status Grid**:
  * Header: **"Inventory Status"** with a **"View All"** link.
  * 8 blood type cards showing unit numbers:
    * `A+` (12 Units), `B+` (08 Units), `O+` (24 Units), `AB+` (05 Units)
    * `A-` (02 Units — red outline warning: *Low Stock*)
    * `B-` (04 Units)
    * `O-` (01 Units — red outline warning: *Critical Stock*)
    * `AB-` (03 Units)
* **Floating Action Button (FAB)**:
  * Red circular `+` button anchored at the bottom-right.
* **Bottom Navigation Bar** (5 Tabs):
  * **Home** (active, red highlighted)
  * **Blood**
  * **Donors**
  * **Programs**
  * **Profile**

#### 🖱️ Interactions ("Which Click Goes Where?")
| User Action | Trigger / Element | Destination / Result |
| :--- | :--- | :--- |
| **Click Profile Avatar** | Top-right avatar circle | Navigates to **Profile & Approvals Screen** (`/profile`). |
| **Click "Add Blood"** | Quick action #1 | Opens **Add Blood Entry Screen** (`/blood/add`). |
| **Click "Request"** | Quick action #2 | Opens **Request Blood Form** (`/blood/request`). |
| **Click "Find Donor"** | Quick action #3 | Opens **Donor Directory / Donor List** (`/donors`). |
| **Click "Create Event"** | Quick action #4 | Opens **Event Creation / Programs Screen** (`/programs`). |
| **Click "Respond" (Emergency)** | White button on red emergency card | Opens the **Emergency Donation / Dispatch Sheet** for O- Negative at Central Hospital. |
| **Click "View All" (Inventory)** | Header link above blood cards | Opens the complete **Blood Inventory Details** page (`/blood`). |
| **Click an individual Blood Card** | E.g., click `O-` or `A+` card | Filters inventory or opens donor list matching that blood group. |
| **Click Floating `+` Button** | Bottom-right red FAB | Quick Action launcher (opens a bottom sheet to quickly add blood or post an urgent request). |
| **Click Bottom Nav Tabs**: | | |
| ↳ **Home** | Tab 1 | Stays on / reloads Home Dashboard (`/`). |
| ↳ **Blood** | Tab 2 | Navigates to Blood Inventory & Management (`/blood`). |
| ↳ **Donors** | Tab 3 | Navigates to Donor Directory (`/donors`). |
| ↳ **Programs** | Tab 4 | Navigates to Club Programs & Events (`/programs`). |
| ↳ **Profile** | Tab 5 | Navigates to User Profile, Badges & Pending Approvals (`/profile`). |

---

## 💡 Key UX Decisions & Architecture for React (Web)

1. **Routing Strategy (React Router)**:
   * `/splash` → Splash Screen
   * `/login` → Sign In Screen
   * `/terms` → Legal Agreement Screen (supports query param `?tab=privacy` or `?tab=terms`)
   * `/` → Home Dashboard
   * App Logo in Header must always link to `/` to satisfy desktop navigation rules.

2. **Mobile Frame on Desktop**:
   * Because Stitch screens are designed at 390px mobile viewport, on desktop browsers we center the view within a clean, centered container (`max-w-md mx-auto`) with responsive margins so the UI retains its exact intended proportions.

3. **State Management**:
   * `authContext` or `useAuth`: Tracks whether user is logged in, logged in as guest, and whether terms are accepted.
   * `termsAccepted`: Remembers user checkbox state between the Terms modal/page and the Sign In form.

