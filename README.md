# R7al · Mobile travel guide

R7al is a graduation-project design prototype for travelers exploring Egypt. It brings destination discovery, itinerary planning and on-trip guidance into one interface. The prototype uses HTML, CSS and JavaScript to test the experience before building the mobile app in Flutter.

## Open the prototype

Open [index.html](index.html) in a modern browser. Keep the scripts, styles, assets and Docs folder beside it. No build step or account is required to explore the design. Reloading starts a fresh sample session. Some destination images and optional services require network access.

![R7al desktop home](desktop.png)

## R7al logo

The approved logo uses a journey line through the R and 7, and a globe with a navigation arc inside the a. The [original supplied artwork](assets/r7al-logo/approved-reference.jpg) is preserved. The UI uses a transparent edited wordmark with a taller lowercase a and a proportionally enlarged globe. SVG files wrap the original raster artwork and are not editable vector paths. The wordmark has an alpha-transparent background. The launch version is white for contrast. [Download the exports](assets/r7al-logo.zip).

## Launch and tutorial

The launch screen and first tutorial use the original artwork from pages 6 and 7 of the [UI reference](Docs/R7al%20-%20Travel%20App%20UI.pdf). Tap the launch image or wait for it to advance. Use Next to move through the four tutorial steps, then open the sample sign-in screen. The first tutorial uses a split layout on wide displays. Home shortcuts and bottom navigation reuse the vector shapes from page 9.

![Launch, first tutorial and Home](launch-preview.png)

## Try the travel flow

1. On Home, swipe the Egypt banner or select a dot to change destinations. Open a city to browse attractions, activities and food.
2. Bookmark a destination and reopen it under Saved. Try search and the category filters.
3. Choose **Plan This City** and open **My trips** to review the sample itinerary and bookings.
4. Open **My Planner** from the home header or desktop sidebar. Compare the current activity with the next stop, then choose **Finish** and **Undo**.
5. Use **Plan a budget** to estimate costs and save a plan. Check **Recent plans** in My Planner.
6. Open **Feature map** to review scope, filter by design stage and inspect related screens.

## My Planner and the countdown

My trips holds the itinerary and bookings. My Planner answers “What am I doing now, and how much time do I have?” It groups activities into **Happening now**, **Up next** and **Recently finished**. The second column on desktop contains recent plans, saved places and any unscheduled wellness stops. On phones these follow the timeline.

![My Planner with activity countdowns](planner.png)

The prototype starts its sample clock at **1:15 PM on 12 April** when My Planner first opens. Hotel check-in ends at 1:30 PM. The afternoon visit runs from 3 PM to 5 PM. These are demonstration times, independent of the computer’s local time.

Each countdown uses two fields with leading zeros and a visible unit label. The largest applicable unit comes first. Smaller units below the second field are omitted.

| Time remaining | Display | Example | Meaning |
| --- | --- | --- | --- |
| At least one week | wk:day | 02:03 | 2 weeks and 3 days |
| One day to under a week | day:hr | 03:06 | 3 days and 6 hours |
| One hour to under a day | hr:min | 01:45 | 1 hour and 45 minutes |
| Under one hour | min:sec | 14:59 | 14 minutes and 59 seconds |

- **Starts in** counts down to an upcoming visit. At its start, the visit moves to Happening now and the label becomes **Ends in**.
- At the end time, the visit moves to Recently finished and the timer disappears. Finished activities never display negative values.
- **Finish** marks an activity complete early. **Undo** restores the state appropriate to the sample clock. A naturally ended activity stays ended.
- The clock derives remaining time from elapsed time and updates once a second while visible. Navigating away and returning preserves elapsed time. Reloading resets the demonstration.
- The sample itinerary demonstrates hours and minutes. The same formatter supports future multi-day and multi-week activities. For Flutter, use dated start and end times in the destination time zone and recalculate when the app resumes.

## Screen design

| Screen | Design intent |
| --- | --- |
| Home | Personal greeting, destination search, featured city, bookmarks and a short route into My Planner. |
| Destinations | Search and filter cities. Use the city detail screen to explore a place before planning. |
| Saved | Revisit bookmarked destinations and hotels. Local browser storage is used when available. |
| My trips | Review the itinerary, booking examples and wellness stops. |
| My Planner | Track current and upcoming visits, review finished activities and reopen saved plans. |
| Ask R7al and Scan a place | Explore conversational planning and landmark identification. Live results depend on the host integration. |
| Transport and hotels | Compare illustrative choices and explore filters. Prices and availability are sample data. |
| Healthcare and wellness | Explore assistance, contacts and wellness destinations. Emergency screens are demonstrations. |
| Profile and settings | Review personal preferences and account controls. |
| Feature map | Inspect design coverage and follow links to relevant screens. This is a project review tool. |

## Visual language

The design retains the original R7al palette and rounded controls. Egyptian photography identifies destinations. The same icons and labels connect mobile shortcuts with desktop navigation.

