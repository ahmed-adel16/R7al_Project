# R7al Project — Integration & Testing Checklist (Phase 1)

- **Owner:** Yousef Ashraf
- **Repository:** https://github.com/ahmed-adel16/R7al_Project
- **Integration Branch:** `integration`
- **Target Milestones:**
  - **Task 1 (Branch & Checklist):** Dec 07, 2026
  - **Task 2 (Full Flow & Demo):** Dec 11, 2026

---

## 1. Environment & Setup (For Task 2 & Friday Demo)

- **Mobile Build (Seif):** `[Link or path to runnable build]`
- **API Setup (Mohamed):** `[Base URL / local server start command / env notes]`
- **Sample / Mock Data Used:** `[List any mocked endpoints or sample responses here]`

### Steps to Run

1. `[Step 1: Start Mohamed's API server / verify environment variables]`
2. `[Step 2: Install and launch Seif's phone build]`
3. `[Step 3: Confirm the app connects to the API]`

---

## 2. Happy Path Checks (5 Normal Steps — In Order)

| # | Check | Action | Expected Result | Status | Owner | Next Action / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Choose a place** | On the **Home** or **Search Destinations** screen, search for or tap a valid destination card (e.g., `Paris` or `Bali`). | The app selects the destination and navigates to the destination details screen without errors. | `[ ] Pass / Fail` | | |
| **2** | **See place details** | On the destination details screen (`Paris, France`), switch between the `Overview`, `Attractions`, `Activities`, and `Food` tabs. | Each tab loads and displays the destination summary, attractions/items, ratings, and prices properly. | `[ ] Pass / Fail` | | |
| **3** | **Set preferences** | Open **Budget Calculator** (or **Travel Requirements**), set **Nights** (`1–14`, e.g., `4`) and **Travelers** (`1–6`, e.g., `2`) and select transport/requirements. | Total estimated budget and trip details update immediately based on the selected preferences. | `[ ] Pass / Fail` | | |
| **4** | **Generate a plan** | Tap **Save Plan** in **Budget Calculator** (or submit trip preferences to the planner API). | The app generates/saves the plan, displays the **"Plan Saved!"** confirmation dialog, and stores the trip plan. | `[ ] Pass / Fail` | | |
| **5** | **View the plan** | Tap **View Trip** (or open the **Trips** tab) and check both `Itinerary` and `Bookings` tabs. | The **My Trip** screen renders the destination, trip duration, itinerary items, and saved budget/stops in order. | `[ ] Pass / Fail` | | |

---

## 3. Edge Cases & Failure Checks (5 Error Scenarios)

| # | Check | Action | Expected Result | Status | Owner | Next Action / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **6** | **Unknown place** | Enter a non-existent place name (e.g., `AtlantisXYZ`) in **Search Destinations** (or scan a non-landmark photo in **Scan a Place**). | Search shows no matching cards with a clear message (or **Scan a Place** returns `"Unknown place"`) without crashing. | `[ ] Pass / Fail` | | |
| **7** | **Invalid days** | Attempt to set **Nights** below `1` (e.g., `0` or `-1`) or above `14` (e.g., `15` or `99`) in **Budget Calculator** / trip preferences. | The app blocks out-of-range values (clamps to `1–14` or displays a validation error) and prevents invalid plan generation. | `[ ] Pass / Fail` | | |
| **8** | **Empty list** | Select a category filter and search query with zero matches (e.g., `Beach` + `Paris`) in **Search Destinations**, or view **Trips** with no saved stops. | The app renders the clean empty-state message (`"No destinations match. Try another name or category."`) instead of a blank screen or crash. | `[ ] Pass / Fail` | | |
| **9** | **Planner failure** | Trigger plan generation or **R7al AI** / **Scan a Place** while the planner API is unreachable or returns an error. | The app catches the failure gracefully and shows a fallback/error message (e.g., `"Could not identify the photo..."` or planner error) without hanging or crashing. | `[ ] Pass / Fail` | | |
| **10** | **Retry** | Restore the API/connection and tap **Save Plan**, **Identify This Place**, or re-send the prompt in **R7al AI** to retry. | The retry request succeeds and displays the generated plan/response normally. | `[ ] Pass / Fail` | | |

---

## 4. Critical Issues & Demo Readiness

- **Open Critical Issues:** `[0 — Demo Ready / >0 — Demo Blocked]`
- **Demo Run Status:** `[ ] Ready for Friday Demo (Dec 11)`