| Element | Specification |
| --- | --- |
| Navy #0B2D5B | Primary navigation, planner button, headings and active states |
| Sky blue #38BDF8 | Brand highlights and light blue surfaces, with deeper blues for readable controls |
| Orange #F97316 | Small brand accents and location details |
| White and #F1F5F9 | Cards, search fields and page backgrounds |
| Typography | Poppins for display text where available, Inter and system sans-serif for interface text. Timers use tabular digits. |
| Components | Rounded cards, icon buttons, labeled actions, filter chips, dialogs and a swipeable photo banner |

## Responsive behavior and accessibility

- **Below 800 px** the prototype uses a mobile layout with bottom navigation. Home keeps service shortcuts visible. Smaller phones can wrap the header and button rows.
- **From 800 px** the app fills the browser viewport. A persistent sidebar gives access to travel tools and personal screens. The main area scrolls independently.
- **From 1000 px** My Planner uses two columns. On wider desktops, popular destinations appear four across. Reading and form areas remain constrained for legibility.
- Adjacent actions share the available width and wrap when they cannot fit. Preserve visible focus indicators, descriptive names for icon buttons and readable labels at increased text sizes.
- The timer combines a text label with digits and units. Updates should leave keyboard focus on the current control and avoid announcing each second to screen readers.

## Feature map

The [34-feature matrix](Docs/Ra7aL_All_34_Features_3_Competitors_Matrix.pdf) supplies project scope. The [earlier comparison](Docs/Ra7aL_Feature_Matrix.pdf) provides context. Design stage describes screen coverage only. Designed means a screen is available for review. Partial marks an incomplete flow. Planned means no dedicated screen yet. Excluded marks work outside the proposed scope. My Planner extends the itinerary experience without adding a new matrix number.

| ID | Feature | Area | Scope | Design stage |
| --- | --- | --- | --- | --- |
| 1 | Globe & country selection | Explore | MVP | Partial |
| 2 | Destination discovery | Explore | MVP | Designed |
| 3 | AI itinerary generation | Trips | MVP | Partial |
| 4 | Conversational planning | Trips | MVP | Partial |
| 5 | Itinerary map & navigation | Trips | MVP | Planned |
| 6 | Save & edit itineraries | Trips | MVP | Partial |
| 7 | Budget calculator | Trips | MVP | Designed |
| 8 | Local transport | Trips | MVP | Partial |
| 9 | Camera-to-Story | Explore | MVP | Partial |
| 10 | Safety & emergency contacts | Care | MVP | Partial |
| 11 | Traveler stories & ratings | Explore | Phase 2 | Planned |
| 12 | Visa & entry documents | Trips | Conditional | Partial |
| 13 | Service links | Trips | Conditional | Planned |
| 14 | Flight comparison | Trips | Conditional | Designed |
| 15 | Hotel search | Trips | Conditional | Designed |
| 16 | Expense tracking | Trips | Phase 2 | Partial |
| 17 | Offline maps & trips | Trips | Phase 2 | Planned |
| 18 | Import existing bookings | Trips | Phase 2 | Partial |
| 19 | Collaborative editing | Trips | Phase 2 | Planned |
| 20 | Accessible routes | Trips | Phase 2 | Planned |
| 21 | Fair prices & scam guidance | Explore | Phase 2 | Planned |
| 22 | Lost document recovery | Care | Phase 2 | Planned |
| 23 | Document wallet | Trips | Phase 2 | Planned |
| 24 | Disruption assistance | Trips | Phase 2 | Planned |
| 25 | Live safety alerts | Care | Phase 2 | Planned |
| 26 | Offline translation | Explore | Phase 2 | Planned |
| 27 | Medication rules | Care | Out of scope | Excluded |
| 28 | Healthcare assistance | Care | Out of scope | Excluded |
| 29 | Medical records wallet | Care | Out of scope | Excluded |
| 30 | Emergency dispatch | Care | Out of scope | Excluded |
| 31 | Reservations & payment | Trips | Out of scope | Excluded |
| 32 | Travel insurance | Care | Out of scope | Excluded |
| 33 | Smart Tour Mode | Trips | MVP | Planned |
| 34 | Medical tourism planner | Care | Conditional | Partial |

## Design files and handoff

- [index.html](index.html) contains the prototype shell, screen templates, navigation and sample data.
- [journal.js](journal.js) contains the home gallery, desktop menu, planner timeline and countdown formatter.
- [explore.css](explore.css) defines responsive layouts, shared controls and planner styling.
- [tracker.js](tracker.js) contains the interactive feature register. Update the table above when its stages change.
- [assets](assets/) contains destination photography. [Docs](Docs/) preserves the proposal, comparison matrices, original demo and earlier design studies.

The Flutter handoff should preserve the screen hierarchy, reusable controls and activity states. Real authentication, itinerary generation, route calculation, bookings, payment, emergency dispatch and live travel data require separate implementation and verification. The prototype does not establish that those services are available.

## Review checklist

Check the phone layout at 320 and 390 px, the sidebar transition at 800 px and the wide layout at 1366 px. Open Wellness and confirm both actions stay inside each card. Verify that the feature map lists 34 entries. In My Planner, check Finish, Undo, navigation away and back, and the transitions at one minute, one hour, one day and one week.
